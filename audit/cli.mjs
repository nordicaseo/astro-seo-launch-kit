#!/usr/bin/env node
// SEO Launch Kit — CLI auditor.
// Usage: seo-launch-audit <url> [--json[=file]] [--html[=file]] [--out=dir]
//                        [--max=N] [--max-urls=N] [--no-render] [--no-bot-test]
//                        [--psi-key=KEY] [--fail-on=critical|high|warn|none]
//                        [--only=section] [--quiet]
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import pc from 'picocolors';
import { runAudit, loadRules } from './lib/runner.mjs';
import { renderHtml } from './lib/report-html.mjs';
import { renderCard } from './lib/card.mjs';
import { screenshotFile } from './lib/render.mjs';
import { startServer } from './lib/serve.mjs';
import { appendEvent, resetSession, sessionPath } from './lib/session.mjs';

// Flags that take a value. These accept both --key=value and --key value.
// Everything else (json, html, quiet, session, reset…) is boolean, but still
// accepts --key=value. This keeps `--json` boolean while `--type fixed` works.
const VALUE_FLAGS = new Set([
  'type', 'title', 'detail', 'rule', 'severity', 'message', 'diff', 'target', 'score',
  'files', 'out', 'max', 'max-urls', 'psi-key', 'fail-on', 'only', 'port',
]);

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq >= 0) {
        args[a.slice(2, eq)] = a.slice(eq + 1);
      } else {
        const key = a.slice(2);
        const next = argv[i + 1];
        if (VALUE_FLAGS.has(key) && next !== undefined && !next.startsWith('--')) {
          args[key] = next;
          i++;
        } else {
          args[key] = true;
        }
      }
    } else args._.push(a);
  }
  return args;
}

const STATUS = {
  pass: { c: pc.green, s: '✓' },
  fail: { c: pc.red, s: '✗' },
  warn: { c: pc.yellow, s: '!' },
  manual: { c: pc.cyan, s: '◐' },
  skip: { c: pc.gray, s: '–' },
};
const sevColor = (s) => ({ critical: pc.red, high: (x) => pc.yellow(pc.bold(x)), medium: pc.yellow, low: pc.gray }[s] || pc.white);

function slug(host) { return host.replace(/[^a-z0-9.-]/gi, '_'); }

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const cmd = args._[0];

  if (cmd === 'serve') return cmdServe(args);
  if (cmd === 'rule') return cmdRule(args);
  if (cmd === 'report') return cmdReport(args);

  if (args.help || args.h || !args._.length) {
    console.log(`
${pc.bold('SEO Launch Kit')} — automated pre-flight SEO audit

  ${pc.cyan('seo-launch-audit')} <url> [options]      audit a live site
  ${pc.cyan('seo-launch-audit')} serve [--port=N]     start the live fix dashboard
  ${pc.cyan('seo-launch-audit')} report --type ...    log a session event (for the dashboard)
  ${pc.cyan('seo-launch-audit')} rule <id>            print one rule in full (what, why, fix, how to check)

Audit options:
  --json[=file]      Write a JSON report (default: reports/<host>-seo.json)
  --html[=file]      Write a self-contained HTML report
  --card[=file]      Write a share card (1200x675): an HTML file and, when a
                       Chrome-family browser is installed, a PNG next to it
  --out=dir          Output directory for reports (default: ./reports)
  --max=N            Pages to audit in depth (default: 6)
  --max-urls=N       Sitemap URLs to check for status, noindex and canonical
                       (default: 200; 0 turns the sitemap crawl off)
  --no-render        Do not open pages in a browser. By default the audit uses
                       Chrome, Chromium, Edge or Brave (if one is installed) to
                       compare each page's HTML with the page after JavaScript.
                       Set CHROME_PATH to choose the browser.
  --no-bot-test      Do not request the homepage as Googlebot, GPTBot, ClaudeBot…
  --psi-key=KEY      Google PageSpeed Insights key (or set PAGESPEED_API_KEY) for CWV
  --fail-on=LEVEL    Exit non-zero if a check at/above LEVEL fails:
                       critical (default) | high | warn | none
  --session          Record the audit into the live-dashboard session log
  --only=section     Print only one section (e.g. crawlability)
  --quiet            Print the summary line only

report options:
  --type=T           start | finding | fixing | fixed | note | done
  --title="..."      headline shown in the feed
  --detail="..."     supporting text
  --rule=ID          the rule id this relates to
  --severity=S       critical | high | medium | low
  --files="a,b"      files touched by a fix
  --diff="..."       a snippet/diff to show under a fix
  --reset            clear the session before logging (use once at the start)

Examples:
  seo-launch-audit https://example.com --html --json
  seo-launch-audit serve            # open http://localhost:4330 to watch a fix session
  seo-launch-audit report --reset --type start --title "Fixing example.com"
  seo-launch-audit report --type fixed --rule crawlability-sitemap-present-and-served --title "Sitemap added"
`);
    process.exit(args._.length ? 0 : 1);
  }

  const target = args._[0];
  const psiKey = args['psi-key'] || process.env.PAGESPEED_API_KEY;
  console.error(pc.dim(`\nAuditing ${target}${psiKey ? ' (with PageSpeed Insights)' : ''}…\n`));

  let report;
  try {
    report = await runAudit(target, {
      maxPages: args.max ? Number(args.max) : undefined,
      maxUrls: args['max-urls'] !== undefined ? Number(args['max-urls']) : undefined,
      render: !args['no-render'],
      probeBots: !args['no-bot-test'],
      pageSpeedApiKey: psiKey,
    });
  } catch (e) {
    console.error(pc.red(`Audit failed: ${e.message}`));
    process.exit(2);
  }

  // ---- console output
  const t = report.totals;
  const scoreC = report.score >= 90 ? pc.green : report.score >= 70 ? pc.yellow : pc.red;
  if (!args.quiet) {
    for (const sec of report.sections) {
      if (args.only && sec.key !== args.only) continue;
      const shown = sec.results.filter((r) => r.status !== 'pass' || !args['fails-only']);
      console.log(pc.bold(pc.underline(`\n${sec.name}`)) + pc.dim(`  (${sec.results.length} checks)`));
      for (const r of shown) {
        const st = STATUS[r.status] || STATUS.skip;
        const head = `  ${st.c(st.s)} ${sevColor(r.severity)(r.severity.padEnd(8))} ${r.title}`;
        console.log(head);
        if ((r.status === 'fail' || r.status === 'warn') && r.detail) console.log(pc.dim(`      ${r.detail}`));
      }
    }
  }

  // ---- what the audit covered
  const m = report.meta;
  console.log('\n' + pc.bold('Coverage'));
  console.log(pc.dim(`  Stack: ${m.framework.name}${m.framework.id === 'astro' ? '' : ' (Astro-only rules are skipped)'}`));
  console.log(pc.dim(`  Pages audited in depth: ${report.pagesAudited.length} (from ${m.sampleSource})`));
  console.log(pc.dim(`  Sitemap URLs checked: ${m.sitemapUrlsChecked} of ${m.sitemapUrls}`));
  console.log(pc.dim(`  JavaScript rendering: ${m.render.pages ? `${m.render.pages} page(s) compared in a browser` : !m.render.requested ? 'off (--no-render)' : m.render.available ? 'the browser returned no page' : 'off (no Chrome, Chromium, Edge or Brave found)'}`));
  if (m.canonicalSwitch) {
    const h = (x) => { try { return new URL(x).hostname; } catch { return x; } };
    console.log(pc.yellow(`  You gave ${h(m.canonicalSwitch.from)}. Its canonical tag names ${h(m.canonicalSwitch.to)} as the main address, so the audit ran there. ${h(m.canonicalSwitch.from)} still serves a copy (see the duplicate-versions check).`));
  }
  if (m.userAgentBlocked) console.log(pc.yellow(`  The site answered this tool's own user agent with HTTP ${m.userAgentBlocked}, so the audit ran as a browser.`));

  // ---- the faults to fix first
  if (report.topIssues.length && !args.quiet) {
    console.log('\n' + pc.bold(pc.red(`Fix these first (${report.topIssues.length})`)));
    report.topIssues.slice(0, 12).forEach((r, i) => {
      const st = STATUS[r.status];
      console.log(`  ${i + 1}. ${st.c(st.s)} ${sevColor(r.severity)(r.severity)}  ${r.title}`);
      console.log(pc.dim(`      ${r.detail}`));
    });
    if (report.topIssues.length > 12) console.log(pc.dim(`  … and ${report.topIssues.length - 12} more in the report.`));
  }

  console.log('\n' + pc.bold('────────────────────────────────────────────────────────'));
  console.log(
    `  ${pc.bold(scoreC(report.score + '/100'))}   ` +
    `${pc.green(t.pass + ' pass')}  ${pc.red(t.fail + ' fail')}  ${pc.yellow(t.warn + ' warn')}  ${pc.cyan(t.manual + ' manual')}  ${pc.gray(t.skip + ' skip')}` +
    `   ${pc.dim('(' + t.total + ' checks)')}`
  );
  if (report.meta.psiError) console.log(pc.dim(`  PageSpeed: ${report.meta.psiError}`));
  if (!psiKey) console.log(pc.dim('  Tip: pass --psi-key for real Core Web Vitals (LCP/INP/CLS).'));
  console.log(pc.bold('────────────────────────────────────────────────────────'));

  // ---- file output
  const outDir = args.out || 'reports';
  const base = slug(new URL(report.target).hostname);
  if (args.json) {
    const file = typeof args.json === 'string' ? args.json : join(outDir, `${base}-seo.json`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(report, null, 2));
    console.log(pc.dim(`  JSON  → ${file}`));
  }
  if (args.html) {
    const file = typeof args.html === 'string' ? args.html : join(outDir, `${base}-seo.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderHtml(report));
    console.log(pc.dim(`  HTML  → ${file}`));
  }

  if (args.card) {
    const file = typeof args.card === 'string' ? args.card : join(outDir, `${base}-seo-card.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderCard(report));
    console.log(pc.dim(`  Card  → ${file}`));
    const png = file.replace(/\.html?$/i, '') + '.png';
    if (await screenshotFile(file, png)) console.log(pc.dim(`  Card  → ${png}`));
    else console.log(pc.dim('  Card  : no Chrome-family browser found for the PNG; open the HTML file and take a screenshot.'));
  }

  // ---- live-dashboard session event
  if (args.session) {
    const fails = report.sections
      .flatMap((s) => s.results)
      .filter((r) => r.status === 'fail')
      .map((r) => ({ rule: r.id, title: r.title, severity: r.severity }))
      .slice(0, 60);
    await appendEvent({ type: 'audit', target: report.target, score: report.score, failCount: report.totals.fail, fails });
    console.log(pc.dim(`  Session: recorded audit → ${sessionPath()}`));
  }

  // ---- exit code
  const failOn = (args['fail-on'] || 'critical').toLowerCase();
  const order = { critical: ['critical'], high: ['critical', 'high'], warn: 'warn', none: null };
  let bad = false;
  if (failOn === 'warn') bad = t.fail > 0 || t.warn > 0;
  else if (failOn !== 'none') {
    const sevs = order[failOn] || order.critical;
    bad = report.sections.some((s) => s.results.some((r) => r.status === 'fail' && sevs.includes(r.severity)));
  }
  process.exit(bad ? 1 : 0);
}

async function cmdServe(args) {
  const port = args.port ? Number(args.port) : Number(process.env.PORT) || 4330;
  const { sessionFile } = await startServer({ port });
  console.log(`\n${pc.bold('🚀 SEO live fix dashboard')}`);
  console.log(`   ${pc.cyan(`http://localhost:${port}`)}`);
  console.log(pc.dim(`   reading session: ${sessionFile}`));
  console.log(pc.dim('   leave this running; press Ctrl-C to stop.\n'));
  // keep alive
}

// Print one rule in full, so a person or an agent can read the why and the fix
// without the rule file on disk.
async function cmdRule(args) {
  const id = args._[1];
  const { rules } = await loadRules();
  const rule = rules.find((r) => r.id === id);
  if (!rule) {
    const near = id ? rules.filter((r) => r.id.includes(id)).map((r) => r.id).slice(0, 12) : [];
    console.error(pc.red(id ? `No rule with the id "${id}".` : 'rule: pass a rule id.') + (near.length ? `\nDid you mean:\n  ${near.join('\n  ')}` : ''));
    process.exit(1);
  }
  if (args.json) { console.log(JSON.stringify(rule, null, 2)); process.exit(0); }
  const line = (label, text) => (text ? `\n${pc.bold(label)}\n${text}\n` : '');
  console.log(`${pc.bold(rule.title)}\n${pc.dim(`${rule.id} · ${rule.severity} · ${rule.stage}${rule.astro_only ? ' · Astro-only' : ''}`)}`
    + line('What', rule.what) + line('Why it matters', rule.why)
    + line('Fix (any stack)', rule.fix_plain) + line(rule.fix_plain ? 'Fix (Astro)' : 'Fix', rule.fix)
    + line('How to check', rule.how_to_check) + line('Common mistakes', rule.common_mistakes)
    + line('Sources', (rule.sources || []).join('\n')));
  process.exit(0);
}

async function cmdReport(args) {
  if (args.reset) await resetSession();
  const type = typeof args.type === 'string' ? args.type : null;
  if (!type) {
    if (args.reset) console.log(pc.dim('Session cleared.'));
    else console.error(pc.red('report: pass --type (start|finding|fixing|fixed|note|done)'));
    process.exit(args.reset ? 0 : 1);
  }
  const evt = { type };
  for (const k of ['title', 'detail', 'rule', 'severity', 'message', 'diff', 'target']) {
    if (typeof args[k] === 'string') evt[k] = args[k];
  }
  if (typeof args.score === 'string') evt.score = Number(args.score);
  if (typeof args.files === 'string') evt.files = args.files.split(',').map((s) => s.trim()).filter(Boolean);
  await appendEvent(evt);
  console.log(pc.dim(`logged ${type}${evt.title ? ': ' + evt.title : ''}`));
  process.exit(0);
}

main();
