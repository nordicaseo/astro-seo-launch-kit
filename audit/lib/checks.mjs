// The automated check registry. Each entry maps a rule id from seo-rules.json
// to a function (ctx) -> { status, detail, evidence? }.
// status: 'pass' | 'fail' | 'warn' | 'manual' | 'skip'
// Rules with no entry here are resolved by the runner (manual / lighthouse / skip).
import { get, abs, isPlatformDefaultDomain, looksLikeHtml, isRealFile, sameUrl, HASHED_ASSET } from './util.mjs';
import {
  metaMap, metaAll, canonical, jsonLd, jsonLdNodes, hasSchemaType,
  images, headings, linkRel, domSize, attr, txt, pageSignals, robotsDirectives,
} from './dom.mjs';
import { canFetch, rulesFor } from './robots.mjs';
import { BOTS } from './bots.mjs';

const pass = (detail, evidence) => ({ status: 'pass', detail, evidence });
const fail = (detail, evidence) => ({ status: 'fail', detail, evidence });
const warn = (detail, evidence) => ({ status: 'warn', detail, evidence });
const manual = (detail, evidence) => ({ status: 'manual', detail, evidence });
const skip = (detail, evidence) => ({ status: 'skip', detail, evidence });

const htmlPages = (ctx) => ctx.pages.filter((p) => p.ok && /html/i.test(p.headers['content-type'] || '') && p.html);
const bcp47 = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const isAstro = (ctx) => ctx.framework?.id === 'astro';
const pathOf = (url) => { try { const u = new URL(url); return u.pathname + u.search; } catch { return '/'; } };
const hasNoindex = (root, headers) => /\b(noindex|none)\b/.test(robotsDirectives(root, headers));
const list = (arr, max = 20) => arr.slice(0, max).join('\n') + (arr.length > max ? `\n… and ${arr.length - max} more` : '');
const NO_JS_NOTE = 'Google renders JavaScript later and not always. The crawlers of ChatGPT, Claude and Perplexity do not run JavaScript, so they get the page without this content.';

function normUrl(u) {
  try {
    const x = new URL(u);
    let path = x.pathname.replace(/\/+$/, '') || '/';
    return (x.origin + path + x.search).toLowerCase();
  } catch { return String(u || '').toLowerCase(); }
}

export const CHECKS = {
  // ---------------------------------------------------------------- foundations
  'foundations-site-config-production-url': (ctx) => {
    const c = canonical(ctx.homepage.root);
    if (!c) return fail(isAstro(ctx) ? 'No canonical tag on the homepage — Astro `site` is likely unset.' : 'No canonical tag in the homepage HTML. Add <link rel="canonical"> with your production URL.');
    if (!/^https:\/\//i.test(c)) return fail(isAstro(ctx) ? 'Canonical is not absolute HTTPS — check the `site` value.' : 'The canonical URL is not an absolute https:// URL.', c);
    try {
      const h = new URL(c).hostname;
      if (h !== ctx.host) return fail(`Canonical host (${h}) does not match the audited host (${ctx.host}).`, c);
    } catch { return fail('Canonical is not a valid URL.', c); }
    if (/localhost|127\.0\.0\.1/.test(ctx.homepage.html)) return warn('"localhost" appears in the HTML — a development URL may have leaked into production.');
    return pass('Homepage canonical is absolute HTTPS and matches the production host.', c);
  },
  'foundations-jsonld-injection-safe': (ctx) => {
    const blocks = jsonLd(ctx.homepage.root);
    if (!blocks.length) return manual('No JSON-LD on the homepage to validate. Add Organization/WebSite schema.');
    const bad = blocks.filter((b) => b.error);
    if (bad.length) return fail(`${bad.length}/${blocks.length} JSON-LD block(s) fail to parse — likely a template-literal/escaping bug. Use set:html={JSON.stringify(...)}.`, bad[0].error);
    return pass(`${blocks.length} JSON-LD block(s) parse as valid JSON.`);
  },
  'foundations-robots-txt-200-text-plain': (ctx) => {
    if (ctx.robots.isHtml) return fail('/robots.txt returns an HTML page (your app answers every URL), so the site has no robots file. Add a real robots.txt file.');
    if (!ctx.robots.ok) return fail(`robots.txt did not return 200 (got ${ctx.robots.status}).`);
    if (!/text\/plain/i.test(ctx.robots.contentType)) return warn(`robots.txt served as "${ctx.robots.contentType}" (expected text/plain).`);
    return pass('robots.txt returns 200 with Content-Type text/plain.');
  },
  'foundations-custom-404-returns-404': (ctx) => {
    if (ctx.status404.isSoft && ctx.status404.redirectedTo) return fail(`A URL that does not exist redirects (HTTP ${ctx.status404.firstStatus}) to ${ctx.status404.redirectedTo}, which returns 200. That is a soft 404: unknown URLs must return status 404.`);
    if (ctx.status404.isSoft) return fail(isAstro(ctx) ? 'A missing URL returned HTTP 200 (soft 404). Astro static 404s should yield a real 404 — set up _routes / 404 handling on your platform.' : 'A URL that does not exist returned HTTP 200 (soft 404). Search engines then index error pages. Unknown URLs must return status 404.');
    if (ctx.status404.status === 404 || ctx.status404.status === 410) return pass(`Missing URLs return HTTP ${ctx.status404.status}.`);
    return warn(`Missing URL returned HTTP ${ctx.status404.status} (expected 404).`);
  },
  'foundations-trailing-slash-enforced': (ctx) => {
    const t = ctx.redirects.trailingSlash;
    if (!t.tested) return manual('Could not sample a non-root page to test trailing-slash enforcement.');
    if (t.bothResolve) return warn('Both trailing-slash and non-trailing-slash forms return 200 (duplicate URLs). Enforce one with a 301.');
    if (t.ok) return pass(`The non-canonical slash form redirects (HTTP ${t.status}).`);
    return warn(`Toggled slash form returned HTTP ${t.status} — verify one canonical form is enforced.`);
  },
  'foundations-single-basehead-no-duplicate-tags': (ctx) => {
    const r = ctx.homepage.root;
    const dupes = [];
    if (r.querySelectorAll('title').length > 1) dupes.push('title');
    if (linkRel(r, 'canonical').length > 1) dupes.push('canonical');
    if (metaAll(r, 'viewport').length > 1) dupes.push('viewport');
    if (metaAll(r, 'description').length > 1) dupes.push('description');
    if (r.querySelectorAll('meta[charset]').length > 1) dupes.push('charset');
    if (dupes.length) return fail(`Duplicate head tags found: ${dupes.join(', ')}. Centralize the <head> in one BaseHead component.`);
    return pass('No duplicate title/canonical/viewport/description/charset tags.');
  },
  'foundations-clean-lowercase-slugs': (ctx) => slugCheck(ctx),

  // -------------------------------------------------------------- crawlability
  'crawlability-no-disallow-all-production': (ctx) => {
    if (ctx.robots.isHtml) return warn('/robots.txt returns an HTML page, so there is no robots file. Crawlers assume full access, but add a real one with a Sitemap line.');
    if (!ctx.robots.ok) return warn('No robots.txt found — crawlers assume full access, but you should add one with a Sitemap line.');
    // A crawler obeys the group that names it, so `User-agent: *` alone does not
    // tell if Googlebot or Bingbot can fetch the site.
    const blocked = ['*', 'Googlebot', 'Bingbot']
      .map((t) => ({ t, v: canFetch(ctx.robots, t, '/') }))
      .filter((x) => !x.v.allowed && (x.t === '*' ? true : x.v.group !== '*'));
    if (blocked.length) {
      const names = blocked.map((x) => (x.t === '*' ? 'all crawlers (User-agent: *)' : x.t)).join(', ');
      return fail(`robots.txt blocks the site for ${names}. The pages cannot be crawled or indexed.`, blocked.map((x) => `User-agent: ${x.t}  ->  ${x.v.rule}`).join('\n'));
    }
    const pagesBlocked = ctx.pages.filter((p) => !canFetch(ctx.robots, 'googlebot', pathOf(p.url)).allowed).map((p) => p.url);
    if (pagesBlocked.length) return warn(`robots.txt blocks ${pagesBlocked.length} sampled page(s) for Googlebot.`, list(pagesBlocked));
    return pass('robots.txt lets Googlebot, Bingbot and all other crawlers fetch the site.');
  },
  'crawlability-no-accidental-noindex': (ctx) => {
    const offenders = new Set();
    for (const p of htmlPages(ctx)) if (hasNoindex(p.root, p.headers)) offenders.add(p.url);
    const sc = ctx.sitemapCrawl || { entries: [], checked: 0 };
    for (const e of sc.entries) if (e.noindex) offenders.add(e.url);
    const checked = new Set([...htmlPages(ctx).map((p) => p.url), ...sc.entries.filter((e) => e.status === 200).map((e) => e.url)]).size;
    const cap = sc.sampled ? ` The sitemap has ${sc.total} URLs and ${sc.checked} were checked; raise --max-urls to check all.` : '';
    if (hasNoindex(ctx.homepage.root, ctx.homepage.headers)) return fail('The homepage carries a noindex directive. Search engines will drop the site.', list([...offenders]));
    if (offenders.size) return fail(`${offenders.size} of ${checked} pages checked carry a noindex directive.${cap}`, list([...offenders]));
    return pass(`No noindex on the ${checked} pages checked (the sitemap URLs and the page sample).${cap}`);
  },
  'crawlability-sitemap-present-and-served': (ctx) => {
    if (!ctx.sitemap.ok) return fail('No XML sitemap found at the robots.txt Sitemap: line, /sitemap-index.xml or /sitemap.xml.' + (ctx.status404?.isSoft ? ' (The site answers those URLs with an HTML page, not XML.)' : ''));
    const urls = ctx.sitemap.urls;
    if (!urls.length) return fail('The sitemap is served but lists no URLs.', ctx.sitemap.url);
    // URLs on another host (a preview domain, localhost, an old domain) are ignored by search engines.
    const wrong = new Map();
    for (const u of urls) { try { const h = new URL(u).hostname; if (h !== ctx.host) wrong.set(h, (wrong.get(h) || 0) + 1); } catch { wrong.set('(not a URL)', (wrong.get('(not a URL)') || 0) + 1); } }
    if (wrong.size) {
      const n = [...wrong.values()].reduce((a, b) => a + b, 0);
      return fail(`${n} of ${urls.length} sitemap URLs are not on ${ctx.host}. Search engines ignore sitemap URLs for another host.`, [...wrong].map(([h, c]) => `${h}  (${c} URLs)`).join('\n'));
    }
    const nonAbs = urls.filter((u) => !/^https:\/\//i.test(u)).slice(0, 3);
    if (nonAbs.length && ctx.protocol === 'https:') return warn('Sitemap contains non-HTTPS <loc> entries.', nonAbs.join('\n'));
    if (ctx.sitemap.childErrors?.length) return warn(`${ctx.sitemap.childErrors.length} child sitemap(s) in the sitemap index did not load.`, list(ctx.sitemap.childErrors));
    const more = (ctx.sitemap.entryUrls?.length || 1) - 1;
    return pass(`Sitemap served at ${ctx.sitemap.url}${more > 0 ? ` (and ${more} more named in robots.txt)` : ''} with ${ctx.sitemap.childCount} URL(s), all on ${ctx.host}.`);
  },
  'crawlability-sitemap-files-listed-in-sitemapindex': (ctx) => {
    if (!ctx.sitemap.ok) return skip('No sitemap to check.');
    const nested = ctx.sitemap.nested || [];
    if (!nested.length) return pass('No sitemap lists another sitemap file as a page.');
    const files = [...new Set(nested.flatMap((n) => n.sitemaps))];
    // A sitemap file that robots.txt or a correct sitemap index also names is still found.
    const known = new Set([...(ctx.robots.ok ? ctx.robots.sitemaps : []), ...(ctx.sitemap.announced || [])].map(normUrl));
    const lost = files.filter((f) => !known.has(normUrl(f)));
    const where = nested.map((n) => n.file).join(' and ');
    const evidence = nested.map((n) => `${n.file} lists as pages:\n${n.sitemaps.map((x) => `  ${x}`).join('\n')}`).join('\n');
    const allEntries = nested.every((n) => n.sitemaps.length === n.entries);
    const count = files.length === 1 ? (allEntries ? 'its one entry is a sitemap file' : 'one of its entries is a sitemap file') : `${allEntries ? `all ${files.length}` : files.length} of its entries are sitemap files`;
    const head = `${where} is a <urlset>, and ${count}. A <urlset> lists pages; a list of sitemap files must be a <sitemapindex>.`;
    if (lost.length) {
      return fail(`${head} robots.txt does not name ${lost.length === files.length ? 'these files' : `${lost.length} of these files`}, so a search engine that reads ${where} gets the sitemap files as pages and does not read the page URLs in them.`, evidence);
    }
    const inRobots = ctx.robots.ok && files.every((f) => ctx.robots.sitemaps.map(normUrl).includes(normUrl(f)));
    return warn(`${head} ${inRobots ? 'robots.txt names' : 'A correct sitemap index also names'} ${files.length === 1 ? 'this file' : 'each of these files'}, so search engines still find the pages. But a tool or a crawler that reads ${where} gets the sitemap files as pages, and not one real page.`, evidence);
  },
  'crawlability-404-real-status': (ctx) => CHECKS['foundations-custom-404-returns-404'](ctx),
  'crawlability-jsonld-pages-crawlable': (ctx) => {
    const withLd = htmlPages(ctx).filter((p) => jsonLd(p.root).length);
    if (!withLd.length) return manual('No sampled pages carry JSON-LD.');
    const bad = withLd.filter((p) => (metaMap(p.root)['robots'] || '').includes('noindex'));
    if (bad.length) return fail('Pages with structured data are noindexed.', bad.map((p) => p.url).join('\n'));
    return pass(`${withLd.length} page(s) with structured data are indexable.`);
  },
  'crawlability-robots-references-sitemap': (ctx) => {
    if (!ctx.robots.ok) return fail('No robots.txt to carry a Sitemap directive.');
    if (!ctx.robots.sitemaps.length) return fail('robots.txt has no "Sitemap:" directive.');
    const rel = ctx.robots.sitemaps.filter((s) => !/^https?:\/\//i.test(s));
    if (rel.length) return warn('Sitemap directive uses a relative URL (must be absolute).', rel.join('\n'));
    return pass('robots.txt references the sitemap with an absolute URL.', ctx.robots.sitemaps.join('\n'));
  },
  'crawlability-robots-allows-css-js': (ctx) => {
    if (!ctx.robots.ok) return pass('No robots.txt (nothing blocked).');
    const disallows = [...ctx.robots.star.disallow, ...rulesFor(ctx.robots, 'googlebot').rules.filter((r) => r.type === 'disallow').map((r) => r.path)];
    const bad = [...new Set(disallows)].filter((d) => /_astro|_next|_nuxt|\.css|\.js|\/assets|\/scripts|\/styles/i.test(d));
    if (bad.length) return fail('robots.txt blocks CSS/JS/asset paths — this breaks rendering for Google.', bad.join('\n'));
    return pass('robots.txt does not block CSS/JS assets.');
  },
  'crawlability-sitemap-only-indexable-canonical-urls': (ctx) => {
    const sc = ctx.sitemapCrawl;
    if (!sc?.tested) return skip('No sitemap URLs to check.');
    const own = sc.entries.filter((e) => !e.hostMismatch);
    if (!own.length) return skip('No sitemap URLs on this host to check.');
    const groups = [
      ['not found or error', own.filter((e) => e.status >= 400 || e.status === 0), (e) => `${e.url} -> ${e.status || e.error}`],
      ['redirect', own.filter((e) => e.status >= 300 && e.status < 400), (e) => `${e.url} -> ${e.status} ${e.location || ''}`],
      ['noindex', own.filter((e) => e.noindex), (e) => `${e.url} -> noindex`],
      ['canonical points to another URL', own.filter((e) => e.canonicalElsewhere && !e.noindex), (e) => `${e.url} -> canonical ${e.canonical}`],
      ['blocked for Googlebot in robots.txt', own.filter((e) => e.blockedForGoogle), (e) => `${e.url} -> blocked in robots.txt`],
    ].filter(([, items]) => items.length);
    const cap = sc.sampled ? ` The sitemap has ${sc.total} URLs and ${sc.checked} were checked; raise --max-urls to check all.` : '';
    if (groups.length) {
      const bad = new Set(groups.flatMap(([, items]) => items.map((e) => e.url))).size;
      return fail(`${bad} of ${own.length} sitemap URLs checked cannot be indexed as listed: ${groups.map(([name, items]) => `${items.length} ${name}`).join(', ')}.${cap}`, list(groups.flatMap(([, items, fmt]) => items.map(fmt))));
    }
    return pass(`All ${own.length} sitemap URLs checked return 200, are indexable and are their own canonical.${cap}`);
  },
  'crawlability-sitemap-size-and-index-submission': (ctx) => {
    if (!ctx.sitemap.ok) return fail('No sitemap found.');
    if (ctx.sitemap.childCount > 50000) return fail(`Sitemap has ${ctx.sitemap.childCount} URLs (>50,000 limit). Split it.`);
    return pass(`Sitemap ${ctx.sitemap.isIndex ? '(index) ' : ''}within size limits (${ctx.sitemap.childCount} URLs).`);
  },
  'crawlability-sitemap-valid-xml': (ctx) => {
    if (!ctx.sitemap.ok) return fail('No sitemap found.');
    if (!/^<\?xml|<(urlset|sitemapindex)/i.test(ctx.sitemap.body.trim())) return warn('Sitemap does not start with an XML declaration or urlset/sitemapindex root.');
    if (/[<>&](?![a-z#])/i.test(ctx.sitemap.body.replace(/<[^>]+>/g, ''))) return warn('Sitemap may contain unescaped entities.');
    return pass('Sitemap is well-formed XML.');
  },
  'crawlability-preview-deploys-noindexed': (ctx) => {
    if (!isPlatformDefaultDomain(ctx.host)) return pass('Audited host is a custom domain (not a preview/default domain).');
    const noindex = (metaMap(ctx.homepage.root)['robots'] || '').includes('noindex') || (ctx.homepage.headers['x-robots-tag'] || '').includes('noindex');
    return noindex ? pass('Preview/default domain is noindexed.') : fail('This is a *.pages.dev/*.vercel.app preview domain and it is NOT noindexed — it can get indexed as duplicate content.');
  },
  'crawlability-no-broken-or-orphan-pages': async (ctx) => {
    const links = [...new Set(
      ctx.homepage.root.querySelectorAll('a[href]')
        .map((a) => abs(a.getAttribute('href'), ctx.homepage.url))
        .filter((u) => { try { return new URL(u).origin === ctx.origin && !u.includes('#'); } catch { return false; } })
    )].slice(0, 12);
    if (!links.length) return manual('No internal links found in the homepage HTML to sample.');
    if (ctx.status404?.isSoft) return warn('Broken links cannot be detected: the site answers every URL, also wrong ones, with HTTP 200. Fix the soft 404 first.');
    const broken = [];
    for (const u of links) {
      const r = await get(u, { redirect: 'manual' });
      if (r.status >= 400 || r.status === 0) broken.push(`${u} -> ${r.status || r.error}`);
    }
    if (broken.length) return fail(`${broken.length}/${links.length} sampled internal links are broken.`, broken.join('\n'));
    return pass(`All ${links.length} sampled internal links resolve.`);
  },
  'crawlability-content-in-initial-html': (ctx) => {
    const rows = htmlPages(ctx).map((p) => ({ url: p.url, raw: pageSignals(p.root), js: p.rendered ? pageSignals(p.rendered.root) : null }));
    if (!rows.length) return manual('No HTML page could be fetched.');
    const rendered = rows.filter((x) => x.js);

    if (rendered.length) {
      // Compare the HTML a crawler receives with the page after JavaScript ran.
      const jsOnly = [], partly = [], lateTags = [];
      for (const x of rendered) {
        const share = x.js.textLen ? x.raw.textLen / x.js.textLen : 1;
        const line = `${x.url}  text: ${x.raw.textLen} chars in the HTML, ${x.js.textLen} after JavaScript; links: ${x.raw.links} in the HTML, ${x.js.links} after JavaScript`;
        if (x.js.textLen >= 200 && (share < 0.25 || x.raw.textLen < 100)) jsOnly.push(line);
        else if (x.js.links >= 3 && x.raw.links === 0) jsOnly.push(line);
        else if (x.js.textLen >= 200 && share < 0.6) partly.push(line);
        const late = ['title', 'description', 'canonical'].filter((k) => !x.raw[k] && x.js[k]);
        if (!x.raw.h1 && x.js.h1) late.push('h1');
        if (late.length) lateTags.push(`${x.url}  only after JavaScript: ${late.join(', ')}`);
      }
      if (jsOnly.length) return fail(`${jsOnly.length} of ${rendered.length} pages have their content only after JavaScript runs. ${NO_JS_NOTE}`, list([...jsOnly, ...lateTags]));
      if (partly.length) return warn(`${partly.length} of ${rendered.length} pages have less than 60% of their text in the HTML; the rest needs JavaScript. ${NO_JS_NOTE}`, list([...partly, ...lateTags]));
      if (lateTags.length) return warn(`${lateTags.length} of ${rendered.length} pages set head tags or the H1 only after JavaScript runs. ${NO_JS_NOTE}`, list(lateTags));
      return pass(`The HTML of all ${rendered.length} pages already holds the content (compared with each page after JavaScript ran in a browser).`);
    }

    // No browser: use the signals in the raw HTML only.
    const how = ctx.render?.requested ? ' No Chrome-family browser was found, so the pages were not compared with their rendered version.' : ' Turn rendering on to compare each page with its rendered version.';
    const shells = rows.filter((x) => x.raw.emptyMount && x.raw.textLen < 200);
    if (shells.length) return fail(`${shells.length} of ${rows.length} pages are an empty app shell: an empty ${shells[0].raw.emptyMount} element and under 200 characters of text in the HTML. ${NO_JS_NOTE}`, list(shells.map((x) => `${x.url}  ${x.raw.textLen} chars of text, ${x.raw.links} links`)));
    const thin = rows.filter((x, i) => x.raw.textLen < 200 || (i === 0 && x.raw.links < 3));
    if (thin.length) return warn(`${thin.length} of ${rows.length} pages have very little text or links in the HTML. Make sure the content is not added by JavaScript only.${how}`, list(thin.map((x) => `${x.url}  ${x.raw.textLen} chars of text, ${x.raw.links} links`)));
    return pass(`All ${rows.length} pages have text and links in the HTML (homepage: ${rows[0].raw.textLen} chars, ${rows[0].raw.links} links).${how}`);
  },
  'crawlability-ai-crawler-policy-intentional': (ctx) => {
    if (!ctx.robots.ok) return pass('There is no robots.txt, so no AI crawler is blocked there.');
    const ai = BOTS.filter((b) => b.kind !== 'search').map((b) => ({ ...b, v: canFetch(ctx.robots, b.token, '/') }));
    const line = (b) => `${b.token} (${b.label})  ->  ${b.v.rule} in the "User-agent: ${b.v.group}" group`;
    const search = ai.filter((b) => b.kind === 'ai-search' && !b.v.allowed);
    const training = ai.filter((b) => b.kind === 'ai-training' && !b.v.allowed);
    if (search.length) {
      return warn(`robots.txt blocks ${search.length} AI search crawler(s): ${search.map((b) => b.token).join(', ')}. Those assistants cannot read or cite the site. Remove the block unless you chose it.`, list([...search, ...training].map(line)));
    }
    if (training.length) return pass(`AI search crawlers are allowed. Blocked for model training: ${training.map((b) => b.token).join(', ')}. That is a valid choice and does not remove the site from AI search.`, list(training.map(line)));
    return pass('robots.txt blocks no AI crawler (search or training).');
  },
  'crawlability-bots-not-blocked-by-firewall': (ctx) => {
    const ba = ctx.botAccess;
    if (!ba?.tested) return manual('The crawler user-agent test did not run.');
    if (!ba.browser.ok || ba.browser.challenge) {
      return warn(`The homepage answered a normal browser request with HTTP ${ba.browser.status}${ba.browser.challenge ? ' and a challenge page' : ''}. The site refuses requests from this network, so the crawler test gives no answer. Run the audit from another network.`);
    }
    const state = (r) => (r.challenge ? `challenge page (HTTP ${r.status})` : `HTTP ${r.status || r.error}`);
    const blocked = ba.results.filter((r) => !r.ok || r.challenge);
    if (!blocked.length) return pass(`The homepage answers ${ba.results.length} crawler user agents the same as a browser (HTTP 200): ${ba.results.map((r) => r.token).join(', ')}.`);
    const evidence = list(ba.results.map((r) => `${r.token} (${r.label})  ->  ${state(r)}`));
    const onlySearch = blocked.every((r) => r.kind === 'search');
    if (onlySearch) {
      return warn(`A browser gets HTTP 200, but a request that names ${blocked.map((r) => r.token).join(' and ')} does not. Most often this is protection against fake copies of the crawler, and the real one is not affected. Confirm with the URL Inspection live test in Google Search Console.`, evidence);
    }
    return warn(`A browser gets HTTP 200, but ${blocked.length} crawler user agent(s) do not: ${blocked.map((r) => r.token).join(', ')}. A firewall, a bot-protection setting or a host rule refuses these crawlers by name. Check the bot settings of your host or CDN (for example "Block AI bots" in Cloudflare).`, evidence);
  },
  'crawlability-rss-feed-autodiscoverable': async (ctx) => {
    const link = ctx.homepage.root.querySelectorAll('link[rel="alternate"]').find((l) => /rss|atom/i.test(l.getAttribute('type') || ''));
    if (link) return pass('RSS/Atom feed is autodiscoverable via <link rel="alternate">.', link.getAttribute('href'));
    for (const path of ['/rss.xml', '/feed.xml', '/atom.xml']) {
      const r = await get(ctx.origin + path);
      if (r.ok && /<(rss|feed)/i.test(r.body)) return warn(`A feed exists at ${path} but is not linked via <link rel="alternate"> for autodiscovery.`);
    }
    return manual('No RSS/Atom feed found. Add one with @astrojs/rss if you publish content.');
  },
  'crawlability-no-deprecated-rich-result-schema': (ctx) => deprecatedSchema(ctx),
  'crawlability-llms-txt-optional': async (ctx) => {
    const r = await get(ctx.origin + '/llms.txt');
    if (!isRealFile(r)) return manual('Optional: add /llms.txt to guide AI assistants to your key content.');
    // The format is a Markdown file with at least one H1 ("# Name"). Lighthouse checks the same.
    if (!/^#\s+\S/m.test(r.body)) return warn('/llms.txt exists but has no Markdown H1 heading ("# Site name"). The format is a Markdown file with at least one H1.');
    return pass('/llms.txt is present and has a Markdown H1.');
  },

  // ------------------------------------------------------------------ metadata
  'metadata-title-present-and-unique': (ctx) => {
    const titles = htmlPages(ctx).map((p) => ({ url: p.url, title: txt(p.root.querySelector('title')) }));
    const empty = titles.filter((t) => !t.title);
    if (empty.length) return fail(`${empty.length} sampled page(s) have an empty/missing <title>.`, empty.map((e) => e.url).join('\n'));
    const seen = new Map();
    for (const t of titles) seen.set(t.title, (seen.get(t.title) || 0) + 1);
    const dup = [...seen].filter(([, n]) => n > 1);
    if (dup.length && titles.length > 1) return warn('Duplicate <title> across sampled pages.', dup.map(([t]) => t).join('\n'));
    return pass(`Every sampled page has a non-empty, unique <title> (${titles.length} checked).`);
  },
  'metadata-html-lang': (ctx) => langCheck(ctx),
  'metadata-charset-utf8': (ctx) => {
    const head = ctx.homepage.html.slice(0, 1024);
    if (!/<meta\s+charset=["']?utf-8/i.test(ctx.homepage.html)) return fail('No <meta charset="UTF-8"> found.');
    if (!/<meta\s+charset=["']?utf-8/i.test(head)) return warn('<meta charset> exists but not within the first 1024 bytes of <head>.');
    return pass('<meta charset="UTF-8"> present early in <head>.');
  },
  'metadata-viewport': (ctx) => {
    const v = metaMap(ctx.homepage.root)['viewport'];
    if (!v) return fail('No viewport meta tag.');
    if (!/width=device-width/i.test(v)) return warn('Viewport does not include width=device-width.', v);
    return pass('Responsive viewport meta tag present.', v);
  },
  'metadata-og-image': (ctx) => {
    const m = metaMap(ctx.homepage.root);
    const img = m['og:image'] || m['twitter:image'];
    if (!img) return fail('No og:image / twitter:image — shared links will have no preview image.');
    if (!/^https:\/\//i.test(img)) return warn('og:image is not an absolute HTTPS URL (required by most platforms).', img);
    return pass('og:image present as an absolute HTTPS URL (recommend 1200×630).', img);
  },
  'metadata-og-core-properties': (ctx) => {
    const m = metaMap(ctx.homepage.root);
    const need = ['og:title', 'og:description', 'og:url', 'og:type', 'og:site_name'];
    const missing = need.filter((k) => !m[k]);
    if (missing.length >= 3) return fail(`Missing core Open Graph properties: ${missing.join(', ')}.`);
    if (missing.length) return warn(`Missing Open Graph properties: ${missing.join(', ')}.`);
    return pass('Core Open Graph properties present.');
  },
  'metadata-twitter-card': (ctx) => {
    const card = metaMap(ctx.homepage.root)['twitter:card'];
    if (!card) return warn('No twitter:card tag — set it to summary_large_image.');
    if (card !== 'summary_large_image') return warn(`twitter:card is "${card}" (recommend summary_large_image).`);
    return pass('twitter:card = summary_large_image.');
  },
  'metadata-meta-description': (ctx) => {
    const descs = htmlPages(ctx).map((p) => ({ url: p.url, d: metaMap(p.root)['description'] || '' }));
    const missing = descs.filter((x) => !x.d);
    if (missing.length) return fail(`${missing.length} sampled page(s) have no meta description.`, missing.map((m) => m.url).join('\n'));
    const bad = descs.filter((x) => x.d.length < 70 || x.d.length > 165);
    if (bad.length) return warn(`${bad.length} description(s) are outside the ~130–160 char sweet spot.`, bad.map((b) => `${b.d.length}c ${b.url}`).join('\n'));
    return pass(`All ${descs.length} sampled pages have a well-sized meta description.`);
  },
  'metadata-favicon-set-complete': async (ctx) => {
    const r = ctx.homepage.root;
    const hasIcon = linkRel(r, 'icon').length > 0 || linkRel(r, 'shortcut').length > 0;
    const hasApple = r.querySelectorAll('link[rel="apple-touch-icon"]').length > 0;
    const ico = await get(ctx.origin + '/favicon.ico', { method: 'GET' });
    const missing = [];
    if (!ico.ok || looksLikeHtml(ico)) missing.push('favicon.ico');
    if (!hasIcon) missing.push('<link rel="icon">');
    if (!hasApple) missing.push('apple-touch-icon');
    if (missing.length >= 2) return warn(`Incomplete favicon set: missing ${missing.join(', ')}.`);
    if (missing.length) return warn(`Favicon set nearly complete; missing ${missing.join(', ')}.`);
    return pass('Favicon set looks complete (icon, apple-touch-icon, favicon.ico).');
  },
  'metadata-single-h1-heading-hierarchy': (ctx) => h1Check(ctx),
  'metadata-title-length-brand-pattern': (ctx) => {
    const t = txt(ctx.homepage.root.querySelector('title'));
    if (!t) return fail('No <title> on the homepage.');
    if (t.length > 65) return warn(`Title is ${t.length} chars (may truncate in SERPs).`, t);
    if (t.length < 20) return warn(`Title is only ${t.length} chars (likely under-using the space).`, t);
    return pass(`Homepage title length is ${t.length} chars.`, t);
  },
  'metadata-dynamic-og-images': (ctx) => {
    const imgs = htmlPages(ctx).map((p) => metaMap(p.root)['og:image']).filter(Boolean);
    if (imgs.length < 2) return manual('Not enough sampled pages to tell if OG images are per-page.');
    const unique = new Set(imgs).size;
    if (unique === 1) return warn('All sampled pages share one og:image. Generate per-page OG images for articles/products.');
    return pass(`OG images vary across pages (${unique}/${imgs.length} unique).`);
  },
  'metadata-web-app-manifest': async (ctx) => {
    const link = ctx.homepage.root.querySelector('link[rel="manifest"]');
    if (!link) return manual('No web app manifest linked (optional but recommended).');
    const r = await get(abs(link.getAttribute('href'), ctx.homepage.url));
    if (!r.ok) return warn('Manifest is linked but did not load.', link.getAttribute('href'));
    try { JSON.parse(r.body); } catch { return warn('Manifest is linked but is not valid JSON.'); }
    return pass('Web app manifest linked and valid.');
  },
  'metadata-theme-color': (ctx) => (metaMap(ctx.homepage.root)['theme-color'] ? pass('theme-color meta present.') : warn('No theme-color meta tag (minor).')),
  'metadata-no-keywords-meta': (ctx) => noKeywords(ctx),

  // ------------------------------------------------------------ structured-data
  'structured-data-valid-json-ld-clean': (ctx) => {
    const all = htmlPages(ctx).flatMap((p) => jsonLd(p.root));
    if (!all.length) return manual('No JSON-LD found on sampled pages.');
    const bad = all.filter((b) => b.error);
    if (bad.length) return fail(`${bad.length}/${all.length} JSON-LD block(s) are invalid JSON.`, bad[0].error);
    return pass(`All ${all.length} JSON-LD block(s) are valid JSON. Confirm zero errors in the Schema.org validator.`);
  },
  'structured-data-organization-homepage': (ctx) => {
    const org = jsonLdNodes(ctx.homepage.root).find((n) => {
      const t = [].concat(n['@type'] || []).map((x) => String(x).toLowerCase());
      return t.some((x) => x === 'organization' || x.endsWith('business') || x === 'corporation' || x === 'ngo');
    });
    if (!org) {
      // A personal site describes its owner with Person, not Organization.
      const person = jsonLdNodes(ctx.homepage.root).find((n) => [].concat(n?.['@type'] || []).some((t) => String(t).toLowerCase() === 'person'));
      if (!person) return warn('No Organization (or subtype) JSON-LD on the homepage. For a personal site, a Person node does the same job.');
      return person.sameAs ? pass('Person JSON-LD on the homepage (a personal site), with sameAs.') : warn('Person JSON-LD on the homepage, but no sameAs links to the person\'s profiles.');
    }
    const miss = [];
    if (!org.logo) miss.push('logo');
    if (!org.sameAs) miss.push('sameAs');
    if (miss.length) return warn(`Organization schema present but missing ${miss.join(', ')}.`);
    return pass('Organization JSON-LD on homepage with logo and sameAs.');
  },
  'structured-data-website-site-name': (ctx) =>
    hasSchemaType(ctx.homepage.root, 'WebSite') ? pass('WebSite JSON-LD present on the homepage.') : warn('No WebSite JSON-LD on the homepage (helps site-name eligibility).'),
  'structured-data-breadcrumblist-inner-pages': (ctx) => {
    const inner = htmlPages(ctx).filter((p) => { try { return new URL(p.url).pathname !== '/'; } catch { return false; } });
    if (!inner.length) return manual('No inner pages sampled to check BreadcrumbList.');
    const withBc = inner.filter((p) => hasSchemaType(p.root, 'BreadcrumbList'));
    if (!withBc.length) return warn('No BreadcrumbList JSON-LD found on sampled inner pages.');
    return pass(`BreadcrumbList present on ${withBc.length}/${inner.length} sampled inner pages.`);
  },
  'structured-data-faqpage-howto-deprecated': (ctx) => deprecatedSchema(ctx),

  // ------------------------------------------------------------------ performance
  'performance-img-explicit-dimensions': (ctx) => imgDimensions(ctx),
  'performance-lcp-image-priority': (ctx) => {
    // Lighthouse knows the real LCP element (it can be an <img>, an SVG <image>
    // or a CSS background). Its verdict overrules a reading of the HTML.
    const lh = ctx.psi?.lab?.lcpDiscovery;
    if (lh && lh.score !== null) {
      return lh.score >= 0.9
        ? pass('Lighthouse: the LCP image is in the HTML, is not lazy-loaded and is prioritized.')
        : fail('Lighthouse: the LCP image is lazy-loaded, is not discoverable in the HTML, or has no fetchpriority="high".');
    }
    const root = ctx.homepage.root;
    const preload = linkRel(root, 'preload').find((l) => (l.getAttribute('as') || '') === 'image');
    const imgs = images(root);
    if (preload) {
      const high = (attr(preload, 'fetchpriority') || '').toLowerCase() === 'high';
      return pass(`The page preloads its hero image${high ? ' with fetchpriority="high"' : ''}, so the browser finds it early.`, preload.getAttribute('href') || preload.getAttribute('imagesrcset'));
    }
    if (!imgs.length) return manual('No <img> elements on the homepage.');
    const first = imgs[0];
    const note = ' The LCP element is not always the first <img> (it can be an SVG or CSS image); PageSpeed Insights names it.';
    if ((attr(first, 'loading') || '').toLowerCase() === 'lazy') return warn('The first image in the HTML is lazy-loaded. If it is the hero (LCP) image, this delays LCP: load it eagerly with fetchpriority="high".' + note, attr(first, 'src'));
    if ((attr(first, 'fetchpriority') || '').toLowerCase() !== 'high') return warn('The first image in the HTML has no fetchpriority="high" (recommended if it is the hero image).' + note, attr(first, 'src'));
    return pass('The first image is eager with fetchpriority="high".');
  },
  'performance-lcp-preload-link': (ctx) => {
    const root = ctx.homepage.root;
    const preloads = linkRel(root, 'preload').filter((l) => (l.getAttribute('as') || '') === 'image');
    const pl = preloads[0];
    // Preloading many images makes them compete with the one that matters.
    if (preloads.length > 3) return warn(`${preloads.length} images are preloaded. Preload only the LCP image (one, at most two); the rest compete with it for bandwidth.`, list(preloads.map((l) => l.getAttribute('href') || l.getAttribute('imagesrcset') || ''), 8));
    if (pl) return pass('An image is preloaded in <head>.', pl.getAttribute('href') || pl.getAttribute('imagesrcset'));
    // Lighthouse knows whether the LCP element is an image and whether it is found early.
    const lh = ctx.psi?.lab?.lcpDiscovery;
    if (lh && lh.score !== null) {
      return lh.score >= 0.9
        ? pass('Lighthouse: the LCP element is found early; no preload is needed.')
        : warn('Lighthouse: the LCP image is found late. Preload it with <link rel="preload" as="image" fetchpriority="high">.');
    }
    // No image in the HTML: the LCP element is most likely text, which needs no preload.
    const hasImage = images(root).length || root.querySelector('picture, svg image, video[poster]')
      || /url\(\s*['"]?[^'")\s]+\.(?:avif|webp|jpe?g|png|gif)/i.test(ctx.homepage.html);
    if (!hasImage) return manual('No image in the homepage HTML, so the largest element is likely text and needs no preload. A hero set as a CSS background in a stylesheet does not show here: PageSpeed Insights names the LCP element.');
    return warn('No <link rel="preload" as="image"> for the LCP image (recommended if the hero is an image).');
  },
  'performance-third-party-scripts-deferred': (ctx) => {
    const ext = ctx.homepage.root.querySelectorAll('script[src]').filter((s) => { try { return new URL(abs(s.getAttribute('src'), ctx.homepage.url)).origin !== ctx.origin; } catch { return false; } });
    const blocking = ext.filter((s) => attr(s, 'async') === null && attr(s, 'defer') === null && (attr(s, 'type') || '') !== 'module');
    if (blocking.length) return warn(`${blocking.length} third-party script(s) are render-blocking (no async/defer).`, blocking.map((s) => s.getAttribute('src')).slice(0, 5).join('\n'));
    return pass(ext.length ? `All ${ext.length} third-party scripts are async/defer/module.` : 'No third-party scripts on the homepage.');
  },
  'performance-preconnect-third-party-origins': (ctx) => {
    const ext = new Set();
    // Only tags that make the browser fetch something early. A canonical, author or
    // alternate link opens no connection.
    const FETCHING_REL = /\b(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)\b/i;
    ctx.homepage.root.querySelectorAll('script[src], link[href]').filter((e) => e.tagName.toLowerCase() === 'script' || FETCHING_REL.test(e.getAttribute('rel') || '')).forEach((e) => {
      const s = e.getAttribute('src') || e.getAttribute('href');
      try { const o = new URL(abs(s, ctx.homepage.url)).origin; if (o !== ctx.origin) ext.add(o); } catch {}
    });
    if (!ext.size) return pass('No third-party origins to preconnect.');
    const pc = new Set(linkRel(ctx.homepage.root, 'preconnect').concat(linkRel(ctx.homepage.root, 'dns-prefetch')).map((l) => { try { return new URL(abs(l.getAttribute('href'), ctx.homepage.url)).origin; } catch { return ''; } }));
    const missing = [...ext].filter((o) => !pc.has(o));
    if (missing.length) return warn(`Third-party origins without preconnect/dns-prefetch hints: ${missing.slice(0, 4).join(', ')}.`);
    return pass('Third-party origins have resource hints.');
  },
  'performance-fonts-self-host-display-swap': (ctx) => {
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(ctx.homepage.html)) return warn('Google Fonts loaded from Google servers. Self-host WOFF2 with font-display:swap to cut a third-party round trip.');
    return pass('No external Google Fonts requests detected (self-hosting recommended).');
  },
  'performance-cache-hashed-assets-immutable': (ctx) => {
    if (!ctx.assetCache.tested) return manual('No hashed build asset (JS/CSS) found on the homepage to test caching.');
    if (ctx.assetCache.immutable) return pass('Hashed assets are served with a long-lived/immutable Cache-Control.', ctx.assetCache.cacheControl);
    return warn('Hashed build assets are not served immutable / with a long max-age.', `${ctx.assetCache.url}\n${ctx.assetCache.cacheControl || '(no cache-control)'}`);
  },
  'performance-compression-enabled': (ctx) => {
    const ce = ctx.homepage.headers['content-encoding'] || '';
    if (/br|gzip|zstd/i.test(ce)) return pass(`Text responses are compressed (${ce}).`);
    return warn('Could not confirm Brotli/gzip from response headers (the runtime may have decoded it). Verify with curl -I -H "Accept-Encoding: br".');
  },
  'performance-no-redirect-chains': (ctx) => {
    const n = ctx.homepage.redirectChain?.length || 0;
    if (n === 0) return pass('Homepage serves directly with no redirects.');
    if (n === 1) return warn('Homepage has 1 redirect hop before serving.');
    return fail(`Homepage goes through ${n} redirect hops.`, ctx.homepage.redirectChain.map((c) => `${c.status} ${c.url}`).join('\n'));
  },
  'performance-dom-size-under-1400': (ctx) => {
    const n = domSize(ctx.homepage.root);
    if (n > 1400) return warn(`Homepage DOM has ~${n} nodes (>1400). Large DOMs hurt INP/CLS.`);
    return pass(`Homepage DOM is ~${n} nodes.`);
  },
  'performance-prefetch-prerender-navigation': (ctx) =>
    (/data-astro-prefetch|rel=["']prefetch/i.test(ctx.homepage.html) ? pass('Prefetch hints detected for instant navigation.') : manual('Enable Astro prefetch for instant internal navigation (optional).')),

  // -------------------------------------------------------------------- images
  'images-explicit-width-height-cls': (ctx) => imgDimensions(ctx),
  'images-use-astro-assets-component': (ctx) => {
    const imgs = images(ctx.homepage.root);
    if (!imgs.length) return manual('No images on the homepage.');
    const optimized = imgs.filter((i) => /\/_astro\//.test(attr(i, 'src') || '') || attr(i, 'srcset')).length;
    const ratio = optimized / imgs.length;
    if (ratio < 0.5) return warn(`Only ${optimized}/${imgs.length} homepage images look optimized (via astro:assets / srcset). Use <Image>/<Picture>.`);
    return pass(`${optimized}/${imgs.length} homepage images use astro:assets/srcset.`);
  },
  'images-descriptive-alt-text': (ctx) => altTextCheck(ctx),
  'images-modern-formats-avif-webp': (ctx) => {
    const imgs = images(ctx.homepage.root);
    if (!imgs.length) return manual('No images on the homepage.');
    const legacy = imgs.filter((i) => /\.(jpe?g|png)(\?|$)/i.test(attr(i, 'src') || '') && !attr(i, 'srcset')).length;
    if (legacy > Math.ceil(imgs.length / 2)) return warn(`${legacy}/${imgs.length} images are raw JPEG/PNG with no modern-format srcset. Serve AVIF/WebP via astro:assets.`);
    return pass('Most homepage images use modern formats or responsive srcset.');
  },
  'images-responsive-srcset-sizes': (ctx) => {
    const imgs = images(ctx.homepage.root).filter((i) => !/icon|logo|sprite/i.test(attr(i, 'src') || ''));
    if (!imgs.length) return manual('No content images on the homepage.');
    const withSrcset = imgs.filter((i) => attr(i, 'srcset')).length;
    if (withSrcset / imgs.length < 0.4) return warn(`Only ${withSrcset}/${imgs.length} content images use responsive srcset/sizes.`);
    return pass(`${withSrcset}/${imgs.length} content images are responsive.`);
  },
  'images-descriptive-filenames': (ctx) => {
    const bad = images(ctx.homepage.root)
      .map((i) => attr(i, 'src') || '')
      .filter((s) => /\/(img_|dsc_|image\d|photo\d|untitled|screenshot)[^/]*\.(jpe?g|png|webp|avif)/i.test(s));
    if (bad.length) return warn('Some images use non-descriptive filenames (IMG_1234.jpg etc.).', bad.slice(0, 4).join('\n'));
    return pass('Image filenames look descriptive.');
  },

  // ---------------------------------------------------------------------- urls
  'urls-self-referencing-canonical': (ctx) => {
    const offenders = [];
    for (const p of htmlPages(ctx)) {
      const c = canonical(p.root);
      if (!c) { offenders.push(`${p.url} (no canonical)`); continue; }
      if (normUrl(abs(c, p.url)) !== normUrl(p.url)) offenders.push(`${p.url} -> ${c}`);
    }
    if (offenders.length) return fail(`${offenders.length}/${htmlPages(ctx).length} sampled pages lack a self-referencing canonical.`, offenders.join('\n'));
    return pass(`All ${htmlPages(ctx).length} sampled pages have a self-referencing canonical.`);
  },
  'urls-canonical-not-blocked-by-robots': (ctx) => {
    if (!ctx.robots.ok) return pass('No robots.txt (nothing blocked).');
    const blocked = [];
    for (const p of htmlPages(ctx)) {
      const c = canonical(p.root);
      if (!c) continue;
      const target = abs(c, p.url);
      try { if (new URL(target).origin !== ctx.origin) continue; } catch { continue; }
      if (!canFetch(ctx.robots, 'googlebot', pathOf(target)).allowed) blocked.push(target);
    }
    if (blocked.length) return fail(`${blocked.length} canonical URL(s) are disallowed for Googlebot in robots.txt.`, list([...new Set(blocked)]));
    return pass('Canonical URLs of the sampled pages are not blocked by robots.txt.');
  },
  'urls-www-nonwww-single-domain': (ctx) => {
    const w = ctx.redirects.wwwVariant;
    if (w.sameContent) return fail(`Both ${w.from} and ${w.canonicalHost} serve 200 — pick one canonical host and 301 the other.`);
    if (w.ok) return pass(`${w.from} redirects (HTTP ${w.status}) to the canonical host.`, w.to);
    return warn(`Could not confirm a redirect from ${w.from} (status ${w.status}). It may not have DNS — verify both hosts resolve to one canonical.`);
  },
  'urls-http-to-https-redirect': (ctx) => {
    const h = ctx.redirects.httpToHttps;
    if (!h.tested) return skip('Site audited over HTTP.');
    if (h.ok) return h.permanent ? pass(`HTTP redirects to HTTPS (${h.status}).`, h.to) : warn(`HTTP redirects to HTTPS but with ${h.status} (use 301/308).`, h.to);
    return fail(`HTTP did not redirect to HTTPS (status ${h.status}).`);
  },
  'urls-no-redirect-loops': (ctx) => (ctx.homepage.redirectLoop ? fail('Homepage redirect chain loops.') : pass('No redirect loop on the homepage.')),
  'urls-redirects-are-http-not-meta-refresh': (ctx) => {
    const bad = htmlPages(ctx).filter((p) => p.root.querySelector('meta[http-equiv="refresh" i]'));
    if (bad.length) return fail('Meta-refresh redirect found — use a real HTTP 301/308 instead.', bad.map((p) => p.url).join('\n'));
    return pass('No meta-refresh redirects on sampled pages.');
  },
  'urls-trailing-slash-consistency': (ctx) => CHECKS['foundations-trailing-slash-enforced'](ctx),
  'urls-hreflang-annotations': (ctx) => {
    const hl = linkRel(ctx.homepage.root, 'alternate').filter((l) => l.getAttribute('hreflang'));
    if (!hl.length) return manual('No hreflang tags found (fine for a single-language site; required for multilingual).');
    const hasXDefault = hl.some((l) => (l.getAttribute('hreflang') || '').toLowerCase() === 'x-default');
    if (!hasXDefault) return warn(`${hl.length} hreflang tags but no x-default.`);
    return pass(`${hl.length} hreflang annotations including x-default.`);
  },
  'urls-canonical-no-chain': (ctx) => {
    const c = canonical(ctx.homepage.root);
    if (!c) return skip('No canonical on homepage.');
    return normUrl(abs(c, ctx.homepage.url)) === normUrl(ctx.homepage.url) ? pass('Homepage canonical points to itself (no chain).') : warn('Homepage canonical points elsewhere — verify it is not chained.', c);
  },
  'urls-no-session-tokens': (ctx) => {
    const bad = ctx.homepage.root.querySelectorAll('a[href]').map((a) => a.getAttribute('href')).filter((h) => /([?&])(sessionid|sid|phpsessid|jsessionid|token|auth)=/i.test(h || ''));
    if (bad.length) return fail('Internal links contain session/auth tokens in the URL.', bad.slice(0, 4).join('\n'));
    return pass('No session/auth tokens in sampled URLs.');
  },
  'urls-slug-hygiene': (ctx) => slugCheck(ctx),
  'urls-hreflang-language-codes': (ctx) => {
    const codes = linkRel(ctx.homepage.root, 'alternate').map((l) => l.getAttribute('hreflang')).filter(Boolean);
    if (!codes.length) return skip('No hreflang tags.');
    const bad = codes.filter((c) => c.toLowerCase() !== 'x-default' && !bcp47.test(c));
    if (bad.length) return fail('Invalid hreflang codes (must be BCP 47).', bad.join(', '));
    return pass('hreflang codes are valid BCP 47.');
  },
  'urls-internal-links-no-redirect': async (ctx) => {
    const links = [...new Set(ctx.homepage.root.querySelectorAll('a[href]').map((a) => abs(a.getAttribute('href'), ctx.homepage.url)).filter((u) => { try { return new URL(u).origin === ctx.origin && !u.includes('#'); } catch { return false; } }))].slice(0, 10);
    if (!links.length) return manual('No internal links to sample.');
    const redirecting = [];
    for (const u of links) { const r = await get(u, { redirect: 'manual' }); if (r.status >= 300 && r.status < 400) redirecting.push(`${u} -> ${r.status}`); }
    if (redirecting.length) return warn(`${redirecting.length}/${links.length} internal links hit a redirect instead of the final URL.`, redirecting.join('\n'));
    return pass(`All ${links.length} sampled internal links point directly to 200s.`);
  },

  // ------------------------------------------------------------- accessibility
  'accessibility-html-lang-valid': (ctx) => langCheck(ctx),
  'accessibility-viewport-allows-zoom': (ctx) => {
    const v = (metaMap(ctx.homepage.root)['viewport'] || '').toLowerCase();
    if (/user-scalable\s*=\s*(no|0)/.test(v) || /maximum-scale\s*=\s*1(\.0)?\b/.test(v)) return fail('Viewport disables zoom (user-scalable=no / maximum-scale=1) — an accessibility failure.', v);
    return pass('Viewport allows user zoom.');
  },
  'accessibility-skip-to-content-link': (ctx) => {
    const a = ctx.homepage.root.querySelectorAll('a[href^="#"]').find((x) => /skip/i.test(x.text) || /skip/i.test(x.getAttribute('href') || ''));
    return a ? pass('Skip-to-content link present.', a.getAttribute('href')) : warn('No skip-to-content link found as an early focusable element.');
  },
  'accessibility-image-alt-text': (ctx) => altTextCheck(ctx),
  'accessibility-page-title-unique': (ctx) => CHECKS['metadata-title-present-and-unique'](ctx),
  'accessibility-heading-structure': (ctx) => h1Check(ctx),
  'accessibility-semantic-landmarks': (ctx) => {
    const r = ctx.homepage.root;
    const mains = r.querySelectorAll('main').length;
    const missing = [];
    if (mains === 0) missing.push('<main>');
    if (!r.querySelector('header')) missing.push('<header>');
    if (!r.querySelector('nav')) missing.push('<nav>');
    if (!r.querySelector('footer')) missing.push('<footer>');
    if (mains > 1) return warn(`${mains} <main> landmarks (should be exactly one).`);
    if (missing.length) return warn(`Missing semantic landmarks: ${missing.join(', ')}.`);
    return pass('Semantic landmarks present (header, nav, main, footer).');
  },
  'accessibility-form-inputs-labeled': (ctx) => {
    const inputs = ctx.homepage.root.querySelectorAll('input, select, textarea').filter((i) => !['hidden', 'submit', 'button'].includes((i.getAttribute('type') || '').toLowerCase()));
    if (!inputs.length) return manual('No form inputs on the homepage to check.');
    const labels = ctx.homepage.root.querySelectorAll('label[for]').map((l) => l.getAttribute('for'));
    const unlabeled = inputs.filter((i) => !(i.getAttribute('aria-label') || i.getAttribute('aria-labelledby') || (i.getAttribute('id') && labels.includes(i.getAttribute('id')))));
    if (unlabeled.length) return warn(`${unlabeled.length}/${inputs.length} form inputs have no associated label.`);
    return pass(`All ${inputs.length} form inputs are labeled.`);
  },
  'accessibility-buttons-links-accessible-names': (ctx) => {
    const els = ctx.homepage.root.querySelectorAll('a[href], button');
    const empty = els.filter((e) => !e.text.trim() && !e.getAttribute('aria-label') && !e.getAttribute('title') && !e.querySelector('img[alt]:not([alt=""])') && !e.querySelector('svg[aria-label], svg title'));
    if (empty.length) return warn(`${empty.length} link(s)/button(s) have no accessible name (icon-only without aria-label).`);
    return pass('Links and buttons have accessible names.');
  },

  // ----------------------------------------------------------------- platform
  'platform-https-enforced-no-mixed-content': (ctx) => {
    const h = ctx.redirects.httpToHttps;
    const mixed = (ctx.homepage.html.match(/(?:src|href)=["']http:\/\/(?!localhost)/gi) || []).length;
    if (mixed) return fail(`${mixed} mixed-content (http://) resource reference(s) on an HTTPS page.`);
    if (h.tested && !h.ok) return fail('HTTP is not redirected to HTTPS.');
    return pass('HTTPS enforced with no mixed-content references detected.');
  },
  'platform-custom-domain-configured': (ctx) => {
    if (isPlatformDefaultDomain(ctx.host)) return warn(`Audited host ${ctx.host} is a platform default domain — attach and audit your custom domain.`);
    return pass(`Custom domain in use (${ctx.host}).`);
  },
  'platform-www-apex-canonical-redirect': (ctx) => CHECKS['urls-www-nonwww-single-domain'](ctx),
  'platform-default-domain-noindex': (ctx) => CHECKS['crawlability-preview-deploys-noindexed'](ctx),
  'platform-security-headers-baseline': (ctx) => {
    const h = ctx.homepage.headers;
    const checks = {
      'Strict-Transport-Security': h['strict-transport-security'],
      'X-Content-Type-Options': h['x-content-type-options'],
      'Referrer-Policy': h['referrer-policy'],
      'Permissions-Policy': h['permissions-policy'],
      'frame protection': h['x-frame-options'] || (/frame-ancestors/i.test(h['content-security-policy'] || '') ? 'csp' : undefined),
    };
    const missing = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
    if (missing.includes('Strict-Transport-Security')) return fail(`Missing security headers: ${missing.join(', ')}.`);
    if (missing.length) return warn(`Missing security headers: ${missing.join(', ')}.`);
    return pass('Baseline security headers are present.');
  },
  'platform-content-security-policy': (ctx) =>
    (ctx.homepage.headers['content-security-policy'] ? pass('Content-Security-Policy header present.') : warn(`No Content-Security-Policy header. Add one${isAstro(ctx) ? ' (Astro 5 has built-in CSP support)' : ''}; even \`frame-ancestors 'self'; base-uri 'self'; object-src 'none'\` blocks framing and plugin abuse without touching your scripts.`)),
  'platform-security-txt-present': async (ctx) => {
    const r = await get(ctx.origin + '/.well-known/security.txt');
    return isRealFile(r) && /contact:/i.test(r.body) ? pass('security.txt present at /.well-known/security.txt.') : manual('Optional: add /.well-known/security.txt (RFC 9116).');
  },

  // -------------------------------------------------------------------- trust
  'trust-analytics-installed-firing': (ctx) => {
    const html = htmlPages(ctx).map((p) => p.html).join('\n');
    const found = [];
    if (/googletagmanager\.com\/gtag|gtag\(/.test(html)) found.push('GA4/gtag');
    if (/googletagmanager\.com\/gtm/.test(html)) found.push('GTM');
    if (/plausible\.io|data-domain=/.test(html)) found.push('Plausible');
    if (/static\.cloudflareinsights\.com|cloudflare.*beacon/.test(html)) found.push('Cloudflare Web Analytics');
    if (/cdn\.usefathom|umami|posthog|matomo/.test(html)) found.push('other analytics');
    if (!found.length) return warn('No analytics snippet detected. Install GA4 or a privacy-friendly analytics tool.');
    return pass(`Analytics detected: ${found.join(', ')}. (Confirm it fires across View Transitions.)`);
  },
  'trust-gsc-domain-property-dns-verified': (ctx) => {
    const tag = metaAll(ctx.homepage.root, 'google-site-verification').length || ctx.homepage.root.querySelector('meta[name="google-site-verification"]');
    return tag ? pass('Google site-verification meta tag present (prefer a DNS-verified Domain property too).') : manual('Verify a Google Search Console Domain property (DNS TXT preferred).');
  },
  'trust-privacy-policy-present-linked': (ctx) => {
    const link = ctx.homepage.root.querySelectorAll('a[href]').find((a) => /privacy/i.test(a.text) || /privacy/i.test(a.getAttribute('href') || ''));
    return link ? pass('Privacy policy is linked from the homepage.', link.getAttribute('href')) : warn('No privacy policy link found on the homepage.');
  },
  'trust-about-contact-pages-present': (ctx) => {
    const links = ctx.homepage.root.querySelectorAll('a[href]');
    const about = links.find((a) => /about/i.test(a.getAttribute('href') || '') || /about/i.test(a.text));
    // A mailto: or tel: link is a working contact method, also without the word "contact".
    const contact = links.find((a) => /contact|^\s*(mailto|tel):/i.test(a.getAttribute('href') || '') || /contact/i.test(a.text));
    const miss = [];
    if (!about) miss.push('About');
    if (!contact) miss.push('Contact');
    if (miss.length === 2) return warn('No About or Contact links found (E-E-A-T trust signals).');
    if (miss.length) return warn(`Missing ${miss.join(' & ')} link.`);
    return pass('About and Contact pages are linked.');
  },
  'trust-broken-link-check': (ctx) => CHECKS['crawlability-no-broken-or-orphan-pages'](ctx),

  // ------------------------------------------------------------- antipatterns
  'antipatterns-no-indexable-staging-preview': (ctx) => CHECKS['crawlability-preview-deploys-noindexed'](ctx),
  'antipatterns-no-blocking-css-js-in-robots': (ctx) => CHECKS['crawlability-robots-allows-css-js'](ctx),
  'antipatterns-no-noindex-plus-disallow-conflict': (ctx) => {
    if (!ctx.robots.ok) return pass('No robots.txt.');
    const conflicts = new Set();
    for (const p of htmlPages(ctx)) {
      if (hasNoindex(p.root, p.headers) && !canFetch(ctx.robots, 'googlebot', pathOf(p.url)).allowed) conflicts.add(p.url);
    }
    for (const e of ctx.sitemapCrawl?.entries || []) if (e.noindex && e.blockedForGoogle) conflicts.add(e.url);
    if (conflicts.size) return fail('Pages are both noindex AND disallowed in robots.txt — Google can never see the noindex.', list([...conflicts]));
    return pass('No noindex + Disallow conflicts detected.');
  },
  'antipatterns-no-fake-or-misused-structured-data': (ctx) => CHECKS['structured-data-valid-json-ld-clean'](ctx),
  'antipatterns-no-keywords-meta-tag': (ctx) => noKeywords(ctx),
  'antipatterns-no-rel-next-prev-for-google': (ctx) => {
    const has = linkRel(ctx.homepage.root, 'next').length || linkRel(ctx.homepage.root, 'prev').length;
    return has ? warn('rel=next/prev present — harmless, but Google ignores it for indexing. Do not rely on it.') : pass('No rel=next/prev relied upon.');
  },
  'antipatterns-no-hidden-text-keyword-stuffing': (ctx) => {
    const hidden = inlineHiddenText(ctx.homepage.root);
    const shown = hidden.map(({ tag, text }) => `<${tag}> "${text.length > 80 ? `${text.slice(0, 80)}…` : text}"`);
    if (hidden.length > 3) return warn(`${hidden.length} elements with text are hidden by an inline style — verify none hide keyword-stuffed text.`, list(shown, 10));
    return pass('No obvious hidden-text/keyword-stuffing patterns.', shown.length ? list(shown, 10) : undefined);
  },
};

// PSI / Lighthouse-backed checks (only meaningful when a PAGESPEED_API_KEY is set).
Object.assign(CHECKS, {
  'performance-lcp-threshold': (ctx) => psiLab(ctx, 'lcpMs', 2500, 4000, 'LCP', 'ms'),
  'performance-cls-threshold': (ctx) => psiLab(ctx, 'cls', 0.1, 0.25, 'CLS', ''),
  'performance-inp-threshold': (ctx) => psiInp(ctx),
  'performance-crux-field-data-passing': (ctx) => psiCrux(ctx),
  'performance-fcp-speed-index': (ctx) => psiFcpSi(ctx),
  'performance-lighthouse-score-90-plus': (ctx) => psiScore(ctx),
  'performance-no-render-blocking-resources': (ctx) => psiRenderBlock(ctx),
  'performance-no-unused-js-css-tbt': (ctx) => psiTbt(ctx),
  'accessibility-color-contrast': (ctx) => psiA11y(ctx),
  'images-lcp-eager-priority': (ctx) => CHECKS['performance-lcp-image-priority'](ctx),
  'images-lazy-load-below-fold': (ctx) => belowFoldLazy(ctx),
  'performance-below-fold-image-loading': (ctx) => belowFoldLazy(ctx),
});

function needPsi() { return manual('Add a PAGESPEED_API_KEY (or run Lighthouse) to measure this automatically.'); }
function psiLab(ctx, key, good, poor, label, unit) {
  if (!ctx.psi) return needPsi();
  const v = ctx.psi.lab[key];
  if (v == null) return needPsi();
  const show = unit === 'ms' ? `${Math.round(v)}ms` : v.toFixed(3);
  if (v <= good) return pass(`Lab ${label} ${show} (good).`);
  if (v <= poor) return warn(`Lab ${label} ${show} (needs improvement; target ≤ ${good}${unit}).`);
  return fail(`Lab ${label} ${show} (poor; target ≤ ${good}${unit}).`);
}
function psiInp(ctx) {
  if (!ctx.psi) return needPsi();
  const f = ctx.psi.field.inp;
  if (!f) return manual('INP needs CrUX field data (not enough traffic). Measure with web-vitals RUM.');
  if (f.p75 <= 200) return pass(`Field INP ${f.p75}ms (good).`);
  if (f.p75 <= 500) return warn(`Field INP ${f.p75}ms (needs improvement; target ≤ 200ms).`);
  return fail(`Field INP ${f.p75}ms (poor; target ≤ 200ms).`);
}
function psiCrux(ctx) {
  if (!ctx.psi) return needPsi();
  if (!ctx.psi.field.hasData) return manual('No CrUX field data yet (low traffic). Re-check after launch or use RUM.');
  const o = ctx.psi.field.overall;
  if (o === 'FAST') return pass('CrUX field data: all Core Web Vitals pass at p75.');
  if (o === 'AVERAGE') return warn('CrUX field data: Core Web Vitals partially passing.');
  return fail('CrUX field data: Core Web Vitals failing at p75.');
}
function psiFcpSi(ctx) {
  if (!ctx.psi) return needPsi();
  const { fcpMs, siMs } = ctx.psi.lab;
  if (fcpMs == null) return needPsi();
  const okFcp = fcpMs <= 1800, okSi = siMs == null || siMs <= 3400;
  if (okFcp && okSi) return pass(`Lab FCP ${Math.round(fcpMs)}ms, Speed Index ${siMs ? Math.round(siMs) + 'ms' : 'n/a'}.`);
  return warn(`Lab FCP ${Math.round(fcpMs)}ms / SI ${siMs ? Math.round(siMs) + 'ms' : 'n/a'} (targets ≤1800 / ≤3400).`);
}
function psiScore(ctx) {
  if (!ctx.psi || ctx.psi.perfScore == null) return needPsi();
  const s = ctx.psi.perfScore;
  if (s >= 90) return pass(`Lighthouse Performance ${s}/100 (mobile).`);
  if (s >= 50) return warn(`Lighthouse Performance ${s}/100 (mobile; aim for 90+).`);
  return fail(`Lighthouse Performance ${s}/100 (mobile; poor).`);
}
function psiRenderBlock(ctx) {
  if (!ctx.psi) return needPsi();
  const s = ctx.psi.lab.renderBlocking;
  if (s && s.score !== null) return s.score >= 0.9 ? pass('No render-blocking requests flagged by Lighthouse.') : warn(`Lighthouse found render-blocking requests${s.text ? ` (${s.text})` : ''}.`);
  const n = ctx.psi.lab.renderBlockingItems;
  if (!n) return pass('No render-blocking resources flagged by Lighthouse.');
  return warn(`${n} render-blocking resource(s) (~${Math.round(ctx.psi.lab.renderBlockingMs || 0)}ms potential savings).`);
}
function psiTbt(ctx) {
  if (!ctx.psi) return needPsi();
  const v = ctx.psi.lab.tbtMs;
  if (v == null) return needPsi();
  if (v <= 200) return pass(`Total Blocking Time ${Math.round(v)}ms.`);
  if (v <= 600) return warn(`Total Blocking Time ${Math.round(v)}ms (target ≤200ms).`);
  return fail(`Total Blocking Time ${Math.round(v)}ms (poor).`);
}
function psiA11y(ctx) {
  if (!ctx.psi || ctx.psi.a11yScore == null) return manual('Run Lighthouse/axe to verify WCAG AA color contrast.');
  const s = ctx.psi.a11yScore;
  if (s >= 95) return pass(`Lighthouse Accessibility ${s}/100 (contrast included).`);
  return warn(`Lighthouse Accessibility ${s}/100 — review contrast and a11y audits.`);
}
function belowFoldLazy(ctx) {
  const imgs = images(ctx.homepage.root);
  if (imgs.length <= 2) return manual('Too few images to assess below-fold lazy-loading.');
  const below = imgs.slice(2);
  const notLazy = below.filter((i) => (i.getAttribute('loading') || '') !== 'lazy');
  if (notLazy.length > below.length / 2) return warn(`${notLazy.length}/${below.length} likely below-fold images are not loading="lazy".`);
  return pass('Below-the-fold images use loading="lazy".');
}

// A few more checks derived from data we already collected.
Object.assign(CHECKS, {
  'urls-no-redirect-chains': (ctx) => {
    const homeHops = ctx.homepage.redirectChain?.length || 0;
    if (homeHops > 1) return fail(`Homepage resolves through ${homeHops} redirect hops.`);
    const chains = (ctx.variants || []).filter((v) => v.hops >= 2);
    if (chains.length) return warn(`${chains.length} address(es) need 2 or more redirects to reach the main URL. Redirect each one straight to the final URL.`, list(chains.map((v) => `${v.url}  ->  ${v.chain.join(' -> ')}  ->  ${v.finalUrl}`)));
    return pass('Tested redirects resolve in a single hop.');
  },
  'urls-redirect-type-correct': (ctx) => {
    const issues = [];
    if (ctx.redirects.httpToHttps?.ok && !ctx.redirects.httpToHttps.permanent) issues.push('HTTP→HTTPS is not 301/308');
    if (ctx.redirects.wwwVariant?.ok && !ctx.redirects.wwwVariant.permanent) issues.push('www↔apex is not 301/308');
    if (issues.length) return warn(`Canonicalization redirects should be permanent: ${issues.join('; ')}.`);
    return pass('Canonicalization redirects use permanent 301/308 (where tested).');
  },
  'platform-trailingslash-consistent': (ctx) => CHECKS['foundations-trailing-slash-enforced'](ctx),
  'platform-preview-deployments-noindex': (ctx) => CHECKS['crawlability-preview-deploys-noindexed'](ctx),
  'performance-http2-http3-enabled': () => manual('Verify HTTP/2 or HTTP/3 with a tool like `curl -I --http2`/`--http3` or webpagetest. Cloudflare and Vercel both enable HTTP/2+3 by default on custom domains.'),
  'trust-per-page-head-meta-complete': (ctx) => {
    const bad = [];
    for (const p of htmlPages(ctx)) {
      const miss = [];
      if (!txt(p.root.querySelector('title'))) miss.push('title');
      if (!canonical(p.root)) miss.push('canonical');
      if (!metaMap(p.root)['description']) miss.push('description');
      if (miss.length) bad.push(`${p.url} (${miss.join(',')})`);
    }
    if (bad.length) return warn(`${bad.length} sampled page(s) have an incomplete <head>.`, bad.join('\n'));
    return pass(`All ${htmlPages(ctx).length} sampled pages emit a complete title/canonical/description.`);
  },
  'performance-build-minified': async (ctx) => {
    const asset = ctx.homepage.root.querySelectorAll('link[href], script[src]')
      .map((e) => e.getAttribute('href') || e.getAttribute('src'))
      .find((s) => s && HASHED_ASSET.test(s));
    if (!asset) return manual('No hashed CSS/JS build asset found to test minification.');
    const r = await get(abs(asset, ctx.homepage.url));
    if (!r.ok || looksLikeHtml(r)) return manual('Could not fetch a build asset to test minification.');
    const nl = (r.body.match(/\n/g) || []).length;
    const ratio = nl / Math.max(1, r.body.length);
    if (ratio > 0.02) return warn('A build asset looks unminified (many newlines). Ensure production minification is on.');
    if (/\/\/[#@]\s*sourceMappingURL/.test(r.body)) return warn('Source map reference shipped in a production asset.');
    return pass('Build assets are minified.');
  },
  'structured-data-article-blog-posts': (ctx) => {
    const articles = htmlPages(ctx).filter((p) => jsonLdNodes(p.root).some(isArticleNode) || (ARTICLE_URL.test(pathOf(p.url)) && !isListingPage(p)));
    if (!articles.length) return manual('No article/blog pages sampled.');
    const bad = [];
    for (const p of articles) {
      const node = jsonLdNodes(p.root).find(isArticleNode);
      if (!node) { bad.push(`${p.url} (no Article schema)`); continue; }
      const miss = ['headline', 'image', 'datePublished', 'author'].filter((k) => !node[k]);
      if (miss.length) bad.push(`${p.url} (missing ${miss.join(',')})`);
    }
    if (bad.length) return warn(`${bad.length}/${articles.length} article page(s) have incomplete Article schema.`, bad.join('\n'));
    return pass(`Article schema complete on ${articles.length} sampled article page(s).`);
  },
  'structured-data-article-author-person': (ctx) => {
    const nodes = htmlPages(ctx).flatMap((p) => jsonLdNodes(p.root)).filter((n) => /article|blogposting/i.test([].concat(n['@type'] || []).join(',')));
    if (!nodes.length) return manual('No Article schema sampled.');
    const bad = nodes.filter((n) => n.author && (Array.isArray(n.author) ? n.author : [n.author]).some((a) => a && a['@type'] && String(a['@type']).toLowerCase() !== 'person'));
    if (bad.length) return warn('Some Article author entries are not @type Person.');
    return pass('Article authors are typed as Person (where present).');
  },
});

// ---------------------------------------------------------------- shared helpers

// An inline style that hides an element's text: display:none, visibility:hidden,
// a font size of exactly zero, or a text-indent of -100 or more. (`font-size:0.68rem`
// is small text, not hidden text.)
const HIDING_STYLE = /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0(?:\.0+)?(?:px|em|rem|pt|%)?\s*(?:!important\s*)?(?:;|$)|text-indent\s*:\s*-\d{3,})/i;
// Hidden by design and never page text: tracking iframes in <noscript>, SVG parts
// (gradient stops), templates, scripts and styles.
const NOT_PAGE_TEXT = new Set(['noscript', 'iframe', 'svg', 'template', 'script', 'style']);

/** Outermost elements that carry text and are hidden by their own inline style. */
function inlineHiddenText(root) {
  const out = [];
  const seen = new Set();
  for (const el of root.querySelectorAll('[style]')) {
    if (!HIDING_STYLE.test(el.getAttribute('style') || '')) continue;
    let skip = false;
    for (let a = el; a && a.tagName; a = a.parentNode) {
      if (NOT_PAGE_TEXT.has(a.tagName.toLowerCase()) || (a !== el && seen.has(a))) { skip = true; break; }
    }
    if (skip) continue;
    const text = el.text.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    seen.add(el);
    out.push({ tag: el.tagName.toLowerCase(), text });
  }
  return out;
}

// A blog index, a paginated or tag/category list, or a page typed as a list
// links to articles but is not one.
const LISTING_TYPES = /^(blog|collectionpage|itemlist|searchresultspage)$/i;
const ARTICLE_URL = /\/(?:blog|articles?|posts?|news)\/[^/?#]+/i;
const LISTING_URL = /\/(?:blog|articles?|posts?|news)\/(?:page|category|categories|tags?|authors?)(?:\/|$)/i;
function isListingPage(p) {
  if (LISTING_URL.test(pathOf(p.url))) return true;
  return jsonLdNodes(p.root).some((n) => [].concat(n?.['@type'] || []).some((t) => LISTING_TYPES.test(String(t))));
}
const ARTICLE_TYPE = /^(article|blogposting|newsarticle|techarticle|report|scholarlyarticle)$/i;
const isArticleNode = (n) => [].concat(n?.['@type'] || []).some((t) => ARTICLE_TYPE.test(String(t)));

function slugCheck(ctx) {
  const bad = ctx.pages
    .map((p) => { try { return new URL(p.url).pathname; } catch { return ''; } })
    .filter((path) => path && path !== '/' && (/[A-Z]/.test(path) || /[_ ]/.test(path) || /[^\x00-\x7F]/.test(path)));
  if (bad.length) return warn('Some URLs are not clean (uppercase, underscores, spaces, or non-ASCII).', [...new Set(bad)].join('\n'));
  return pass('Sampled URL slugs are lowercase and hyphenated.');
}
function langCheck(ctx) {
  const html = ctx.homepage.root.querySelector('html');
  const lang = html ? html.getAttribute('lang') : undefined;
  if (!lang) return fail('No lang attribute on <html>.');
  if (!bcp47.test(lang)) return warn(`lang="${lang}" is not a valid BCP 47 code.`);
  return pass(`<html lang="${lang}"> set and valid.`);
}
function h1Check(ctx) {
  const offenders = [];
  for (const p of htmlPages(ctx)) {
    const h1 = p.root.querySelectorAll('h1').length;
    if (h1 !== 1) offenders.push(`${p.url} (${h1} h1)`);
  }
  if (offenders.length) return warn('Pages without exactly one H1.', offenders.join('\n'));
  return pass(`Every sampled page has exactly one H1 (${htmlPages(ctx).length} checked).`);
}
// True when the HTML shows that the image's box is known before it loads:
// width + height attributes, an inline aspect-ratio, or a fixed inline height,
// on the image or on a near ancestor (a common pattern is a wrapper with
// aspect-ratio and an image at 100% x 100%).
function reservesSpace(img) {
  if (img.getAttribute('width') && img.getAttribute('height')) return true;
  let el = img;
  for (let depth = 0; depth < 4 && el && el.getAttribute; depth++, el = el.parentNode) {
    const st = el.getAttribute('style') || '';
    if (/aspect-ratio\s*:/i.test(st)) return true;
    const h = st.match(/(?:^|;)\s*height\s*:\s*([^;]+)/i);
    if (h && !/%|auto/i.test(h[1]) && depth > 0) return true;
    const w = st.match(/(?:^|;)\s*width\s*:\s*([^;]+)/i);
    if (h && w && !/%|auto/i.test(h[1]) && !/%|auto/i.test(w[1])) return true;
  }
  return false;
}
function imgDimensions(ctx) {
  // Lighthouse measures the layout in a browser, so its verdict overrules the HTML.
  const lh = ctx.psi?.lab?.unsizedImages;
  if (lh && lh.score !== null) {
    return lh.score >= 0.9
      ? pass('Lighthouse: image elements have an explicit width and height.')
      : fail(`Lighthouse: ${lh.items ?? 'some'} image(s) have no explicit width and height — a layout-shift (CLS) risk.`);
  }
  const imgs = images(ctx.homepage.root);
  if (!imgs.length) return manual('No images on the homepage.');
  const missing = imgs.filter((i) => !reservesSpace(i));
  if (!missing.length) return pass(`All ${imgs.length} homepage images reserve their space (width/height attributes or a CSS aspect-ratio).`);
  return warn(`${missing.length}/${imgs.length} images have no width/height attributes and no inline aspect-ratio. A stylesheet can still reserve the space, so this is not proof of a layout shift: confirm with PageSpeed Insights ("Image elements have explicit width and height").`, list(missing.map((i) => i.getAttribute('src') || '(no src)'), 5));
}
function altTextCheck(ctx) {
  const imgs = images(ctx.homepage.root);
  if (!imgs.length) return manual('No images on the homepage.');
  const missing = imgs.filter((i) => i.getAttribute('alt') === null || i.getAttribute('alt') === undefined);
  if (missing.length) return fail(`${missing.length}/${imgs.length} images have NO alt attribute (use alt="" for decorative).`, missing.map((i) => i.getAttribute('src')).slice(0, 5).join('\n'));
  return pass(`All ${imgs.length} homepage images have an alt attribute.`);
}
function noKeywords(ctx) {
  return metaMap(ctx.homepage.root)['keywords'] !== undefined
    ? warn('Legacy <meta name="keywords"> present — Google ignores it; remove it.')
    : pass('No legacy keywords meta tag.');
}
function deprecatedSchema(ctx) {
  const found = new Set();
  for (const p of htmlPages(ctx)) for (const n of jsonLdNodes(p.root)) {
    const t = [].concat(n['@type'] || []).map((x) => String(x).toLowerCase());
    if (t.includes('faqpage')) found.add('FAQPage');
    if (t.includes('howto')) found.add('HowTo');
  }
  if (found.size) return warn(`Deprecated rich-result schema in use: ${[...found].join(', ')} (Google retired these rich results for most sites).`);
  return pass('No deprecated FAQPage/HowTo rich-result schema relied upon.');
}

// Checks learned from comparing the auditor with a PageSpeed Insights run.
const kib = (bytes) => `${Math.round(bytes / 1024)} KiB`;
Object.assign(CHECKS, {
  'performance-static-assets-cache-lifetime': (ctx) => {
    const items = ctx.imageProbe?.items || [];
    if (!items.length) return manual('No homepage image could be fetched to read its cache lifetime.');
    const month = 30 * 24 * 3600;
    const short = items.filter((i) => !i.immutable && (i.maxAge === null || i.maxAge < month));
    if (!short.length) return pass(`All ${items.length} homepage images checked are cached for 30 days or more.`);
    return warn(`${short.length} of ${items.length} homepage images are cached for less than 30 days. A returning visitor downloads them again.`, list(short.map((i) => `${i.url}  ->  ${i.cacheControl || '(no cache-control)'}`)));
  },
  'images-file-size-reasonable': (ctx) => {
    const items = (ctx.imageProbe?.items || []).filter((i) => i.bytes);
    if (!items.length) return manual('No homepage image size could be read.');
    const big = items.filter((i) => i.bytes > 200 * 1024).sort((a, b) => b.bytes - a.bytes);
    const line = (i) => `${kib(i.bytes)}  ${i.url}`;
    if (big.some((i) => i.bytes > 1024 * 1024)) return fail(`${big.length} of ${items.length} homepage images are over 200 KiB, and the largest is ${kib(big[0].bytes)}. Large images are the most common cause of a slow LCP.`, list(big.map(line)));
    if (big.length) return warn(`${big.length} of ${items.length} homepage images are over 200 KiB (largest ${kib(big[0].bytes)}). Resize or compress them; this is the file in \`src\`, a \`srcset\` can serve a smaller one to phones.`, list(big.map(line)));
    return pass(`All ${items.length} homepage images checked are under 200 KiB.`);
  },
  'urls-no-duplicate-url-versions': (ctx) => {
    const vs = ctx.variants || [];
    if (!vs.length) return manual('The URL variants were not tested.');
    const rows = vs.map((v) => {
      const hostKind = v.kind === 'http' || v.kind === 'www' || v.kind === 'http+www' || v.kind === 'slash';
      let level = 'ok', text;
      if (v.status === 0) text = 'does not answer (no copy of the site there)';
      else if (v.status >= 400) text = `HTTP ${v.status} (no copy of the site there)`;
      else if (v.status >= 300) { level = 'warn'; text = `redirects (${v.chain.join(' -> ')}) but does not end on a page`; }
      else if (v.redirectsToMain) {
        text = `redirects (${v.chain.join(' -> ')}) to the main URL`;
        if (v.hops >= 2) { level = 'warn'; text += `, in ${v.hops} hops`; }
        // 302 / 307 say "temporary": the old address can stay in the index. Use 301 or 308.
        if (v.chain.some((c) => c === 302 || c === 303 || c === 307)) { level = 'warn'; text += ', with a temporary redirect (use 301 or 308)'; }
      }
      else if (v.canonicalToMain) {
        if (hostKind) { level = 'warn'; text = `answers 200 at ${v.finalUrl}; only its canonical tag points to the main URL (a redirect is stronger)`; }
        else text = 'answers 200, and its canonical tag points to the main URL';
      } else { level = 'fail'; text = `answers 200 at ${v.finalUrl} with ${v.canonical ? `canonical ${v.canonical}` : 'no canonical'}: a duplicate copy`; }
      return { level, line: `${v.label.padEnd(18)} ${v.url}  ->  ${text}` };
    });
    const evidence = rows.map((r) => `${r.level === 'ok' ? 'ok  ' : r.level === 'warn' ? 'warn' : 'FAIL'}  ${r.line}`).join('\n');
    const failed = rows.filter((r) => r.level === 'fail').length;
    const warned = rows.filter((r) => r.level === 'warn').length;
    if (failed) return fail(`${failed} other address(es) serve a copy of the site with no redirect and no canonical to the main URL. Search engines can index both.`, evidence);
    if (warned) return warn(`${warned} other address(es) of the site are joined to the main URL in a weak way (canonical tag only, a temporary redirect, or a redirect chain).`, evidence);
    return pass(`All ${rows.length} other addresses tested (http, www, /index.html, a tracking parameter, the other slash form) lead to one main URL.`, evidence);
  },
  'urls-parameters-handled': (ctx) => {
    const v = (ctx.variants || []).find((x) => x.kind === 'parameter');
    if (!v || v.status === 0) return manual('The parameter URL could not be tested.');
    if (v.status >= 400) return warn(`The homepage with a tracking parameter returns HTTP ${v.status}. Links from ads and newsletters carry such parameters and must load.`, v.url);
    if (v.redirectsToMain || v.canonicalToMain) return pass('A URL with a tracking parameter names the clean URL as its canonical (or redirects to it).');
    return fail(`The homepage with a tracking parameter ${v.canonical ? `has the canonical ${v.canonical}` : 'has no canonical tag'}, so each parameter version can be indexed as a duplicate.`, v.url);
  },
});
