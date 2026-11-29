// Builds the Claude Code plugin in ./plugin from the auditor in ./audit.
//
//   plugin/scripts/seo-launch-audit.mjs   the auditor bundled into one file with
//                                         no dependencies (a plugin install is a
//                                         copy of files; nobody runs npm install)
//   plugin/scripts/live.html              the live progress page the bundle serves
//   plugin/skills/audit/SKILL.md          the skill, from scripts/skill.template.md
//   .claude/skills/seo-launch-audit/SKILL.md   the same skill for people who work
//                                         inside a clone of this repo
//
// Run after any change in audit/ or seo-rules.json:  npm run build
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ESBUILD = 'esbuild@0.25.10';
export const BUNDLE = join(ROOT, 'plugin', 'scripts', 'seo-launch-audit.mjs');

const PLUGIN_AUDIT = 'node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs"';
const WHERE = {
  plugin: 'The auditor ships with this plugin as one file. Run it with the command shown below; there is\nnothing to install. It needs Node.js 18.18 or later.',
  clone: 'Run the auditor from the root of this kit with `node audit/cli.mjs` (run `npm install` once\nfirst). It is not on npm: do not `npx` a package with a similar name (`astro-seo-audit` is a\ndifferent tool by a different author).',
};

/** One hash over every file the bundle is made from. The bundle carries it, so a test can tell a stale bundle. */
export async function sourceHash() {
  const lib = (await readdir(join(ROOT, 'audit', 'lib'))).filter((f) => /\.(mjs|html)$/.test(f)).sort().map((f) => join('audit', 'lib', f));
  const h = createHash('sha256');
  for (const rel of [join('audit', 'cli.mjs'), ...lib]) h.update(rel).update(await readFile(join(ROOT, rel)));
  return h.digest('hex').slice(0, 16);
}

export async function renderSkills() {
  const tpl = await readFile(join(ROOT, 'scripts', 'skill.template.md'), 'utf8');
  const fill = (name, audit, where) => tpl.replaceAll('{{NAME}}', name).replaceAll('{{AUDIT}}', audit).replaceAll('{{WHERE}}', where);
  return {
    [join('plugin', 'skills', 'audit', 'SKILL.md')]: fill('audit', PLUGIN_AUDIT, WHERE.plugin),
    [join('.claude', 'skills', 'seo-launch-audit', 'SKILL.md')]: fill('seo-launch-audit', 'node audit/cli.mjs', WHERE.clone),
  };
}

async function main() {
  const hash = await sourceHash();
  await mkdir(dirname(BUNDLE), { recursive: true });
  execFileSync('npx', [
    '--yes', ESBUILD, join(ROOT, 'audit', 'cli.mjs'),
    '--bundle', '--platform=node', '--format=esm', '--target=node18', '--log-level=warning',
    // The bundled HTML parser is CommonJS and calls require(); an ES module has none until we make one.
    `--banner:js=// SEO Launch Kit auditor, bundled from ./audit by scripts/build-plugin.mjs. Do not edit.\n// source-hash: ${hash}\nimport { createRequire as __seoKitCreateRequire } from 'node:module';\nconst require = __seoKitCreateRequire(import.meta.url);`,
    `--outfile=${BUNDLE}`,
  ], { stdio: 'inherit', cwd: ROOT });
  await copyFile(join(ROOT, 'audit', 'lib', 'live.html'), join(dirname(BUNDLE), 'live.html'));

  for (const [rel, text] of Object.entries(await renderSkills())) {
    await mkdir(dirname(join(ROOT, rel)), { recursive: true });
    await writeFile(join(ROOT, rel), text);
  }

  // The plugin carries the auditor's version.
  const version = JSON.parse(await readFile(join(ROOT, 'audit', 'package.json'), 'utf8')).version;
  const manifestPath = join(ROOT, 'plugin', '.claude-plugin', 'plugin.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  manifest.version = version;
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

  console.log(`Built the plugin: bundle (source-hash ${hash}), live.html, 2 skill files, version ${version}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
