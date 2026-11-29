---
name: seo-launch-audit
description: Audit and fix the SEO of a site before (and after) launch. Runs the SEO Launch Kit's automated auditor against a live URL — sitemap, robots.txt, indexing, content that needs JavaScript, search and AI crawlers blocked by robots.txt or a firewall, canonical tags, metadata, Open Graph, structured data, Core Web Vitals, images, redirects, accessibility, security headers — then fixes the issues in the codebase. Written for Astro on Cloudflare Pages or Vercel (full 213-point checklist); the crawl, indexing and AI-crawler checks work on any stack (Next.js, Vite/React apps, AI app builders). Use when the user asks to "check SEO", "audit my site", "can Google / ChatGPT read my site", "why is my site not indexed", "is my site ready to launch", "fix SEO", or to run a pre-launch SEO checklist.
---

# SEO Audit & Fix

Make a site's SEO **launch-perfect**: run the automated auditor, then close every gap it
can't fix automatically, working from the 213-rule checklist.

> **Run the auditor from a clone of this kit: `node audit/cli.mjs …`.** The kit is not on npm.
> Do not `npx` a package with a similar name (`astro-seo-audit` is a different tool by a
> different author).

## What this kit contains

- `seo-rules.json` — the single source of truth: 213 current, fact-checked rules (each with
  `id`, `severity`, `stage`, `check_type`, `what`, `why`, `fix` (Astro-specific), `fix_plain`
  (any stack, on the rules that matter most), `how_to_check`; `astro_only` marks Astro-only rules).
- `audit/` — a Node auditor that crawls a live URL and verifies 128 of the rules automatically.
- `CHECKLIST.md` / `docs/RULES.md` — human-readable checklist and full reference.
- `dashboard/` — an optional login dashboard that runs the auditor from a browser.

## Live progress dashboard (do this — the user watches here)

At the **start of any fix session**, spin up the live dashboard and narrate every step into it so
the user can watch findings and fixes appear in real time, with the score climbing before → after.

```bash
# 1. clear the log + start the session, then launch the dashboard (leave it running in the background)
node audit/cli.mjs report --reset --type start --title "SEO fix session — the-site.com"
node audit/cli.mjs serve &          # → http://localhost:4330  (tell the user to open it)

# 2. baseline audit (records the starting score on the dashboard)
node audit/cli.mjs https://the-site.com --session
```

Then, as you work each issue, **report before and after** so the feed reads like a conversation:

```bash
node audit/cli.mjs report --type finding --rule crawlability-sitemap-present-and-served --severity critical \
  --title "You have no XML sitemap" --detail "Crawlers can't reliably discover your pages."
node audit/cli.mjs report --type fixing --rule crawlability-sitemap-present-and-served --title "Adding @astrojs/sitemap for you"
# …make the actual code change…
node audit/cli.mjs report --type fixed --rule crawlability-sitemap-present-and-served \
  --title "Sitemap added" --detail "Installed @astrojs/sitemap and set site in astro.config." \
  --files "astro.config.mjs,package.json" --diff "+ integrations: [sitemap()],"
```

After deploying a batch of fixes, re-audit to update the score, then finish:

```bash
node audit/cli.mjs https://the-site.com --session            # score climbs on the dashboard
node audit/cli.mjs report --type done --title "Done — score 64 → 92"
```

Event types: `start | finding | fixing | fixed | note | done`. Keep titles short and human
("All your images are uncompressed — let me fix that"); put the detail/diff in `--detail`/`--diff`.

## Workflow

### 1. Run the automated audit
From the kit directory (or with the published package):

```bash
node audit/cli.mjs https://the-site.com --json --html
# add real Core Web Vitals:  --psi-key=$PAGESPEED_API_KEY   (or set PAGESPEED_API_KEY)
# check every sitemap URL on a large site:  --max-urls=2000   (default 200)
```

Read the **Coverage** lines the CLI prints first. They say which stack was detected, how many
sitemap URLs were checked, and whether pages were compared with their JavaScript-rendered version
(that needs Chrome, Chromium, Edge or Brave on the machine; set `CHROME_PATH` if it is not found).
Then read **Fix these first**: every critical and high failure, most severe first.

Audit the **built/deployed** site (run `astro build` + `astro preview`, or a preview deploy URL) —
many checks (sitemap, hashed-asset caching, prerendered HTML) only exist in the production build,
not in `astro dev`.

The JSON report (`reports/<host>-seo.json`) has `score`, `totals`, and `sections[].results[]`
where each result is `{ id, title, severity, status, detail, evidence, fix, docs }`.
`status` is one of `pass | fail | warn | manual | skip`.

### What the crawl and indexing checks tell you

| Rule id | What a failure means |
|---|---|
| `crawlability-content-in-initial-html` | The page content exists only after JavaScript runs. Google renders late; the crawlers of ChatGPT, Claude and Perplexity do not run JavaScript, so they get an empty page. Fix: server rendering or prerendering of the public pages. |
| `crawlability-no-disallow-all-production` | robots.txt blocks the site for all crawlers, or for Googlebot / Bingbot by name. |
| `crawlability-ai-crawler-policy-intentional` | robots.txt blocks AI search crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…). Ask the user if that is a choice. A block of only the training crawlers (GPTBot, ClaudeBot, Google-Extended) is a valid choice. |
| `crawlability-bots-not-blocked-by-firewall` | A firewall, CDN or host refuses crawler user agents (403 / challenge) while a browser gets 200. This is a setting in the host or CDN, not in the code: tell the user where to look. A refusal of only Googlebot / Bingbot is usually fake-crawler protection; have the user confirm in Search Console. |
| `crawlability-no-accidental-noindex` | Pages carry noindex. The evidence lists them (all sitemap URLs are checked, up to `--max-urls`). |
| `crawlability-sitemap-present-and-served` | No sitemap, an empty one, or its URLs are on another host (localhost, a preview domain). |
| `crawlability-sitemap-only-indexable-canonical-urls` | Sitemap URLs that 404, redirect, are noindex, are blocked, or have a canonical to another URL. |
| `urls-no-duplicate-url-versions` | Another address serves a copy of the site: http, the www twin, `/index.html`, a parameter URL or the other slash form answers 200 with no redirect and no canonical to the main URL. The evidence lists every variant and its redirect chain. A warning means canonical-only or a 2-hop chain. Redirects are set at the host or CDN. |
| `crawlability-404-real-status` | Unknown URLs return 200 (the app shell or a redirect to a login page). |
| `foundations-robots-txt-200-text-plain` | `/robots.txt` is missing, or the app answers it with an HTML page. |

### Speed findings: trust Lighthouse over the HTML

The auditor reads image file sizes and cache lifetimes itself (`images-file-size-reasonable`,
`performance-static-assets-cache-lifetime`). For the LCP image, image dimensions and render-blocking
requests it can only read the HTML, and the HTML does not show the layout: the LCP element can be an
SVG `<image>` or a CSS background, and a stylesheet can reserve an image's space. Those results are
warnings unless a PageSpeed key is set (`--psi-key`), in which case the Lighthouse verdict is used.
Before you change code for one of these warnings, run PageSpeed Insights and read which element it names.

### The site is not Astro

The auditor detects the stack (`report.meta.framework`). On any stack other than Astro it skips
the Astro-only rules and gives each result a stack-neutral `fix` (plus a hint for Next.js or for a
client-rendered Vite/React app where one exists). A `fix` that starts with "Astro example" has no
neutral text yet: apply the same idea with the tools of that stack. The Astro file names in step 3
do not apply; find the equivalent in the project (for Next.js: `app/sitemap.ts`, `app/robots.ts`,
`metadata` / `generateMetadata`, `metadataBase`, `notFound()`).

### 2. Triage
Read the JSON and address findings in this order:

1. **`fail` + `severity: critical`** — launch blockers. Fix before anything else.
2. **`fail` + `high`**, then `warn` + `critical`/`high`.
3. **`manual`** items — the auditor can't verify these over HTTP (build-time facts, content
   judgement, dashboard settings, or Core Web Vitals without a PSI key). You must verify each by
   reading the codebase / config or measuring. **Do not skip them** — they include real launch
   blockers (e.g. SSR adapter correctness, content-collection routing, GSC verification).
4. Remaining `warn` / `medium` / `low`.

### 3. Fix in the Astro codebase
For each issue, look up the rule by `id` in `seo-rules.json` (or `docs/RULES.md`) and apply its
`fix`. The fixes are Astro v5-specific. Common files:

- `astro.config.mjs` — `site`, `trailingSlash`, `build.format`, adapter, `@astrojs/sitemap`.
- A shared `BaseHead.astro` / `<SEO>` component — title, description, canonical, Open Graph,
  Twitter, charset, viewport, JSON-LD (inject with `set:html={JSON.stringify(...)}`).
- `src/pages/robots.txt.ts` — robots + `Sitemap:` line.
- Layouts/components — one `<h1>`, semantic landmarks, `astro:assets` `<Image>` with width/height
  and alt text, `loading="lazy"` below the fold + `fetchpriority="high"` on the LCP image.
- Platform config — `_headers`/`_redirects` (Cloudflare) or `vercel.json` (Vercel) for security
  headers, HSTS, www→apex and HTTP→HTTPS redirects, immutable caching of `_astro/*`.

Prefer a single reusable head component over per-page duplication. Never inject JSON-LD with
template literals (XSS) — always `JSON.stringify`.

### 4. Verify manual items explicitly
For `manual` results, actually check — don't assume. Examples:
- *SSR adapter installed* → grep `astro.config.*` for the adapter matching the deploy target.
- *Content-collection routes generated* → confirm a `[...id].astro` calls `getStaticPaths()` and
  compare `src/content/**` count to built `dist/**/*.html`.
- *Structured data valid* → run the [Rich Results Test](https://search.google.com/test/rich-results)
  and [Schema validator](https://validator.schema.org/).
- *Core Web Vitals* → re-run with `--psi-key`, or use PageSpeed Insights / Lighthouse.
- *GSC / Bing verified, sitemap submitted* → confirm in Search Console / Bing Webmaster Tools.

### 5. Re-run until green
After fixes, rebuild and re-run the auditor. Target: **0 `fail`, score 90+**, and every `manual`
item consciously verified. Report the before/after score and the remaining manual items the user
must complete in their accounts (GSC, Bing, analytics, uptime monitoring).

## Notes
- The Astro fixes are correct for **Astro v5** (output `static` by default, `hybrid` removed,
  content-layer `entry.id`, `astro:assets`). Flag if the project is on an older Astro.
- The auditor only sends GET requests. It never changes the site.
- Respect the existing design system; SEO fixes should not change visible design.
- Scoring weights severity (critical ×5, high ×3, medium ×2, low ×1); `warn` counts as half credit.
  `manual`/`skip` don't affect the score — they're work for you and the user to verify.
