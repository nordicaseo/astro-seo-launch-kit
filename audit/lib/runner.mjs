// Orchestrates an audit: load rules -> crawl -> (optional PSI) -> run checks -> report.
import { buildContext } from './crawl.mjs';
import { CHECKS } from './checks.mjs';
import { runPsi } from './psi.mjs';
import { setUserAgent } from './util.mjs';
import { frameworkHint } from './framework.mjs';
import rulesData from './rules-data.mjs'; // generated from seo-rules.json

export async function loadRules() {
  return rulesData;
}

const SEV_WEIGHT = { critical: 5, high: 3, medium: 2, low: 1 };
const SEV_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };

// The rules that decide if a crawler can read and index the site at all, in the
// order a person should fix them.
const BLOCKERS = [
  'crawlability-no-disallow-all-production',
  'crawlability-bots-not-blocked-by-firewall',
  'crawlability-content-in-initial-html',
  'crawlability-no-accidental-noindex',
  'crawlability-ai-crawler-policy-intentional',
  'crawlability-404-real-status',
  'crawlability-sitemap-present-and-served',
  'crawlability-sitemap-only-indexable-canonical-urls',
  'foundations-robots-txt-200-text-plain',
];

/**
 * The fix text for one rule on this site. The rule set was written for Astro.
 * On another stack the report shows, in this order: a hint for that stack, the
 * rule's stack-neutral fix, or the Astro fix marked as an example.
 */
function fixFor(rule, framework) {
  if (framework.id === 'astro') return rule.fix;
  const hint = frameworkHint(rule.id, framework.id);
  const plain = rule.fix_plain;
  if (hint && plain) return `${plain}\n\n${hint}`;
  if (hint || plain) return hint || plain;
  return rule.fix ? `Astro example (adapt it to your stack): ${rule.fix}` : rule.fix;
}

/**
 * Options:
 *   maxPages         pages to audit in depth (default 6)
 *   maxUrls          sitemap URLs to check for status / noindex / canonical (default 200, 0 = off)
 *   render           true to compare each page with its JavaScript-rendered version
 *                    (needs Chrome, Chromium, Edge or Brave on the machine)
 *   probeBots        false to skip the crawler user-agent test
 *   pageSpeedApiKey  PageSpeed Insights key for Core Web Vitals
 */
export async function runAudit(target, opts = {}) {
  try {
    return await audit(target, opts);
  } finally {
    setUserAgent(null);
  }
}

async function audit(target, opts) {
  const rules = await loadRules();
  const ctx = await buildContext(target, opts);
  const framework = ctx.framework;
  const notAstro = framework.id !== 'astro';

  if (opts.pageSpeedApiKey) {
    const psi = await runPsi(ctx.homepage.url, opts.pageSpeedApiKey, 'mobile');
    ctx.psi = psi.ok ? psi : null;
    ctx.psiError = psi.ok ? null : psi.error;
  }

  const bySection = new Map();
  const totals = { pass: 0, fail: 0, warn: 0, manual: 0, skip: 0, total: 0 };
  let earned = 0, possible = 0;

  for (const rule of rules.rules) {
    let res;
    const fn = CHECKS[rule.id];
    if (rule.astro_only && notAstro) {
      res = { status: 'skip', detail: `Astro-only rule. This site runs on ${framework.name}.` };
    } else if (fn) {
      try { res = await fn(ctx); } catch (e) { res = { status: 'warn', detail: 'Auto-check error: ' + (e?.message || e) }; }
    } else if (rule.check_type === 'lighthouse') {
      res = { status: 'manual', detail: (ctx.psi ? '' : 'Needs Lighthouse/PSI (add PAGESPEED_API_KEY). ') + rule.how_to_check };
    } else {
      // No automated check (manual/external_tool, or an automatable rule that needs
      // build-source or dashboard access we can't reach over HTTP). Surface it as a
      // manual review item with the rule's verification guidance.
      res = { status: 'manual', detail: rule.how_to_check };
    }

    const entry = {
      id: rule.id,
      title: (notAstro && rule.title_plain) || rule.title,
      severity: rule.severity,
      stage: rule.stage,
      automatable: rule.automatable,
      check_type: rule.check_type,
      status: res.status,
      detail: res.detail || '',
      evidence: res.evidence || undefined,
      fix: fixFor(rule, framework),
      docs: (rule.sources && rule.sources[0]) || undefined,
    };

    totals[res.status] = (totals[res.status] || 0) + 1;
    totals.total++;
    if (res.status === 'pass' || res.status === 'fail' || res.status === 'warn') {
      const w = SEV_WEIGHT[rule.severity] || 1;
      possible += w;
      earned += res.status === 'pass' ? w : res.status === 'warn' ? w * 0.5 : 0;
    }

    if (!bySection.has(rule.section)) bySection.set(rule.section, []);
    bySection.get(rule.section).push(entry);
  }

  const sections = rules.sections
    .filter((s) => bySection.has(s.key))
    .map((s) => ({ key: s.key, name: s.name, description: s.description, results: bySection.get(s.key) }));

  const score = possible ? Math.round((earned / possible) * 100) : 100;

  // The short list a person should read first. The faults that stop a search
  // engine or an AI assistant from reading the site at all come first, then
  // every other critical or high failure, then critical warnings. Several rule
  // ids can share one check, so the same finding is listed once.
  const seen = new Set();
  const rank = (r) => {
    const b = BLOCKERS.indexOf(r.id);
    if (b >= 0) return b;
    return BLOCKERS.length + (r.status === 'fail' ? 0 : 10) + SEV_ORDER[r.severity];
  };
  const topIssues = sections
    .flatMap((s) => s.results)
    .filter((r) => (r.status === 'fail' && SEV_ORDER[r.severity] <= 1) || (r.status === 'warn' && (r.severity === 'critical' || BLOCKERS.includes(r.id))))
    .sort((a, b) => rank(a) - rank(b))
    .filter((r) => { if (seen.has(r.detail)) return false; seen.add(r.detail); return true; })
    .map((r) => ({ id: r.id, title: r.title, severity: r.severity, status: r.status, detail: r.detail }));

  return {
    target: ctx.homepage.url,
    input: target,
    generatedAt: new Date().toISOString(),
    score,
    totals,
    topIssues,
    pagesAudited: ctx.pages.map((p) => p.url),
    meta: {
      rulesVersion: rules.rulesVersion,
      automatedChecks: Object.keys(CHECKS).length,
      totalRules: rules.rules.length,
      framework,
      render: ctx.render,
      sampleSource: ctx.sampleSource,
      sitemapUrls: ctx.sitemap.urls.length,
      sitemapUrlsChecked: ctx.sitemapCrawl.checked || 0,
      userAgent: ctx.userAgent,
      userAgentBlocked: ctx.uaFallback ? ctx.uaFallback.blockedStatus : null,
      canonicalSwitch: ctx.canonicalSwitch || null,
      psi: ctx.psi ? ctx.psi.strategy : null,
      psiError: ctx.psiError || null,
    },
    sections,
  };
}
