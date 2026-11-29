// A share card: one 1200 x 675 picture of an audit, made to be posted.
//
// It answers one question, "can Google and AI assistants read this site?", with
// the eight checks that decide it, the score and the totals. renderCard() returns
// a self-contained HTML page; the CLI also turns it into a PNG when a
// Chrome-family browser is on the machine.

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// [rule id, text when it passes, text when it fails, text when it warns]
const ROWS = [
  ['crawlability-content-in-initial-html', 'Content is in the HTML, not JavaScript-only', 'Content only appears after JavaScript runs', 'Part of the content needs JavaScript'],
  ['crawlability-no-disallow-all-production', 'robots.txt lets Google and Bing in', 'robots.txt blocks search engines', 'robots.txt is missing or blocks some pages'],
  ['crawlability-bots-not-blocked-by-firewall', 'No firewall block for search or AI crawlers', 'A firewall refuses crawlers', 'A firewall refuses some crawlers'],
  ['crawlability-ai-crawler-policy-intentional', 'ChatGPT, Claude and Perplexity are allowed', 'robots.txt blocks AI search crawlers', 'robots.txt blocks AI search crawlers'],
  ['crawlability-no-accidental-noindex', 'No page is set to noindex', 'Pages are set to noindex', 'Pages are set to noindex'],
  ['crawlability-sitemap-only-indexable-canonical-urls', 'Every sitemap URL can be indexed', 'The sitemap lists URLs that cannot be indexed', 'The sitemap has URLs to check'],
  ['crawlability-404-real-status', 'Missing pages return a real 404', 'Missing pages return 200 (soft 404)', 'Missing pages return an odd status'],
  ['urls-no-duplicate-url-versions', 'One address per page (www, http, slash)', 'Other addresses serve a copy of the site', 'Other addresses are joined in a weak way'],
];

function rowsFor(report) {
  const byId = Object.fromEntries(report.sections.flatMap((s) => s.results).map((r) => [r.id, r]));
  const m = report.meta || {};
  const note = {
    'crawlability-content-in-initial-html': m.render?.pages ? `${m.render.pages} pages rendered` : 'raw HTML',
    'crawlability-bots-not-blocked-by-firewall': '8 crawlers tested',
    'crawlability-no-accidental-noindex': `${m.sitemapUrlsChecked || report.pagesAudited.length} pages`,
    'crawlability-sitemap-only-indexable-canonical-urls': m.sitemapUrls ? `${m.sitemapUrlsChecked} of ${m.sitemapUrls} URLs` : '',
  };
  return ROWS.map(([id, ok, bad, weak]) => {
    let r = byId[id];
    // No sitemap: the "every sitemap URL" check is skipped; show the missing sitemap instead.
    if (id === 'crawlability-sitemap-only-indexable-canonical-urls' && r?.status === 'skip') {
      return { status: 'fail', text: 'No XML sitemap found', note: '' };
    }
    const status = r?.status || 'manual';
    let text = status === 'pass' ? ok : status === 'fail' ? bad : status === 'warn' ? weak : `${ok}: not tested`;
    let side = status === 'manual' || status === 'skip' ? '' : note[id] || '';
    // Name the addresses, so the row says what to fix: "http:// + www".
    if (id === 'urls-no-duplicate-url-versions' && (status === 'warn' || status === 'fail')) {
      const mark = status === 'fail' ? 'FAIL' : 'warn';
      const which = String(r.evidence || '').split('\n').filter((l) => l.startsWith(mark)).map((l) => l.slice(4).trim().split(/\s{2,}|\s+https?:/)[0].trim());
      if (which.length && status === 'warn') text = `${which.length} other address${which.length > 1 ? 'es' : ''} could redirect better`;
      side = which.slice(0, 2).join(', ');
    }
    return { status, text, note: side };
  });
}

export function renderCard(report) {
  const rows = rowsFor(report);
  const t = report.totals;
  const host = (() => { try { return new URL(report.target).hostname.replace(/^www\./, ''); } catch { return report.target; } })();
  const blockers = rows.filter((r) => r.status === 'fail').length;
  const weak = rows.filter((r) => r.status === 'warn').length;
  const verdict = blockers
    ? `${blockers} of 8 crawl and indexing checks fail.`
    : weak ? `No blocker found. ${weak} thing${weak > 1 ? 's' : ''} to tighten.` : 'Yes. No crawl or indexing blocker found.';
  const tone = blockers ? 'fail' : weak ? 'warn' : 'pass';
  const scored = (t.pass || 0) + (t.warn || 0) + (t.fail || 0) || 1;
  const pct = (n) => `${((n || 0) / scored) * 100}%`;
  const date = new Date(report.generatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const icon = { pass: '✓', fail: '✕', warn: '!', manual: '–', skip: '–' };
  const size = host.length > 22 ? 34 : host.length > 15 ? 44 : 56;

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1200"><meta name="robots" content="noindex">
<title>SEO audit card · ${esc(host)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#0E1116;--panel:#151A22;--line:#232A35;--text:#EEF1F5;--muted:#8B93A1;--brand:#FF6A1F;--pass:#3DDC84;--warn:#F5B83D;--fail:#FF5A52;--skip:#5B6472}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:675px;background:var(--bg);color:var(--text);font-family:Geist,Inter,-apple-system,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
.mono{font-family:"Geist Mono","SF Mono",ui-monospace,Menlo,monospace}
.card{position:relative;width:1200px;height:675px;display:grid;grid-template-columns:392px 1fr;grid-template-rows:1fr 64px}
.left{padding:44px 40px 0 48px;border-right:1px solid var(--line);display:flex;flex-direction:column}
.kicker{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500}
.host{font-size:${size}px;font-weight:800;letter-spacing:-.03em;line-height:1.02;margin-top:12px;overflow-wrap:anywhere}
.stack{margin-top:14px;font-size:16px;color:var(--muted)}
.score{margin-top:auto;display:flex;align-items:baseline;gap:10px}
.score b{font-size:168px;font-weight:800;letter-spacing:-.06em;line-height:.86;color:var(--${tone === 'fail' ? 'fail' : report.score >= 90 ? 'pass' : report.score >= 70 ? 'warn' : 'fail'})}
.score span{font-size:30px;color:var(--muted);font-weight:500}
.track{display:flex;height:10px;border-radius:99px;overflow:hidden;background:var(--line);margin-top:26px;gap:3px}
.track i{display:block;height:100%}.track .p{background:var(--pass)}.track .w{background:var(--warn)}.track .f{background:var(--fail)}
.totals{display:flex;gap:22px;margin:16px 0 34px;font-size:15px;color:var(--muted)}
.totals b{color:var(--text);font-weight:600}
.right{padding:44px 48px 0 44px;display:flex;flex-direction:column}
h1{font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.15}
.verdict{margin-top:8px;font-size:19px;font-weight:500;color:var(--${tone})}
.rows{margin-top:22px;display:flex;flex-direction:column}
.row{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:12px;padding:11.5px 0;border-top:1px solid var(--line);font-size:19px}
.dot{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:800;color:#0B0E12}
.dot.pass{background:var(--pass)}.dot.warn{background:var(--warn)}.dot.fail{background:var(--fail);color:#fff}.dot.manual,.dot.skip{background:var(--skip);color:#fff}
.row .n{font-size:14px;color:var(--muted)}
.row.fail .t{color:var(--fail);font-weight:600}.row.warn .t{color:var(--warn)}.row.manual .t,.row.skip .t{color:var(--muted)}
.foot{grid-column:1 / -1;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 48px;font-size:15px;color:var(--muted)}
.foot b{color:var(--text);font-weight:600}.foot .mk{color:var(--brand);font-weight:700}
.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--brand);margin-right:10px;box-shadow:0 0 0 4px rgba(255,106,31,.18)}
</style></head><body><div class="card">
  <div class="left">
    <div class="kicker">Technical SEO audit</div>
    <div class="host">${esc(host)}</div>
    <div class="stack">${esc([report.meta?.framework?.id && report.meta.framework.id !== 'unknown' && report.meta.framework.id !== 'spa' ? report.meta.framework.name : '', report.meta?.sitemapUrls ? `${report.meta.sitemapUrls} URLs in the sitemap` : ''].filter(Boolean).join(' · '))}</div>
    <div class="score"><b class="mono">${report.score}</b><span class="mono">/100</span></div>
    <div class="track"><i class="p" style="width:${pct(t.pass)}"></i><i class="w" style="width:${pct(t.warn)}"></i><i class="f" style="width:${pct(t.fail)}"></i></div>
    <div class="totals mono"><span><b>${t.pass || 0}</b> pass</span><span><b>${t.warn || 0}</b> warn</span><span><b>${t.fail || 0}</b> fail</span></div>
  </div>
  <div class="right">
    <h1>Can Google and AI assistants read this site?</h1>
    <div class="verdict">${esc(verdict)}</div>
    <div class="rows">${rows.map((r) => `
      <div class="row ${r.status}"><div class="dot ${r.status}">${icon[r.status] || '–'}</div><div class="t">${esc(r.text)}</div><div class="n mono">${esc(r.note)}</div></div>`).join('')}
    </div>
  </div>
  <div class="foot"><div><span class="live"></span><b>SEO Launch Kit</b> &nbsp;·&nbsp; free and open source &nbsp;·&nbsp; by <span class="mk">Maark</span></div><div class="mono">${scored} automated checks · ${esc(m(report))} · ${esc(date)}</div></div>
</div></body></html>`;
}

function m(report) {
  const meta = report.meta || {};
  return meta.sitemapUrls ? `${meta.sitemapUrlsChecked} of ${meta.sitemapUrls} URLs crawled` : `${report.pagesAudited.length} pages crawled`;
}
