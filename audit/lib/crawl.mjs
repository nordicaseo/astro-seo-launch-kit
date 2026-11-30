// Builds the "audit context": fetches the homepage, robots.txt, the sitemap(s),
// a sample of internal pages, every sitemap URL (up to a cap), and runs the
// redirect / asset / bot / render probes the checks need.
import {
  get, follow, abs, normalizeTarget, toggleWww, looksLikeHtml, mapLimit, sameUrl,
  setUserAgent, getUserAgent, HASHED_ASSET,
} from './util.mjs';
import { parseHtml, internalLinks, robotsDirectives, canonical } from './dom.mjs';
import { parseRobots, canFetch } from './robots.mjs';
import { PROBE_BOTS, BROWSER_UA } from './bots.mjs';
import { findBrowser, renderUrl } from './render.mjs';
import { detectFramework } from './framework.mjs';

const MAX_CHILD_SITEMAPS = 25;
const MAX_SITEMAP_FILES = 80;
const MAX_SITEMAP_DEPTH = 3;
const MAX_SITEMAP_URLS = 50000;

const locRe = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
const unXml = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
function extractLocs(xml) {
  const out = [];
  let m;
  locRe.lastIndex = 0;
  while ((m = locRe.exec(xml))) out.push(unXml(m[1].trim()));
  return out;
}
const isSitemapXml = (res) => res.ok && /<(urlset|sitemapindex)[\s>]/i.test(res.body);
const looksLikeSitemapFile = (u) => { try { return /\.xml$/i.test(new URL(u).pathname); } catch { return false; } };

/**
 * Read the site's sitemap files and return the page URLs in them.
 *
 * Entry files: every `Sitemap:` line of robots.txt; when none of them loads, the
 * first usual location that does. A <sitemapindex> is followed to its child
 * files. A <urlset> that lists sitemap files as if they were pages is a fault
 * (see the check `crawlability-sitemap-files-listed-in-sitemapindex`); the reader
 * records it in `nested` and still follows those files, so the page URLs are the
 * real pages and not the sitemap files. /sitemap.xml is the address most tools
 * read, so it is examined for that fault also when robots.txt names other files.
 */
async function loadSitemap(origin, robots) {
  const fetched = new Map(); // url -> Promise<file>
  const load = (url) => {
    if (!fetched.has(url)) {
      fetched.set(url, (async () => {
        if (fetched.size > MAX_SITEMAP_FILES) return { url, ok: false, error: 'not read (too many sitemap files)' };
        const res = await get(url);
        if (!isSitemapXml(res)) return { url, ok: false, error: res.status || res.error };
        return {
          url, ok: true, status: res.status, contentType: res.headers['content-type'] || '', body: res.body,
          isIndex: /<sitemapindex[\s>]/i.test(res.body), locs: extractLocs(res.body),
        };
      })());
    }
    return fetched.get(url);
  };

  const walked = new Set();
  const announced = new Set(); // files a crawler finds the correct way: an entry file or a child of a <sitemapindex>
  const childSitemaps = [];
  const childErrors = [];
  const nested = []; // { file, sitemaps[], entries }: a <urlset> that lists sitemap files as pages
  let childrenSkipped = 0;

  // The entries of a <urlset>: pages, and the entries that are sitemap files.
  const splitUrlset = async (file) => {
    const probe = [...new Set(file.locs.filter(looksLikeSitemapFile))].slice(0, MAX_CHILD_SITEMAPS);
    const found = new Map();
    await mapLimit(probe, 4, async (u) => { const f = await load(u); if (f.ok) found.set(u, f); });
    if (found.size) nested.push({ file: file.url, sitemaps: [...found.keys()], entries: new Set(file.locs).size });
    return { pages: file.locs.filter((u) => !found.has(u)), sitemaps: [...found.values()] };
  };

  const walk = async (file, depth) => {
    if (walked.has(file.url) || depth > MAX_SITEMAP_DEPTH) return [];
    walked.add(file.url);
    if (file.isIndex) {
      // A sitemap index: read every child sitemap (up to a cap), not only the first.
      const children = file.locs.slice(0, MAX_CHILD_SITEMAPS);
      childSitemaps.push(...file.locs);
      childrenSkipped += file.locs.length - children.length;
      const lists = await mapLimit(children, 4, async (child) => {
        announced.add(child);
        const f = await load(child);
        if (!f.ok) { childErrors.push(`${child} -> ${f.error}`); return []; }
        return walk(f, depth + 1);
      });
      return lists.flat();
    }
    const { pages, sitemaps } = await splitUrlset(file);
    const lists = await mapLimit(sitemaps, 4, (f) => walk(f, depth + 1));
    return [...pages, ...lists.flat()];
  };

  const fromRobots = [...new Set((robots?.sitemaps || []).filter((s) => /^https?:\/\//i.test(s)))].slice(0, MAX_CHILD_SITEMAPS);
  const usual = [`${origin}/sitemap-index.xml`, `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`, `${origin}/sitemap-0.xml`];
  let entries = (await mapLimit(fromRobots, 4, load)).filter((f) => f.ok);
  for (const url of usual) {
    if (entries.length) break;
    const f = await load(url);
    if (f.ok) entries = [f];
  }
  if (!entries.length) {
    return { ok: false, url: usual[usual.length - 1], status: 0, urls: [], isIndex: false, entryUrls: [], childSitemaps: [], childErrors: [], nested: [], announced: [], childCount: 0, body: '' };
  }
  for (const f of entries) announced.add(f.url);
  const lists = [];
  for (const f of entries) lists.push(await walk(f, 0));

  // /sitemap.xml is examined for the fault only: its URLs are not added when it is not an entry file.
  const rootUrl = `${origin}/sitemap.xml`;
  if (!walked.has(rootUrl)) {
    const root = await load(rootUrl);
    if (root.ok && !root.isIndex) await splitUrlset(root);
  }

  const urls = [...new Set(lists.flat())].slice(0, MAX_SITEMAP_URLS);
  const first = entries[0];
  return {
    ok: true, url: first.url, status: first.status, contentType: first.contentType, body: first.body,
    isIndex: first.isIndex, entryUrls: entries.map((f) => f.url), childSitemaps, childErrors, childrenSkipped,
    nested, announced: [...announced], urls, childCount: urls.length,
  };
}

function makePage(res) {
  const root = parseHtml(res.body);
  return {
    requestedUrl: res.requestedUrl,
    url: res.url,
    status: res.status,
    ok: res.ok,
    headers: res.headers,
    html: res.body,
    bytes: Buffer.byteLength(res.body || '', 'utf8'),
    timeMs: res.timeMs,
    redirected: res.redirected,
    root,
  };
}

/** Pick sample URLs spread over the site's sections, never the homepage. */
function pickSample(urls, homepageUrl, n) {
  const buckets = new Map();
  const seen = new Set();
  for (const x of urls) {
    if (!/^https?:\/\//i.test(x) || sameUrl(x, homepageUrl)) continue;
    let key;
    try { const u = new URL(x); key = u.pathname.split('/').filter(Boolean)[0] || '/'; if (seen.has(u.href)) continue; seen.add(u.href); } catch { continue; }
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(x);
  }
  const out = [];
  const lists = [...buckets.values()];
  for (let i = 0; out.length < n && lists.some((l) => l.length > i); i++) {
    for (const l of lists) { if (l[i] && out.length < n) out.push(l[i]); }
  }
  return out;
}

function sameOriginLinks(root, baseUrl, origin, limit) {
  const out = [];
  const seen = new Set();
  for (const href of internalLinks(root, origin)) {
    try {
      const au = new URL(abs(href, baseUrl));
      au.hash = '';
      if (au.origin !== origin || sameUrl(au.href, baseUrl) || seen.has(au.href)) continue;
      seen.add(au.href);
      out.push(au.href);
    } catch { /* not a URL */ }
    if (out.length >= limit) break;
  }
  return out;
}

/** Evenly spaced pick of at most `max` items. */
function spread(list, max) {
  if (list.length <= max) return list;
  const out = [];
  for (let i = 0; i < max; i++) out.push(list[Math.floor((i * list.length) / max)]);
  return out;
}

/**
 * Fetch the sitemap's URLs and record, for each one, the facts that decide if a
 * search engine can index it: status, redirect, noindex, canonical, host and
 * robots.txt access for Googlebot.
 */
async function crawlSitemapUrls(sitemap, { maxUrls, host, robots }) {
  if (!sitemap.ok || !sitemap.urls.length || maxUrls <= 0) return { tested: false, entries: [], checked: 0, total: sitemap.urls.length };
  const list = spread(sitemap.urls.filter((u) => /^https?:\/\//i.test(u)), maxUrls);
  const entries = await mapLimit(list, 6, async (url) => {
    const e = { url, status: 0, location: null, noindex: false, canonical: null, canonicalElsewhere: false, hostMismatch: false, blockedForGoogle: false };
    let u;
    try { u = new URL(url); } catch { return e; }
    e.hostMismatch = u.hostname !== host;
    if (e.hostMismatch) return e; // do not send requests to another site
    e.blockedForGoogle = robots.ok ? !canFetch(robots, 'googlebot', u.pathname + u.search).allowed : false;
    const r = await get(url, { redirect: 'manual' });
    e.status = r.status;
    e.error = r.error || null;
    e.location = r.location ? abs(r.location, url) : null;
    if (r.ok && looksLikeHtml(r)) {
      const root = parseHtml(r.body);
      e.noindex = /\b(noindex|none)\b/.test(robotsDirectives(root, r.headers));
      const c = canonical(root);
      e.canonical = c ? abs(c, url) : null;
      e.canonicalElsewhere = !!e.canonical && !sameUrl(e.canonical, url);
    } else if (r.ok) {
      e.noindex = /\b(noindex|none)\b/i.test(r.headers['x-robots-tag'] || '');
    }
    return e;
  });
  return { tested: true, entries, checked: list.length, total: sitemap.urls.length, sampled: list.length < sitemap.urls.length };
}

/** A few facts about the homepage's images: file size and cache lifetime. */
async function probeImages(homepage) {
  const root = homepage.root;
  const urls = new Set();
  const add = (v) => { if (v && !/^data:/i.test(v)) urls.add(abs(v, homepage.url)); };
  root.querySelectorAll('link[rel="preload"]').filter((l) => (l.getAttribute('as') || '') === 'image').forEach((l) => add(l.getAttribute('href')));
  root.querySelectorAll('svg image').forEach((i) => add(i.getAttribute('href') || i.getAttribute('xlink:href')));
  root.querySelectorAll('img').forEach((i) => add(i.getAttribute('src')));
  const list = [...urls].filter((x) => /^https?:\/\//i.test(x)).slice(0, 8);
  const items = await mapLimit(list, 4, async (url) => {
    const r = await get(url, { method: 'HEAD' });
    const cc = r.headers['cache-control'] || '';
    const m = cc.match(/(?:^|[\s,])max-age=(\d+)/i);
    const maxAge = m ? Number(m[1]) : null;
    return { url, ok: r.ok, status: r.status, bytes: Number(r.headers['content-length']) || null, type: r.headers['content-type'] || '', cacheControl: cc, maxAge, immutable: /immutable/i.test(cc) };
  });
  return { tested: items.length > 0, items: items.filter((i) => i.ok && /^image\//i.test(i.type)) };
}

/**
 * Every other address the same page can have: http, the www twin, /index.html,
 * a tracking parameter, the other trailing-slash form. Each one must redirect
 * to the main URL, or at least name it as its canonical. A variant that answers
 * 200 on its own is a duplicate copy of the site.
 */
async function probeVariants({ host, protocol, origin, homepage, slashSample }) {
  const alt = toggleWww(host);
  const main = homepage.url;
  const list = [];
  if (protocol === 'https:') {
    list.push({ kind: 'http', label: 'http://', url: `http://${host}/`, expect: main });
    list.push({ kind: 'www', label: alt.startsWith('www.') ? 'www' : 'no www', url: `https://${alt}/`, expect: main });
    list.push({ kind: 'http+www', label: `http:// + ${alt.startsWith('www.') ? 'www' : 'no www'}`, url: `http://${alt}/`, expect: main });
  } else {
    list.push({ kind: 'www', label: alt.startsWith('www.') ? 'www' : 'no www', url: `${protocol}//${alt}/`, expect: main });
  }
  list.push({ kind: 'index.html', label: '/index.html', url: `${origin}/index.html`, expect: main });
  list.push({ kind: 'parameter', label: 'tracking parameter', url: `${origin}/?utm_source=seo-launch-kit-test`, expect: main });
  if (slashSample) {
    const su = new URL(slashSample.url);
    const toggled = su.pathname.endsWith('/') ? su.pathname.replace(/\/+$/, '') : su.pathname + '/';
    const c = canonical(slashSample.root);
    list.push({ kind: 'slash', label: su.pathname.endsWith('/') ? 'no trailing slash' : 'trailing slash', url: `${su.origin}${toggled}`, expect: c ? abs(c, slashSample.url) : slashSample.url });
  }
  return mapLimit(list, 3, async (v) => {
    const f = await follow(v.url);
    const out = { ...v, hops: f.chain.length, chain: f.chain.map((c) => c.status), status: f.final.status, finalUrl: f.final.url || v.url, error: f.final.error || null, canonical: null };
    if (f.final.ok && looksLikeHtml(f.final)) {
      const c = canonical(parseHtml(f.final.body));
      out.canonical = c ? abs(c, out.finalUrl) : null;
    }
    // redirected: the chain ends on the expected URL. A parameter is allowed to stay in the address.
    out.redirectsToMain = out.hops > 0 && out.status === 200 && sameUrl(out.finalUrl, v.expect);
    out.canonicalToMain = !!out.canonical && sameUrl(out.canonical, v.expect);
    return out;
  });
}

const CHALLENGE_WORDS = /just a moment|attention required|verify you are human|are you a robot|captcha|access denied|request blocked|bot detected|security checkpoint/i;
function isChallenge(r, browserLen = 0) {
  if (/challenge|block/i.test(r.headers?.['cf-mitigated'] || '')) return true;
  const head = (r.body || '').slice(0, 6000);
  if ([401, 403, 406, 429, 503].includes(r.status) && CHALLENGE_WORDS.test(head)) return true;
  // A 200 that is a short challenge page in place of the real page.
  return r.ok && browserLen > 2000 && r.body.length < browserLen * 0.3 && CHALLENGE_WORDS.test(head);
}

/**
 * Ask for the homepage as a browser and as each crawler. A firewall or host
 * that answers a crawler's name with 403 / 429 / a challenge page is invisible
 * in robots.txt, so this is the only way to see it from outside.
 */
async function probeBots(url) {
  const b = await get(url, { headers: { 'user-agent': BROWSER_UA } });
  const browser = { status: b.status, ok: b.ok, len: b.body.length, challenge: isChallenge(b) };
  const results = await mapLimit(PROBE_BOTS, 3, async (bot) => {
    const r = await get(url, { headers: { 'user-agent': bot.ua } });
    return { token: bot.token, label: bot.label, kind: bot.kind, status: r.status, ok: r.ok, error: r.error, challenge: isChallenge(r, browser.len) };
  });
  return { tested: true, browser, results };
}

/**
 * The www twin the homepage names as its canonical (www.example.com -> example.com
 * or the reverse), when that twin answers 200 on its own host and its canonical
 * names itself. Otherwise null: a canonical to another domain is a deliberate
 * choice, and an audit of that domain is a different audit.
 */
async function canonicalTwin(homepage, host) {
  if (!homepage.ok) return null;
  let target;
  try { target = new URL(canonical(homepage.root) || '', homepage.url); } catch { return null; }
  if (!/^https?:$/.test(target.protocol) || target.hostname === host || target.hostname !== toggleWww(host)) return null;
  const start = `${target.origin}/`;
  const f = await follow(start);
  const res = await get(f.final.url || start);
  if (!res.ok || looksLikeHtml(res) === false) return null;
  const page = makePage({ ...res, requestedUrl: start });
  let selfHost;
  try { selfHost = new URL(canonical(page.root) || '', page.url).hostname; } catch { return null; }
  if (new URL(page.url).hostname !== target.hostname || selfHost !== target.hostname) return null;
  page.redirectChain = f.chain;
  page.redirectLoop = f.loop;
  return { page };
}

export async function buildContext(target, opts = {}) {
  const maxPages = opts.maxPages ?? 6;
  const maxUrls = opts.maxUrls ?? 200;
  const u = normalizeTarget(target);
  let origin = u.origin;
  let host = u.hostname;
  let protocol = u.protocol;
  setUserAgent(null);

  // Homepage (with redirect chain captured).
  let homeFollow = await follow(u.href);
  let homeRes = await get(homeFollow.final.url || u.href);
  let uaFallback = null;
  if (!homeRes.ok && [401, 403, 406, 429, 503].includes(homeRes.status)) {
    // The site refuses the kit's own user agent. If it serves a browser, audit
    // as a browser so the rest of the report is about the site, not the block.
    const asBrowser = await get(homeFollow.final.url || u.href, { headers: { 'user-agent': BROWSER_UA } });
    if (asBrowser.ok) {
      uaFallback = { blockedStatus: homeRes.status };
      setUserAgent(BROWSER_UA);
      homeFollow = await follow(u.href);
      homeRes = await get(homeFollow.final.url || u.href);
    }
  }
  // No homepage, no audit. A report full of "missing" findings for a site that
  // did not answer would be wrong.
  if (!homeRes.ok) {
    throw new Error(homeRes.status === 0
      ? `Could not reach ${u.href} (${homeRes.error || 'network error'}). Check the address and that the site is online.`
      : `${u.href} answered HTTP ${homeRes.status}, also to a browser user agent, so there is no page to audit.`);
  }
  let homepage = makePage({ ...homeRes, requestedUrl: u.href });
  homepage.redirectChain = homeFollow.chain;
  homepage.redirectLoop = homeFollow.loop;

  // Audit the host the site really lives on. "example.com" that redirects to
  // "www.example.com" is audited as www, so canonical and sitemap hosts are
  // compared with the right name.
  if (homepage.ok) {
    try { const fu = new URL(homepage.url); origin = fu.origin; host = fu.hostname; protocol = fu.protocol; } catch { /* keep the input host */ }
  }

  // The same when both twins answer 200 and the site names the other one as its
  // main URL: "www.example.com" with a canonical to "example.com", which agrees
  // with itself. Audit example.com; the www copy is still reported by the
  // duplicate-versions and www checks.
  let canonicalSwitch = null;
  const twin = await canonicalTwin(homepage, host);
  if (twin) {
    canonicalSwitch = { from: homepage.url, to: twin.page.url };
    homepage = twin.page;
    const fu = new URL(homepage.url);
    origin = fu.origin; host = fu.hostname; protocol = fu.protocol;
  }

  // robots.txt. A catch-all route answers /robots.txt with the app's HTML and a
  // 200. That is not a robots file, so it counts as missing.
  const robotsRes = await get(`${origin}/robots.txt`);
  const robotsIsHtml = robotsRes.ok && looksLikeHtml(robotsRes);
  const robotsOk = robotsRes.ok && !robotsIsHtml;
  const robots = {
    ok: robotsOk,
    isHtml: robotsIsHtml,
    status: robotsRes.status,
    contentType: robotsRes.headers['content-type'] || '',
    body: robotsRes.body,
    ...parseRobots(robotsOk ? robotsRes.body : ''),
  };

  // sitemap (all child sitemaps)
  const sitemap = await loadSitemap(origin, robots);

  // Rendering with JavaScript (optional; needs a Chrome-family browser).
  const render = { requested: !!opts.render, available: false, pages: 0 };
  if (opts.render) render.available = !!(await findBrowser());
  const renderPage = async (page) => {
    if (!render.available || !page.ok || !looksLikeHtml({ headers: page.headers, body: page.html })) return;
    const html = await renderUrl(page.url);
    if (!html) return;
    page.rendered = { html, root: parseHtml(html) };
    render.pages++;
  };
  await renderPage(homepage);

  // Sample of internal pages: spread over the sitemap, else homepage links,
  // else the links that only exist after JavaScript ran.
  let sampleUrls = pickSample(sitemap.urls.filter((x) => { try { return new URL(x).hostname === host; } catch { return false; } }), homepage.url, maxPages - 1);
  let sampleSource = 'sitemap';
  if (!sampleUrls.length) { sampleUrls = sameOriginLinks(homepage.root, homepage.url, origin, maxPages - 1); sampleSource = 'homepage links'; }
  if (!sampleUrls.length && homepage.rendered) { sampleUrls = sameOriginLinks(homepage.rendered.root, homepage.url, origin, maxPages - 1); sampleSource = 'links found after JavaScript ran'; }

  const pages = [homepage];
  for (const su of sampleUrls) {
    const r = await get(su);
    const page = makePage({ ...r, requestedUrl: su });
    if (pages.some((p) => sameUrl(p.url, page.url))) continue; // a redirect landed on a page we already have
    pages.push(page);
    await renderPage(page);
  }

  // Every sitemap URL (up to the cap): status, noindex, canonical, host, robots.
  const sitemapCrawl = await crawlSitemapUrls(sitemap, { maxUrls, host, robots });

  // Firewall / host blocks by crawler name.
  const botAccess = opts.probeBots === false ? { tested: false, results: [] } : await probeBots(homepage.url);

  // Redirect probes
  const redirects = {};
  // http -> https
  if (protocol === 'https:') {
    const httpProbe = await follow(`http://${host}/`);
    const last = httpProbe.chain[0];
    redirects.httpToHttps = {
      tested: true,
      ok: !!last && last.status >= 300 && last.status < 400 && /^https:/i.test(last.location || ''),
      status: last?.status ?? httpProbe.final.status,
      to: last?.location,
      permanent: last ? [301, 308].includes(last.status) : false,
    };
  } else {
    redirects.httpToHttps = { tested: false };
  }
  // www <-> apex
  const altHost = toggleWww(host);
  const altProbe = await follow(`${protocol}//${altHost}/`);
  const altFirst = altProbe.chain[0];
  redirects.wwwVariant = {
    tested: true,
    from: altHost,
    canonicalHost: host,
    ok: !!altFirst && altFirst.status >= 300 && altFirst.status < 400,
    status: altFirst?.status ?? altProbe.final.status,
    to: altFirst?.location,
    permanent: altFirst ? [301, 308].includes(altFirst.status) : false,
    sameContent: altProbe.final.status === 200 && !altFirst, // serves 200 on both -> duplicate
  };
  // trailing slash (use a sample non-root page)
  const slashSample = pages.find((p) => { try { return new URL(p.url).pathname !== '/'; } catch { return false; } });
  if (slashSample) {
    const su = new URL(slashSample.url);
    const toggled = su.pathname.endsWith('/') ? su.pathname.replace(/\/+$/, '') : su.pathname + '/';
    const probe = await follow(`${su.origin}${toggled}${su.search}`);
    const first = probe.chain[0];
    redirects.trailingSlash = {
      tested: true,
      from: toggled,
      ok: !!first && first.status >= 300 && first.status < 400,
      status: first?.status ?? probe.final.status,
      bothResolve: !first && probe.final.status === 200,
    };
  } else {
    redirects.trailingSlash = { tested: false };
  }

  // 404 probe
  // Duplicate versions of the site, and the homepage's images.
  const variants = await probeVariants({ host, protocol, origin, homepage, slashSample });
  const imageProbe = await probeImages(homepage);

  // 404 probe: ask for a URL that cannot exist. A 200, or a redirect that ends
  // on a 200 page (a login page, the homepage), is a soft 404.
  const probe404 = await follow(`${origin}/__seo-launch-kit-404-probe-${Math.floor(homepage.timeMs)}xyz`);
  const status404 = {
    status: probe404.final.status,
    isSoft: probe404.final.status === 200,
    redirectedTo: probe404.chain.length ? probe404.chain[probe404.chain.length - 1].location : null,
    firstStatus: probe404.chain[0]?.status ?? probe404.final.status,
  };

  // Hashed-asset cache probe + compression
  let assetCache = { tested: false };
  const assetEl = homepage.root.querySelectorAll('link[href], script[src]')
    .map((e) => e.getAttribute('href') || e.getAttribute('src'))
    .find((s) => s && HASHED_ASSET.test(s));
  if (assetEl) {
    const assetUrl = abs(assetEl, homepage.url);
    const a = await get(assetUrl);
    if (a.ok && !looksLikeHtml(a)) {
      assetCache = {
        tested: true, url: assetUrl, status: a.status,
        cacheControl: a.headers['cache-control'] || '',
        immutable: /immutable/.test(a.headers['cache-control'] || '') || /max-age=(\d{6,})/.test(a.headers['cache-control'] || ''),
      };
    }
  }

  // The checks send a few more requests, so the user agent stays set here.
  // runAudit resets it when the audit ends.
  const userAgent = getUserAgent();

  return {
    input: target,
    origin,
    host,
    protocol,
    homepage,
    pages,
    sampleSource,
    robots,
    sitemap,
    sitemapCrawl,
    botAccess,
    render,
    framework: detectFramework(homepage),
    userAgent,
    uaFallback,
    canonicalSwitch,
    redirects,
    variants,
    imageProbe,
    status404,
    assetCache,
    options: opts,
    psi: null, // filled by runner if a key is provided
  };
}
