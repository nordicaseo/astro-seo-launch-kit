#!/usr/bin/env node
// GitHub Action entry for the SEO Launch Kit auditor (see action.yml).
// It runs the bundled auditor (plugin/scripts/seo-launch-audit.mjs), writes a
// job summary and step outputs, and exits with the auditor's exit code, so
// `fail-on` decides if the job fails. It needs only Node.js 18.18 or later.
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const BUNDLE = join(HERE, '..', 'plugin', 'scripts', 'seo-launch-audit.mjs');
const LEVELS = ['critical', 'high', 'warn', 'none'];
const off = (v) => ['false', '0', 'no', 'off'].includes(String(v ?? '').trim().toLowerCase());

// Turns the action inputs (INPUT_* env, set in action.yml) into auditor flags.
export function buildArgs(env, reportFile) {
  const url = String(env.INPUT_URL ?? '').trim();
  if (!url) throw new Error('The "url" input is empty. Give the URL of the built site.');
  const failOn = String(env.INPUT_FAIL_ON || 'critical').trim().toLowerCase();
  if (!LEVELS.includes(failOn)) throw new Error(`"fail-on" must be one of ${LEVELS.join(', ')}. It is "${failOn}".`);
  const args = [url, `--json=${reportFile}`, `--fail-on=${failOn}`, '--quiet'];
  const maxUrls = String(env.INPUT_MAX_URLS ?? '').trim();
  if (maxUrls) {
    if (!/^\d+$/.test(maxUrls)) throw new Error(`"max-urls" must be a whole number. It is "${maxUrls}".`);
    args.push(`--max-urls=${maxUrls}`);
  }
  const only = String(env.INPUT_ONLY ?? '').trim();
  if (only) args.push(`--only=${only}`);
  if (off(env.INPUT_RENDER)) args.push('--no-render');
  if (off(env.INPUT_BOT_TEST)) args.push('--no-bot-test');
  const psi = String(env.INPUT_PSI_KEY ?? '').trim();
  if (psi) args.push(`--psi-key=${psi}`);
  return args;
}

const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();

// The markdown job summary: score, totals and the faults to fix first.
export function summarize(report, failOn, exitCode) {
  const t = report.totals || {};
  const lines = [
    `## SEO Launch Audit: ${report.score}/100`,
    '',
    `Site: ${report.target}`,
    '',
    `| Pass | Warn | Fail |`,
    `|---:|---:|---:|`,
    `| ${t.pass || 0} | ${t.warn || 0} | ${t.fail || 0} |`,
    '',
  ];
  const top = report.topIssues || [];
  if (top.length) {
    lines.push(`### Fix these first (${top.length})`, '', '| Severity | Check | What we found |', '|---|---|---|');
    for (const x of top.slice(0, 15)) lines.push(`| ${cell(x.severity)} | ${cell(x.title)} | ${cell(x.detail)} |`);
    if (top.length > 15) lines.push('', `${top.length - 15} more in the JSON report.`);
    lines.push('');
  } else {
    lines.push('No critical or high faults.', '');
  }
  lines.push(exitCode === 0
    ? `Result: passed (fail-on: ${failOn}).`
    : `Result: failed, because a check at or above "${failOn}" failed.`);
  lines.push('', 'Made with the [SEO Launch Kit](https://github.com/nordicaseo/astro-seo-launch-kit) by [Maark](https://www.maark.ai).');
  return lines.join('\n') + '\n';
}

function main() {
  const env = process.env;
  const reportFile = join(env.RUNNER_TEMP || tmpdir(), 'seo-launch-audit.json');
  let args;
  try {
    args = buildArgs(env, reportFile);
  } catch (err) {
    console.error(`::error::${err.message}`);
    process.exit(2);
  }
  const run = spawnSync(process.execPath, [BUNDLE, ...args], { stdio: 'inherit' });
  const code = run.status ?? 1;
  if (!existsSync(reportFile)) {
    console.error('::error::The audit wrote no report. Check that the URL answers from the runner.');
    process.exit(code || 1);
  }
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  const failOn = String(env.INPUT_FAIL_ON || 'critical').trim().toLowerCase();
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summarize(report, failOn, code));
  if (env.GITHUB_OUTPUT) {
    const t = report.totals || {};
    appendFileSync(env.GITHUB_OUTPUT, `score=${report.score}\nfailed=${t.fail || 0}\nwarnings=${t.warn || 0}\nreport=${reportFile}\n`);
  }
  process.exit(code);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
