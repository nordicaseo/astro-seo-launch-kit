// Run with: npm test   (node --test audit/test)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startSite } from './fixture-server.mjs';
import { runAudit } from '../lib/index.mjs';
import { findBrowser } from '../lib/render.mjs';
import { parseRobots, canFetch } from '../lib/robots.mjs';
import { detectFramework } from '../lib/framework.mjs';
import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, BUNDLE, sourceHash, renderSkills } from '../../scripts/build-plugin.mjs';

const byId = (report) => Object.fromEntries(report.sections.flatMap((s) => s.results).map((r) => [r.id, r]));

async function audit(mode, opts = {}) {
  const site = await startSite(mode);
  try {
    const report = await runAudit(site.url, { render: false, ...opts });
    return { report, r: byId(report), site };
  } finally {
    await site.close();
  }
}

// ------------------------------------------------------------------ robots.txt
test('robots: a crawler obeys the group that names it, not `*`', () => {
  const robots = parseRobots('User-agent: Googlebot\nDisallow: /\n\nUser-agent: *\nAllow: /\n');
  assert.equal(canFetch(robots, 'Googlebot', '/').allowed, false);
  assert.equal(canFetch(robots, 'Bingbot', '/').allowed, true);
  assert.equal(canFetch(robots, 'GPTBot', '/').group, '*');
});

test('robots: several User-agent lines share one group', () => {
  const robots = parseRobots('User-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /\n');
  assert.equal(canFetch(robots, 'GPTBot', '/').allowed, false);
  assert.equal(canFetch(robots, 'ClaudeBot', '/pricing').allowed, false);
  assert.equal(canFetch(robots, 'Googlebot', '/').allowed, true);
});

test('robots: the longest rule wins, Allow wins a tie, * and $ work', () => {
  const robots = parseRobots('User-agent: *\nDisallow: /app\nAllow: /app/public\nDisallow: /*.pdf$\nDisallow:\n');
  assert.equal(canFetch(robots, '*', '/app/settings').allowed, false);
  assert.equal(canFetch(robots, '*', '/app/public/page').allowed, true);
  assert.equal(canFetch(robots, '*', '/files/a.pdf').allowed, false);
  assert.equal(canFetch(robots, '*', '/files/a.pdf?x=1').allowed, true);
  assert.equal(canFetch(robots, '*', '/').allowed, true);
});

test('a site that does not answer stops the audit with a clear error', async () => {
  await assert.rejects(() => runAudit('http://127.0.0.1:1', { render: false }), /Could not reach/);
});

test('stack detection: Astro, Next.js and a client-rendered app', () => {
  const page = (html, headers = {}) => ({ html, headers });
  assert.equal(detectFramework(page('<link rel="stylesheet" href="/_astro/index.DxY3k9.css">')).id, 'astro');
  assert.equal(detectFramework(page('<script src="/_next/static/chunks/main-abc.js"></script>')).id, 'next');
  assert.equal(detectFramework(page('<body><div id="root"></div><script type="module" src="/assets/index-a1b2c3d4.js"></script>')).id, 'spa');
  assert.equal(detectFramework(page('<p>plain page</p>')).id, 'unknown');
});

// ------------------------------------------------------------------ a correct site
test('clean site: no false alarms on the crawl checks', async () => {
  const { report, r } = await audit('clean');
  assert.equal(r['crawlability-no-disallow-all-production'].status, 'pass');
  assert.equal(r['crawlability-no-accidental-noindex'].status, 'pass');
  assert.equal(r['crawlability-sitemap-present-and-served'].status, 'pass');
  assert.equal(r['crawlability-sitemap-only-indexable-canonical-urls'].status, 'pass');
  assert.equal(r['crawlability-content-in-initial-html'].status, 'pass');
  assert.equal(r['crawlability-ai-crawler-policy-intentional'].status, 'pass');
  assert.equal(r['crawlability-bots-not-blocked-by-firewall'].status, 'pass');
  assert.equal(r['crawlability-llms-txt-optional'].status, 'pass');
  // The homepage is in the sitemap. It must not be fetched twice and reported as a duplicate title.
  assert.equal(r['metadata-title-present-and-unique'].status, 'pass');
  assert.equal(new Set(report.pagesAudited).size, report.pagesAudited.length);
  assert.equal(report.meta.sitemapUrlsChecked, 8);
});

// ------------------------------------------------------------------ JavaScript-only app
test('app shell: an empty JavaScript app fails the content check without a browser', async () => {
  const { report, r } = await audit('spa');
  assert.equal(r['crawlability-content-in-initial-html'].status, 'fail');
  assert.equal(r['crawlability-content-in-initial-html'].severity, 'critical');
  assert.equal(report.meta.framework.id, 'spa');
  assert.ok(report.topIssues.some((i) => i.id === 'crawlability-content-in-initial-html'));
});

test('app shell: files that are really the app page do not pass', async () => {
  const { r } = await audit('spa');
  assert.equal(r['foundations-robots-txt-200-text-plain'].status, 'fail'); // /robots.txt is HTML
  assert.notEqual(r['crawlability-no-disallow-all-production'].status, 'pass');
  assert.notEqual(r['crawlability-llms-txt-optional'].status, 'pass'); // /llms.txt is HTML
  assert.equal(r['crawlability-sitemap-present-and-served'].status, 'fail');
  assert.equal(r['crawlability-404-real-status'].status, 'fail');
});

test('app shell: Astro-only rules are skipped and fixes are not Astro text', async () => {
  const { r } = await audit('spa');
  assert.equal(r['platform-adapter-correct-selection'].status, 'skip');
  assert.doesNotMatch(r['foundations-site-config-production-url'].title, /astro/i);
  assert.doesNotMatch(r['crawlability-content-in-initial-html'].fix, /\.astro|client:load/);
});

test('app shell: with a browser, the HTML is compared with the rendered page', async (t) => {
  if (!(await findBrowser())) return t.skip('no Chrome, Chromium, Edge or Brave on this machine');
  const { report, r } = await audit('spa', { render: true, maxPages: 2 });
  const c = r['crawlability-content-in-initial-html'];
  assert.equal(c.status, 'fail');
  assert.match(c.detail, /only after JavaScript runs/);
  assert.match(c.evidence, /after JavaScript/);
  assert.ok(report.meta.render.pages >= 1);
});

test('clean site: with a browser, server-rendered pages pass the comparison', async (t) => {
  if (!(await findBrowser())) return t.skip('no Chrome, Chromium, Edge or Brave on this machine');
  const { r } = await audit('clean', { render: true, maxPages: 2 });
  assert.equal(r['crawlability-content-in-initial-html'].status, 'pass');
  assert.match(r['crawlability-content-in-initial-html'].detail, /compared/);
});

// ------------------------------------------------------------------ crawlers blocked by name
test('robots.txt that blocks Googlebot by name fails, even when `*` allows all', async () => {
  const { r } = await audit('botblock');
  const c = r['crawlability-no-disallow-all-production'];
  assert.equal(c.status, 'fail');
  assert.match(c.detail, /Googlebot/);
});

test('robots.txt that blocks AI search crawlers is reported', async () => {
  const { r } = await audit('botblock');
  const c = r['crawlability-ai-crawler-policy-intentional'];
  assert.equal(c.status, 'warn');
  assert.match(c.detail, /OAI-SearchBot/);
  assert.match(c.detail, /PerplexityBot/);
});

test('robots.txt that blocks only training crawlers is a valid choice', async () => {
  const { r } = await audit('trainingonly');
  const c = r['crawlability-ai-crawler-policy-intentional'];
  assert.equal(c.status, 'pass');
  assert.match(c.detail, /GPTBot/);
});

test('a firewall that refuses AI crawler user agents is reported', async () => {
  const { r, site } = await audit('firewall');
  const c = r['crawlability-bots-not-blocked-by-firewall'];
  assert.equal(c.status, 'warn');
  assert.match(c.detail, /GPTBot/);
  assert.match(c.evidence, /Googlebot.*HTTP 200/);
  assert.ok(site.hits.some((h) => /GPTBot/.test(h.ua)));
});

// ------------------------------------------------------------------ indexing over the whole sitemap
test('noindex pages deep in the sitemap are found', async () => {
  const { r } = await audit('botblock');
  const c = r['crawlability-no-accidental-noindex'];
  assert.equal(c.status, 'fail');
  assert.match(c.evidence, /\/blog\/second/);
  assert.match(c.evidence, /\/docs\/setup/);
  assert.equal(r['crawlability-sitemap-only-indexable-canonical-urls'].status, 'fail');
});

test('a sitemap that lists another host fails', async () => {
  const { r, site } = await audit('wronghost');
  const c = r['crawlability-sitemap-present-and-served'];
  assert.equal(c.status, 'fail');
  assert.match(c.evidence, /my-app-preview\.example\.invalid/);
  // The audit must not send requests to the other host.
  assert.ok(site.hits.every((h) => !h.path.includes('example.invalid')));
});

// ------------------------------------------------------------------ sitemap files listed as pages
const NESTED = 'crawlability-sitemap-files-listed-in-sitemapindex';

test('a /sitemap.xml that lists sitemap files as pages is a warning when robots.txt names the files', async () => {
  const { report, r } = await audit('nestedsitemap');
  assert.equal(r[NESTED].status, 'warn');
  assert.match(r[NESTED].detail, /sitemap\.xml is a <urlset>/);
  assert.match(r[NESTED].detail, /robots\.txt names/);
  assert.match(r[NESTED].evidence, /pages-sitemap\.xml/);
  assert.match(r[NESTED].evidence, /news-sitemap\.xml/);
  // Both Sitemap lines of robots.txt are read, and no sitemap file counts as a page.
  assert.equal(report.meta.sitemapUrls, 8);
  assert.equal(r['crawlability-sitemap-present-and-served'].status, 'pass');
  assert.equal(r['crawlability-sitemap-only-indexable-canonical-urls'].status, 'pass');
});

test('a /sitemap.xml that lists sitemap files as pages fails when nothing else names the files', async () => {
  const { report, r } = await audit('nestedsitemaponly');
  assert.equal(r[NESTED].status, 'fail');
  assert.match(r[NESTED].detail, /robots\.txt does not name/);
  assert.ok(report.topIssues.some((i) => i.id === NESTED));
  // The reader follows the listed files to the real pages.
  assert.equal(report.meta.sitemapUrls, 8);
  assert.equal(report.meta.sitemapUrlsChecked, 8);
  assert.equal(r['crawlability-sitemap-only-indexable-canonical-urls'].status, 'pass');
});

test('a correct sitemap index and a plain sitemap do not trigger the sitemap-files rule', async () => {
  const index = await audit('sitemapindex');
  assert.equal(index.r[NESTED].status, 'pass');
  assert.equal(index.report.meta.sitemapUrls, 8);
  const plain = await audit('clean');
  assert.equal(plain.r[NESTED].status, 'pass');
});

// ------------------------------------------------------------------ duplicate versions of the site
test('clean site: the other addresses do not serve a copy', async () => {
  const { r } = await audit('clean');
  assert.notEqual(r['urls-no-duplicate-url-versions'].status, 'fail');
  assert.match(r['urls-no-duplicate-url-versions'].evidence, /index\.html/);
  assert.equal(r['urls-parameters-handled'].status, 'pass');
});

test('a site that serves every address with no canonical has duplicate versions', async () => {
  const { r } = await audit('spa');
  const c = r['urls-no-duplicate-url-versions'];
  assert.equal(c.status, 'fail');
  assert.match(c.evidence, /FAIL\s+\/index\.html/);
  assert.equal(r['urls-parameters-handled'].status, 'fail');
});

test('a temporary redirect (307) from another address is a warning', async () => {
  const { r } = await audit('tempredirect');
  const c = r['urls-no-duplicate-url-versions'];
  assert.equal(c.status, 'warn');
  assert.match(c.evidence, /warn\s+\/index\.html.*307.*temporary/);
});

// ------------------------------------------------------------------ images (lessons from PageSpeed Insights)
test('images sized by a wrapper with aspect-ratio are not reported as unsized', async () => {
  const { r } = await audit('images');
  assert.equal(r['performance-img-explicit-dimensions'].status, 'pass');
});

test('a preloaded hero image passes, also when the first <img> is a lazy thumbnail', async () => {
  const { r } = await audit('images');
  assert.equal(r['performance-lcp-image-priority'].status, 'pass');
});

test('short image cache lifetime and oversized image files are reported', async () => {
  const { r } = await audit('images');
  assert.equal(r['performance-static-assets-cache-lifetime'].status, 'warn');
  assert.match(r['performance-static-assets-cache-lifetime'].evidence, /max-age=86400/);
  assert.equal(r['images-file-size-reasonable'].status, 'warn');
  assert.match(r['images-file-size-reasonable'].evidence, /hero\.webp/);
});

test('an llms.txt with no Markdown H1 is a warning', async () => {
  const { r } = await audit('images');
  assert.equal(r['crawlability-llms-txt-optional'].status, 'warn');
});

// ------------------------------------------------------------------ false alarms found on real sites
// These call the check functions on hand-made pages, so each case is exact.
async function runCheck(id, pages) {
  const { CHECKS } = await import('../lib/checks.mjs');
  const { parseHtml } = await import('../lib/dom.mjs');
  const parsed = pages.map(({ url, html }) => ({ url, html, root: parseHtml(html), ok: true, status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } }));
  return CHECKS[id]({ homepage: parsed[0], pages: parsed });
}
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

test('hidden text: small text, SVG gradient stops and the GTM noscript iframe are not hidden text', async () => {
  const html = `<html><body>
    ${'<span style="font-size:0.68rem;font-weight:700">Visitor review</span>'.repeat(6)}
    <svg><defs><linearGradient id="g">${'<stop style="stop-color:#000;stop-opacity:0"></stop>'.repeat(5)}</linearGradient></defs></svg>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-X" style="display:none;visibility:hidden"></iframe></noscript>
    <div style="display:none"></div><p style="font-size:0.9rem">Body text</p></body></html>`;
  const r = await runCheck('antipatterns-no-hidden-text-keyword-stuffing', [{ url: 'https://x.test/', html }]);
  assert.equal(r.status, 'pass', r.detail);
});

test('hidden text: text hidden by display:none, font-size:0 or a big text-indent is reported and named', async () => {
  const html = `<html><body><p>Hello</p>
    <div style="display:none">cheap reddit upvotes buy upvotes</div>
    <div style="font-size:0;">best upvotes service</div>
    <span style="color:#fff; text-indent:-9999px">upvotes upvotes</span>
    <div style="visibility: hidden"><span style="display:none">nested counts once</span>aged accounts</div></body></html>`;
  const r = await runCheck('antipatterns-no-hidden-text-keyword-stuffing', [{ url: 'https://x.test/', html }]);
  assert.equal(r.status, 'warn');
  assert.match(r.detail, /^4 elements/);
  assert.match(r.evidence, /cheap reddit upvotes/);
});

test('article schema: a blog index, a paged list and a tag page are not articles', async () => {
  const index = `<html><head>${ld({ '@context': 'https://schema.org', '@type': 'Blog', blogPost: [{ '@type': 'BlogPosting', headline: 'A' }] })}</head><body><h1>Blog</h1></body></html>`;
  const plain = '<html><body><h1>List</h1></body></html>';
  const r = await runCheck('structured-data-article-blog-posts', [
    { url: 'https://x.test/', html: plain },
    { url: 'https://x.test/blog/', html: index },
    { url: 'https://x.test/blog/page/2/', html: plain },
    { url: 'https://x.test/blog/tag/hiking/', html: plain },
  ]);
  assert.equal(r.status, 'manual', r.detail);
});

test('article schema: a post with no or incomplete Article schema is still reported', async () => {
  const full = ld({ '@context': 'https://schema.org', '@type': 'Article', headline: 'H', image: ['https://x.test/a.jpg'], datePublished: '2026-10-15', author: { '@type': 'Person', name: 'A' } });
  const noAuthor = ld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: 'H', image: 'https://x.test/a.jpg', datePublished: '2026-10-15' });
  const r = await runCheck('structured-data-article-blog-posts', [
    { url: 'https://x.test/', html: '<html><body></body></html>' },
    { url: 'https://x.test/blog/', html: `<html><head>${ld({ '@type': 'CollectionPage' })}</head><body></body></html>` },
    { url: 'https://x.test/blog/good-post/', html: `<html><head>${full}</head><body></body></html>` },
    { url: 'https://x.test/blog/no-author/', html: `<html><head>${noAuthor}</head><body></body></html>` },
    { url: 'https://x.test/news/no-schema', html: '<html><body><h1>Post</h1></body></html>' },
  ]);
  assert.equal(r.status, 'warn');
  assert.match(r.detail, /^2\/3 article page/);
  assert.match(r.evidence, /no-author\/ \(missing author\)/);
  assert.match(r.evidence, /no-schema \(no Article schema\)/);
  assert.doesNotMatch(r.evidence, /x\.test\/blog\/ /);
});

test('LCP preload: a page with no image is not told to preload one', async () => {
  const text = await runCheck('performance-lcp-preload-link', [{ url: 'https://x.test/', html: '<html><head><link rel="stylesheet" href="/s.css"></head><body><main><h1>Best tools, compared</h1><p>Text.</p></main></body></html>' }]);
  assert.equal(text.status, 'manual', text.detail);
  const img = await runCheck('performance-lcp-preload-link', [{ url: 'https://x.test/', html: '<html><body><img src="/hero.webp" alt="" width="1200" height="600"></body></html>' }]);
  assert.equal(img.status, 'warn');
  const bg = await runCheck('performance-lcp-preload-link', [{ url: 'https://x.test/', html: '<html><body><div style="background:url(/hero.jpg)"></div></body></html>' }]);
  assert.equal(bg.status, 'warn');
});

test('contact: a mailto link in the footer counts as a contact method', async () => {
  const r = await runCheck('trust-about-contact-pages-present', [{ url: 'https://x.test/', html: '<html><body><a href="/about/">About</a><footer><a href="mailto:hello@x.test">hello@x.test</a></footer></body></html>' }]);
  assert.equal(r.status, 'pass', r.detail);
  const none = await runCheck('trust-about-contact-pages-present', [{ url: 'https://x.test/', html: '<html><body><a href="/about/">About</a><a href="/privacy/">Privacy</a></body></html>' }]);
  assert.equal(none.status, 'warn');
  assert.match(none.detail, /Contact/);
});

test('LCP preload: preloading many images is reported', async () => {
  const many = Array.from({ length: 8 }, (_, i) => `<link rel="preload" as="image" href="/icon-${i}.svg">`).join('');
  const r = await runCheck('performance-lcp-preload-link', [{ url: 'https://x.test/', html: `<html><head>${many}</head><body><img src="/icon-0.svg" alt=""></body></html>` }]);
  assert.equal(r.status, 'warn');
  assert.match(r.detail, /^8 images are preloaded/);
});

test('preconnect: canonical and author links are not third-party connections', async () => {
  const r = await runCheck('performance-preconnect-third-party-origins', [{ url: 'https://www.x.test/', html: '<html><head><link rel="canonical" href="https://x.test/"><link rel="author" href="https://x.test/"><link rel="preload" as="image" href="https://cdn.other.test/a.svg"></head><body></body></html>' }]);
  assert.equal(r.status, 'warn');
  assert.match(r.detail, /cdn\.other\.test/);
  assert.doesNotMatch(r.detail, /https:\/\/x\.test/);
});

test('site entity: a personal site with Person schema is not told to add an Organization', async () => {
  const person = ld({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', url: 'https://x.test/' }, { '@type': 'Person', name: 'A', sameAs: ['https://x.com/a'] }] });
  const r = await runCheck('structured-data-organization-homepage', [{ url: 'https://x.test/', html: `<html><head>${person}</head><body></body></html>` }]);
  assert.equal(r.status, 'pass', r.detail);
  const none = await runCheck('structured-data-organization-homepage', [{ url: 'https://x.test/', html: '<html><body></body></html>' }]);
  assert.equal(none.status, 'warn');
});

test('CSP: the warning names Astro only on an Astro site', async () => {
  const { CHECKS } = await import('../lib/checks.mjs');
  const ctx = (id) => ({ framework: { id }, homepage: { headers: {} } });
  assert.doesNotMatch(CHECKS['platform-content-security-policy'](ctx('next')).detail, /Astro/);
  assert.match(CHECKS['platform-content-security-policy'](ctx('astro')).detail, /Astro 5/);
});

// ------------------------------------------------------------------ the share card
test('share card: shows the site, the score and the eight crawl checks', async () => {
  const { renderCard } = await import('../lib/card.mjs');
  const clean = await audit('clean');
  const html = renderCard(clean.report);
  assert.match(html, /127\.0\.0\.1/);
  assert.match(html, new RegExp(`>${clean.report.score}<`));
  assert.equal((html.match(/class="row /g) || []).length, 8);
  assert.match(html, /Content is in the HTML/);

  const spa = await audit('spa');
  const bad = renderCard(spa.report);
  assert.match(bad, /Content only appears after JavaScript runs/);
  assert.match(bad, /No XML sitemap found/);
  assert.match(bad, /crawl and indexing checks fail/);
});

// ------------------------------------------------------------------ the Claude Code plugin
test('plugin: the bundled auditor is built from the current source (run `npm run build`)', async () => {
  const bundle = await readFile(BUNDLE, 'utf8');
  assert.match(bundle, new RegExp(`source-hash: ${await sourceHash()}`), 'plugin/scripts/seo-launch-audit.mjs is stale');
});

test('plugin: the skill files match the template (run `npm run build`)', async () => {
  for (const [rel, text] of Object.entries(await renderSkills())) {
    assert.equal(await readFile(join(ROOT, rel), 'utf8'), text, `${rel} is stale`);
  }
});

test('plugin: the bundle runs with no node_modules next to it', async () => {
  const site = await startSite('clean');
  try {
    const out = await new Promise((resolve, reject) => {
      // cwd is the bundle's own folder, which has no node_modules above it that hold the parser.
      execFile(process.execPath, [BUNDLE, site.url, '--quiet', '--no-render', '--fail-on=none'], { cwd: join(ROOT, 'plugin', 'scripts'), timeout: 60000 },
        (err, stdout, stderr) => (err ? reject(new Error(String(stderr || err))) : resolve(stdout)));
    });
    assert.match(out, /\d+\/100/);
    assert.match(out, /214 checks/);
  } finally {
    await site.close();
  }
});
