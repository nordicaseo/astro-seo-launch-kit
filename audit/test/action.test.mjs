// Tests for the GitHub Action wrapper (action.yml + action/run.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startSite } from './fixture-server.mjs';
import { buildArgs, summarize, BUNDLE } from '../../action/run.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const RUN = join(ROOT, 'action', 'run.mjs');

test('action: inputs become auditor flags', () => {
  const args = buildArgs({ INPUT_URL: ' https://example.com ', INPUT_FAIL_ON: 'High', INPUT_MAX_URLS: '50', INPUT_ONLY: 'crawlability', INPUT_RENDER: 'false', INPUT_BOT_TEST: 'no', INPUT_PSI_KEY: 'k1' }, '/tmp/r.json');
  assert.deepEqual(args, ['https://example.com', '--json=/tmp/r.json', '--fail-on=high', '--quiet', '--max-urls=50', '--only=crawlability', '--no-render', '--no-bot-test', '--psi-key=k1']);
});

test('action: defaults are fail-on critical with render and bot test on', () => {
  assert.deepEqual(buildArgs({ INPUT_URL: 'https://example.com', INPUT_RENDER: 'true', INPUT_BOT_TEST: '' }, 'r.json'),
    ['https://example.com', '--json=r.json', '--fail-on=critical', '--quiet']);
});

test('action: an empty url, a wrong level or a wrong max-urls is refused', () => {
  assert.throws(() => buildArgs({ INPUT_URL: '  ' }, 'r.json'), /"url" input is empty/);
  assert.throws(() => buildArgs({ INPUT_URL: 'https://a.b', INPUT_FAIL_ON: 'medium' }, 'r.json'), /"fail-on" must be one of/);
  assert.throws(() => buildArgs({ INPUT_URL: 'https://a.b', INPUT_MAX_URLS: '10 pages' }, 'r.json'), /whole number/);
});

test('action: the summary has the score, the totals and escaped fault text', () => {
  const md = summarize({ target: 'https://a.b/', score: 71, totals: { pass: 50, warn: 3, fail: 2 },
    topIssues: [{ severity: 'critical', title: 'robots.txt blocks Googlebot', detail: 'Disallow: / | for Googlebot' }] }, 'critical', 1);
  assert.match(md, /^## SEO Launch Audit: 71\/100/);
  assert.match(md, /\| 50 \| 3 \| 2 \|/);
  assert.match(md, /Disallow: \/ \\\| for Googlebot/);
  assert.match(md, /Result: failed, because a check at or above "critical" failed\./);
});

test('action: action.yml runs action/run.mjs, and the bundle it calls exists', async () => {
  const yml = await readFile(join(ROOT, 'action.yml'), 'utf8');
  assert.match(yml, /run: node "\$GITHUB_ACTION_PATH\/action\/run\.mjs"/);
  for (const input of ['url', 'fail-on', 'max-urls', 'only', 'render', 'bot-test', 'psi-key']) {
    const envName = `INPUT_${input.toUpperCase().replace(/-/g, '_')}`;
    assert.match(yml, new RegExp(`${envName}: \\$\\{\\{ inputs\\.${input} \\}\\}`), `${input} is not passed to the script`);
  }
  assert.ok(existsSync(BUNDLE), 'plugin/scripts/seo-launch-audit.mjs is missing');
});

test('action: a site that blocks Googlebot fails the job at fail-on critical', async () => {
  const site = await startSite('botblock');
  const dir = await mkdtemp(join(tmpdir(), 'seo-action-'));
  const summary = join(dir, 'summary.md');
  await writeFile(summary, '');
  try {
    const code = await new Promise((resolve) => {
      execFile(process.execPath, [RUN], {
        timeout: 90000,
        env: { ...process.env, INPUT_URL: site.url, INPUT_FAIL_ON: 'critical', INPUT_RENDER: 'false', RUNNER_TEMP: dir, GITHUB_STEP_SUMMARY: summary, GITHUB_OUTPUT: '' },
      }, (err) => resolve(err ? err.code : 0));
    });
    assert.equal(code, 1);
    assert.match(await readFile(summary, 'utf8'), /Result: failed/);
  } finally {
    await site.close();
  }
});

test('action: end to end on a fixture site, it writes the summary and outputs', async () => {
  const site = await startSite('clean');
  const dir = await mkdtemp(join(tmpdir(), 'seo-action-'));
  const summary = join(dir, 'summary.md');
  const output = join(dir, 'output.txt');
  await writeFile(summary, '');
  await writeFile(output, '');
  try {
    const code = await new Promise((resolve) => {
      execFile(process.execPath, [RUN], {
        timeout: 90000,
        env: { ...process.env, INPUT_URL: site.url, INPUT_FAIL_ON: 'none', INPUT_RENDER: 'false', RUNNER_TEMP: dir, GITHUB_STEP_SUMMARY: summary, GITHUB_OUTPUT: output },
      }, (err) => resolve(err ? err.code : 0));
    });
    assert.equal(code, 0);
    assert.match(await readFile(summary, 'utf8'), /## SEO Launch Audit: \d+\/100/);
    const out = await readFile(output, 'utf8');
    assert.match(out, /^score=\d+$/m);
    assert.match(out, /^failed=\d+$/m);
    assert.match(out, new RegExp(`^report=${join(dir, 'seo-launch-audit.json').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'));
  } finally {
    await site.close();
  }
});
