---
name: audit
description: Audit and fix the SEO of a site before (and after) launch. Runs the SEO Launch Kit auditor against a live URL — content that needs JavaScript, search and AI crawlers blocked by robots.txt or a firewall, noindex pages, the sitemap, duplicate versions of the site (www, http, trailing slash), soft 404s, canonical tags, metadata, Open Graph, structured data, images, redirects, security headers — then fixes the faults in the codebase and runs it again. Works on any stack (Next.js, Vite/React apps, AI app builders, WordPress); the full 213-point checklist is written for Astro on Cloudflare Pages or Vercel. Use when the user asks to "check SEO", "audit my site", "can Google / ChatGPT read my site", "why is my site not indexed", "is my site ready to launch", "fix SEO", or to run a pre-launch SEO checklist.
---

# SEO Launch Audit & Fix

Find out if search engines and AI assistants can read the site, fix what stops them in the
codebase, and run the audit again until the list is empty.

The auditor ships with this plugin as one file. Run it with the command shown below; there is
nothing to install. It needs Node.js 18.18 or later.

The auditor only sends GET and HEAD requests. It never changes the site.

## 1. Find what to audit

The auditor needs a URL that serves the **built** site.

- **A deployed site or a preview URL:** use it.
- **Local:** build the project and start its production server (for example `npm run build`, then
  the project's `start` or `preview` script), then audit `http://localhost:<port>`. Do not audit a
  dev server: the sitemap, the caching headers and the prerendered HTML only exist in the
  production build.

If the user gave no URL, look for the production domain in the project (the site or canonical
config, the README, the deploy config) and confirm it with the user before you run.

## 2. Run the audit

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" https://the-site.com --json="${TMPDIR:-/tmp}/seo-launch/report.json" --html="${TMPDIR:-/tmp}/seo-launch/report.html"
# real Core Web Vitals (a free Google PageSpeed key):  --psi-key=KEY   (or set PAGESPEED_API_KEY)
# check every sitemap URL on a large site:              --max-urls=2000   (default 200)
```

Write the reports outside the project, as above, so the audit adds no files to the repo.

Read the **Coverage** lines the command prints first. They say which stack was detected, how many
sitemap URLs were checked, and whether pages were compared with their JavaScript-rendered version
(that needs Chrome, Chromium, Edge or Brave on the machine; set `CHROME_PATH` if it is not found).
Then read **Fix these first**: the faults that stop crawling and indexing, then every other
critical and high failure.

The JSON report has `score`, `totals`, `topIssues`, `meta` and `sections[].results[]`. Each result
is `{ id, title, severity, status, detail, evidence, fix, docs }`, and `status` is one of
`pass | fail | warn | manual | skip`. The `fix` text fits the detected stack. For the full text of
one rule (what, why, fix, how to check, common mistakes):

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" rule crawlability-content-in-initial-html
```

## 3. What the crawl and indexing checks tell you

| Rule id | What a failure means |
|---|---|
| `crawlability-content-in-initial-html` | The page content exists only after JavaScript runs. Google renders late; the crawlers of ChatGPT, Claude and Perplexity do not run JavaScript, so they get an empty page. Fix: server rendering or prerendering of the public pages. |
| `crawlability-no-disallow-all-production` | robots.txt blocks the site for all crawlers, or for Googlebot / Bingbot by name. |
| `crawlability-ai-crawler-policy-intentional` | robots.txt blocks AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…). Ask the user if that is a choice. A block of only the training crawlers (GPTBot, ClaudeBot, Google-Extended) is a valid choice. |
| `crawlability-bots-not-blocked-by-firewall` | A firewall, CDN or host refuses crawler user agents (403 / challenge) while a browser gets 200. This is a setting in the host or CDN, not in the code: tell the user where to look. A refusal of only Googlebot / Bingbot is usually fake-crawler protection; have the user confirm in Search Console. |
| `crawlability-no-accidental-noindex` | Pages carry noindex. The evidence lists them (all sitemap URLs are checked, up to `--max-urls`). |
| `crawlability-sitemap-present-and-served` | No sitemap, an empty one, or its URLs are on another host (localhost, a preview domain). |
| `crawlability-sitemap-only-indexable-canonical-urls` | Sitemap URLs that 404, redirect, are noindex, are blocked, or have a canonical to another URL. |
| `urls-no-duplicate-url-versions` | Another address serves a copy of the site: http, the www twin, `/index.html`, a parameter URL or the other slash form answers 200 with no redirect and no canonical to the main URL. The evidence lists every variant and its redirect chain. A warning means canonical-only, a temporary redirect (302/307) or a 2-hop chain. Redirects are set at the host or CDN. |
| `crawlability-404-real-status` | Unknown URLs return 200 (the app shell or a redirect to a login page). |
| `foundations-robots-txt-200-text-plain` | `/robots.txt` is missing, or the app answers it with an HTML page. |

## 4. Triage

Work in this order:

1. **`fail` + `critical`**: launch blockers. Fix these before anything else.
2. **`fail` + `high`**, then `warn` + `critical` / `high`.
3. **`manual`** items: the auditor cannot verify these over HTTP (build-time facts, content
   judgement, account settings, Core Web Vitals without a PageSpeed key). Verify each one by
   reading the codebase or config, or by measuring. Do not skip them.
4. Remaining `warn`, `medium` and `low`.

Sort each finding into one of two kinds, and say which it is:

- **In the code:** fix it in this project.
- **In an account or at the host:** a CDN bot setting, a redirect rule at the host, DNS, Search
  Console. You cannot change these. Tell the user the exact setting to change.

## 5. Fix in the codebase

Use the `fix` text of each result. Prefer one shared head component over per-page duplication, and
do not change the visible design.

**Astro** (fixes are written for Astro v5):

- `astro.config.mjs`: `site`, `trailingSlash`, `build.format`, adapter, `@astrojs/sitemap`.
- A shared `BaseHead.astro` / `<SEO>` component: title, description, canonical, Open Graph,
  Twitter, charset, viewport, JSON-LD (inject with `set:html={JSON.stringify(...)}`, never a
  template literal).
- `src/pages/robots.txt.ts`: robots + the `Sitemap:` line.
- Layouts and components: one `<h1>`, semantic landmarks, `astro:assets` `<Image>` with alt text.
- Platform config: `_headers` / `_redirects` (Cloudflare) or `vercel.json` (Vercel) for security
  headers, redirects and cache lifetimes.

**Next.js:** `app/sitemap.ts`, `app/robots.ts`, `metadata` / `generateMetadata` with
`metadataBase` and `alternates.canonical`, `notFound()` with `app/not-found.tsx`,
`opengraph-image`. Fetch page data in Server Components, not in `useEffect`.

**A client-rendered app (Vite, Create React App, an AI app builder):** real files in `public/`
for `robots.txt` and `sitemap.xml`. One `index.html` gives every route the same head and no
content without JavaScript; the real fix is to prerender or server-render the public pages. That is
an architecture change: explain it and get the user's agreement before you start it.

**Any other stack:** the auditor skips the Astro-only rules and gives a stack-neutral `fix`. A
`fix` that starts with "Astro example" has no neutral text yet: apply the same idea with the tools
of that stack.

## 6. Speed findings: trust Lighthouse over the HTML

The auditor reads image file sizes and cache lifetimes itself (`images-file-size-reasonable`,
`performance-static-assets-cache-lifetime`). For the LCP image, image dimensions and render-blocking
requests it can only read the HTML, and the HTML does not show the layout: the LCP element can be an
SVG `<image>` or a CSS background, and a stylesheet can reserve an image's space. Those results are
warnings unless a PageSpeed key is set (`--psi-key`), in which case the Lighthouse verdict is used.
Before you change code for one of these warnings, run PageSpeed Insights and read which element it
names.

## 7. Verify manual items

For `manual` results, check; do not assume. Examples:

- *Structured data valid:* the [Rich Results Test](https://search.google.com/test/rich-results)
  and the [Schema validator](https://validator.schema.org/).
- *Core Web Vitals:* run again with `--psi-key`, or use PageSpeed Insights.
- *Search Console / Bing verified, sitemap submitted:* the user confirms in those accounts.
- *Astro: SSR adapter installed:* grep `astro.config.*` for the adapter of the deploy target.

## 8. Run it again

After the fixes are deployed (or the local production build is rebuilt), run the audit again.
Target: **0 `fail`**, a score of 90 or more, and every `manual` item checked. Report the score
before and after, what you fixed, and the list of settings the user must change in their own
accounts.

## Optional: a live progress page

The user can watch findings and fixes appear in a browser while you work.

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" report --reset --type start --title "SEO fix session — the-site.com"
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" serve &          # → http://localhost:4330  (tell the user to open it)
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" https://the-site.com --session
```

Then report before and after each fix:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" report --type finding --rule crawlability-sitemap-present-and-served --severity critical \
  --title "You have no XML sitemap" --detail "Crawlers cannot find your pages."
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" report --type fixing --rule crawlability-sitemap-present-and-served --title "Adding a sitemap"
# …make the code change…
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" report --type fixed --rule crawlability-sitemap-present-and-served \
  --title "Sitemap added" --files "app/sitemap.ts" --diff "+ export default function sitemap() { … }"
node "${CLAUDE_PLUGIN_ROOT}/scripts/seo-launch-audit.mjs" report --type done --title "Done — score 64 → 92"
```

Event types: `start | finding | fixing | fixed | note | done`.

## Notes

- Scoring weights severity (critical ×5, high ×3, medium ×2, low ×1); `warn` counts as half.
  `manual` and `skip` do not change the score.
- The auditor reaches only public URLs. A fault it reports is a fact about the live or built site;
  confirm in the code where it comes from before you edit.
- After the audit, the next question is what to publish. That needs a topical map built from real
  search demand, which this kit does not make. [Maark](https://www.maark.ai) does.
