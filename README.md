> **This repository moved to [github.com/Maark-SEO/seo-launch-kit](https://github.com/Maark-SEO/seo-launch-kit).** New versions ship there only. To get updates in Claude Code, run `claude plugin marketplace remove maark`, then `claude plugin marketplace add Maark-SEO/seo-launch-kit`. In GitHub Actions, use `uses: Maark-SEO/seo-launch-kit@v2`.

# 🚀 SEO Launch Kit

**Find out if Google and AI assistants can read your site, and make it launch-perfect for SEO: an automated auditor, a 214-point checklist, a login dashboard, and a Claude skill, all from one source of truth.**

The auditor works on **any live site**. It detects the stack (Astro, Next.js, a Vite/React app, an AI app builder, WordPress…) and shows fixes that fit it. See [Any site: can Google and AI assistants read it?](#any-site-can-google-and-ai-assistants-read-it)

The full checklist is written for [Astro](https://astro.build) v5 on **Cloudflare Pages** or **Vercel**; 19 of its rules are Astro-only and are skipped on other stacks. Free & MIT-licensed, from [Maark](https://www.maark.ai). (This project was named Astro SEO Launch Kit before.)

> No fluff, no myths. Every rule is fact-checked against current Google, Astro, and web.dev guidance — we explicitly *exclude* dead advice (keyword meta tags, `rel=next/prev`, FID-era tips, keyword density). INP, not FID. astro:assets, not bare `<img>`.

---

## Why this exists

You finish a site, deploy it… and quietly ship it with a broken canonical, a `localhost` sitemap, no Open Graph image, a soft 404, and zero security headers. This kit catches all of that — **automatically where possible, with a guided checklist for the rest** — so launches are boring and search-ready.

## What's in the box

| Piece | What it does |
|---|---|
| 📋 **[`CHECKLIST.md`](./CHECKLIST.md)** | The scannable 214-point launch checklist, grouped & severity-tiered. |
| 📚 **[`docs/RULES.md`](./docs/RULES.md)** | The full reference — *why* each rule matters + the exact Astro fix. |
| 🤖 **[`audit/`](./audit/)** | A zero-config CLI that crawls a live URL and auto-verifies **129 checks**. |
| 🖥️ **[`dashboard/`](./dashboard/)** | A small login dashboard that runs the audit in the browser, with pass/fail. |
| 🧠 **[`.claude/skills/seo-launch-audit/`](./.claude/skills/seo-launch-audit/SKILL.md)** | A Claude skill so an AI agent can run the whole checklist and fix your code. |
| 🗃️ **[`seo-rules.json`](./seo-rules.json)** | The machine-readable source of truth — build your own tooling on it. |

**214 rules** across 11 areas · **49 critical** · 101 high · 49 medium · 15 low · **191 automatable** · 19 Astro-only.

<sub>Foundations · Crawlability · Metadata & Social · Structured Data · Performance & Core Web Vitals · Images · URLs/Redirects/i18n · Accessibility · Platform & Deployment · Analytics/Monitoring/Trust · Anti-Patterns</sub>

---

## Quick start

### 1) Audit a live site (CLI)

```bash
# from a clone of this repo
npm install
node audit/cli.mjs https://your-site.com --json --html

# real Core Web Vitals (LCP/INP/CLS) via PageSpeed Insights:
node audit/cli.mjs https://your-site.com --psi-key=YOUR_PAGESPEED_KEY
```

> **Audit the built site.** Run `astro build && astro preview` (or use a preview-deploy URL). Many checks — sitemap, hashed-asset caching, prerendered HTML — only exist in the production build, not `astro dev`.

You get a colored terminal report, plus optional `reports/<host>-seo.json` and a self-contained `reports/<host>-seo.html`. The report ends with what the audit covered, the faults to fix first, and the score:

```
Coverage
  Stack: Next.js (Astro-only rules are skipped)
  Pages audited in depth: 6 (from sitemap)
  Sitemap URLs checked: 76 of 76
  JavaScript rendering: 6 page(s) compared in a browser

Fix these first (2)
  1. ✗ critical  404 pages return HTTP 404/410, not a soft 404
      A URL that does not exist returned HTTP 200 (soft 404). Unknown URLs must return status 404.
  2. ✗ high  Sitemap lists only canonical, indexable, live URLs
      2 of 76 sitemap URLs checked cannot be indexed as listed: 2 canonical points to another URL.

────────────────────────────────────────────────────────
  90/100   74 pass  3 fail  15 warn  98 manual  20 skip   (214 checks)
────────────────────────────────────────────────────────
```

> Run the auditor from a clone of this repo (`node audit/cli.mjs`). It is not on npm; `astro-seo-audit` on npm is a different tool.

### 2) Audit from a browser (dashboard)

```bash
cd dashboard
cp .env.example .env        # set DASHBOARD_PASSWORD + SESSION_SECRET
npm run build && npm start   # http://localhost:4321
```

Log in, paste a URL, and get a live pass/fail breakdown with a score ring and "how to fix" for every item. Deploy it next to your site (see [Deploying the dashboard](#deploying-the-dashboard)).

### 3) Let Claude Code do it (plugin)

Install the plugin once. No clone and no `npm install`: the auditor ships inside the plugin as one file.

```bash
claude plugin marketplace add nordicaseo/astro-seo-launch-kit
claude plugin install seo-launch-kit@maark
```

Inside a Claude Code session the same install is one line:

```
/plugin install seo-launch-kit --marketplace nordicaseo/astro-seo-launch-kit
```

Then open [Claude Code](https://claude.com/claude-code) in **your own project** and run:

```
/seo-launch-kit:audit https://your-site.com
```

or ask in plain words:

> "Audit my site's SEO and fix everything before launch."

Working inside a clone of this repo? The same skill loads by itself as `seo-launch-audit`.

The agent runs the auditor, triages by severity, **fixes the issues in your codebase**, verifies the manual items, and re-runs until the score is green. See [`SKILL.md`](./.claude/skills/seo-launch-audit/SKILL.md).

### Watch it work — live fix dashboard

While the agent fixes your site, it narrates into a zero-build live dashboard you can watch:

```bash
node audit/cli.mjs serve     # → http://localhost:4330
```

You'll see findings, fixes, and diffs stream in ("You have no XML sitemap — adding it…", "Sitemap added ✅"), with the **score climbing before → after** and a progress bar of issues addressed. The agent drives it with the `report` / `--session` commands (see the skill); you just keep the tab open.

---

## Any site: can Google and AI assistants read it?

Most sites that people build with AI tools have the same few faults, and none of them show in a browser. The auditor tests each one from the outside:

| Question | How the auditor answers it |
|---|---|
| **Is the content in the HTML, or only there after JavaScript?** | It fetches each sampled page as a crawler does and, when Chrome, Chromium, Edge or Brave is installed, opens the same page in a headless browser. Then it compares text, links, title, description, canonical and H1. A page that is empty without JavaScript **fails**: Google renders late, and the crawlers of ChatGPT, Claude and Perplexity do not run JavaScript. No browser? It still fails an empty app shell (`<div id="root"></div>`). |
| **Does robots.txt block a crawler?** | It applies the robots.txt rules per crawler, as the crawlers do: the group that names a crawler wins over `User-agent: *`. Googlebot and Bingbot blocked = fail. AI search crawlers blocked (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…) = warning. Only training crawlers blocked (GPTBot, ClaudeBot, Google-Extended) = your choice. |
| **Does a firewall or CDN refuse crawlers?** | It requests the homepage as a browser and as eight crawlers. A 403, 429 or challenge page for a crawler, while the browser gets 200, is reported. Bot protection at the CDN is invisible in robots.txt and in your code. |
| **Are pages noindex? Is the sitemap right?** | It reads every child sitemap and checks every URL (up to `--max-urls`, default 200) for status, redirect, `noindex`, canonical, robots.txt access and host. A sitemap that lists `localhost` or a preview domain fails. |
| **Is there a second copy of the site?** | It requests every other address the site can have: `http://`, the www or non-www twin, `/index.html`, a URL with a tracking parameter, and the other trailing-slash form. Each one must redirect to the main URL or name it as canonical. One result lists them all, with the redirect chain of each. |
| **Do missing pages return 404?** | It asks for a URL that cannot exist. A 200, or a redirect to a login page or the homepage, is a soft 404. |
| **Are the files real?** | A single-page app answers `/robots.txt`, `/sitemap.xml` and `/llms.txt` with its own HTML page and status 200. The auditor reads the content, so those do not pass. |

A site that the auditor cannot reach stops the audit with an error; it does not produce a report.

**Speed.** The auditor reads image file sizes and cache lifetimes itself. For Core Web Vitals it uses PageSpeed Insights (`--psi-key`, a free Google API key). Lighthouse measures the page in a real browser, so where both have an opinion (the LCP image, image dimensions, render-blocking requests) the Lighthouse result wins. Without a key, a finding the HTML cannot prove is a warning, not a failure.

## How the auditor works

It fetches your homepage, `robots.txt`, the sitemap(s), a sample of internal pages spread over the site's sections, and every sitemap URL up to a cap. Then it runs the checks and probes redirects (HTTP→HTTPS, www↔apex, trailing slash), the 404 status, crawler access, asset caching, security headers, structured data, and more. It only sends GET requests.

Every rule ends up as one of:

| Status | Meaning |
|---|---|
| ✅ `pass` | Verified correct. |
| ❌ `fail` | Verified broken — fix it. |
| ⚠️ `warn` | Likely an issue / outside best-practice range. |
| ◐ `manual` | Can't be checked over HTTP (build-time fact, content judgement, dashboard setting, or CWV without a PSI key) — **you verify it**, with guidance provided. |
| – `skip` | Not applicable to this site (e.g. no hreflang on a single-language site). |

**Score** weights severity (critical ×5, high ×3, medium ×2, low ×1); `warn` = half credit. `manual`/`skip` don't affect the score — they're your to-do list. Add `--psi-key` and ~17 Core Web Vitals / Lighthouse checks light up automatically.

### CLI options

```
node audit/cli.mjs <url> [options]
  --json[=file]    Write a JSON report (default reports/<host>-seo.json)
  --html[=file]    Write a self-contained HTML report
  --card[=file]    Write a share card (1200x675): an HTML file and, with Chrome installed, a PNG
  --out=dir        Report output directory (default ./reports)
  --max=N          Pages to audit in depth (default 6)
  --max-urls=N     Sitemap URLs to check for status/noindex/canonical (default 200, 0 = off)
  --no-render      Do not open pages in a headless browser (set CHROME_PATH to choose one)
  --no-bot-test    Do not request the homepage as Googlebot, GPTBot, ClaudeBot…
  --psi-key=KEY    PageSpeed Insights key for Core Web Vitals (or env PAGESPEED_API_KEY)
  --fail-on=LEVEL  Exit non-zero if a check at/above LEVEL fails:
                     critical (default) | high | warn | none
  --only=section   Print one section (e.g. crawlability)
  --quiet          Summary line only
```

### Share the result

`--card` writes one picture of the audit, sized for a post: the site, the score, and the eight checks that decide if Google and AI assistants can read it.

```bash
node audit/cli.mjs https://your-site.com --card
# reports/your-site.com-seo-card.png  (and .html)
```

### Use it in CI (GitHub Action)

Block a deploy on SEO faults. Add one step after your site is deployed (a preview URL works):

```yaml
# .github/workflows/seo.yml
- uses: nordicaseo/astro-seo-launch-kit@v2
  with:
    url: ${{ steps.deploy.outputs.preview-url }}   # or your production URL
    fail-on: high        # critical (default), high, warn or none
```

The job fails when a check at or above `fail-on` fails. The run page shows a summary: the score, the totals and the faults to fix first.

| Input | Default | What it does |
|---|---|---|
| `url` | (required) | The URL of the built site. |
| `fail-on` | `critical` | The lowest level that fails the job: `critical`, `high`, `warn` or `none`. |
| `max-urls` | auditor default | How many sitemap URLs to check. |
| `only` | all sections | Check one section, for example `crawlability`. |
| `render` | `true` | `false` skips the check that opens pages in a browser. |
| `bot-test` | `true` | `false` skips the requests made as Googlebot, GPTBot and other crawlers. |
| `psi-key` | none | A PageSpeed Insights API key, from a secret, for real Core Web Vitals. |

Outputs: `score`, `failed`, `warnings` and `report` (the path of the JSON report). It needs Node.js 18.18 or later; GitHub-hosted runners have it.

Other CI systems can run the CLI from a clone:

```bash
node audit/cli.mjs "$PREVIEW_URL" --fail-on=high --json
```

---

## Deploying the dashboard

The dashboard is a server-rendered Astro app. It ships with the Node adapter for local/self-host. To deploy:

- **Cloudflare Pages:** `npm i @astrojs/cloudflare`, then in `dashboard/astro.config.mjs` swap the adapter to `cloudflare()`. Set `DASHBOARD_PASSWORD` and `SESSION_SECRET` as environment variables.
- **Vercel:** `npm i @astrojs/vercel`, swap the adapter to `vercel()`. Set the same env vars in Project Settings.

Login uses a single shared password and a signed, HttpOnly session cookie. The dashboard sets `noindex` on itself. Set a strong `SESSION_SECRET` (`node -e "console.log(crypto.randomBytes(32).toString('hex'))"`).

---

## Build your own tooling

`seo-rules.json` is plain data — `{ sections, rules }`, each rule carrying `id`, `severity`, `stage`, `check_type`, `what`, `why`, `fix`, `how_to_check`, `sources`. Some rules also carry `fix_plain` and `title_plain` (stack-neutral text) and `astro_only`. Import it anywhere.

The checklist and the auditor's rule data are **generated** from it:

```bash
npm run build   # regenerates CHECKLIST.md, docs/RULES.md, audit/lib/rules-data.mjs, and the plugin
```

So `seo-rules.json` is the only thing to edit when rules change. The plugin's bundled auditor and both skill files are generated too (`npm run build:plugin`); `npm test` fails when they are stale.

---

## Repo layout

```
astro-seo-launch-kit/
├── seo-rules.json              # ← source of truth (214 rules)
├── CHECKLIST.md                # generated: scannable checklist
├── docs/RULES.md               # generated: full reference
├── scripts/build-checklist.mjs # generator
├── audit/                      # CLI + audit engine (shared by the dashboard)
│   ├── cli.mjs
│   ├── lib/{crawl,checks,robots,bots,render,framework,psi,runner,report-html,dom,util}.mjs
│   └── test/                   # fake sites + tests (npm test)
├── dashboard/                  # Astro SSR login dashboard
├── plugin/                     # the Claude Code plugin (generated: bundled auditor + skill)
├── .claude-plugin/marketplace.json   # lets Claude Code install the plugin from this repo
├── action.yml + action/run.mjs # the GitHub Action (runs the bundled auditor)
├── scripts/skill.template.md   # ← the one skill text; build writes both skill files from it
└── .claude/skills/seo-launch-audit/SKILL.md   # generated: the skill for work inside a clone
```

## After the audit, build a topical map

This kit tells you if search engines and AI assistants can read your site. It does not tell you what to publish. A site can pass every check here and still get no traffic, because none of its pages answers a search that people make.

A topical map is the plan for that. You start from the searches people make in your field. You group the searches that Google answers with the same pages, and you give each group one page. Related pages link to each other under one hub. What you get is a list of pages to write, in order, each with one job.

Without a map, a new site collects blog posts that compete with each other and product pages that match no search.

[Maark](https://www.maark.ai) builds the map from live search data and turns it into the work plan: the pages to write, the pages to fix and the links between them.

## About the author

Tryggvi Rafn Sigurbjarnarson built this kit. He has worked in SEO since 2007. He founded the SEO agency Nordica Marketing, and then [Maark](https://www.maark.ai), the platform the agency does its client work in.

He writes about SEO and AI search on X at [@ecomtryggvi](https://x.com/ecomtryggvi). More about him is on [maark.ai/about/tryggvi-rafn](https://www.maark.ai/about/tryggvi-rafn).

## Credits & license

Made by [Maark](https://www.maark.ai). The rule set was researched and adversarially fact-checked against Astro docs, Google Search Central, web.dev, Cloudflare, and Vercel documentation. MIT licensed — use it, fork it, ship it.
