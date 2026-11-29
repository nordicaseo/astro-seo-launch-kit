// Detects what a site is built with, from its HTML and response headers.
// The audit uses this to skip Astro-only rules on other stacks and to show fix
// text that fits the site.

const has = (re, s) => re.test(s || '');

export function detectFramework(page) {
  const html = page?.html || '';
  const h = page?.headers || {};
  const powered = `${h['x-powered-by'] || ''} ${h['server'] || ''}`;
  const generator = (html.match(/<meta[^>]+name=["']generator["'][^>]*content=["']([^"']+)/i) || [])[1] || '';

  if (has(/astro/i, generator) || has(/\/_astro\/|astro-island|data-astro-/i, html)) return { id: 'astro', name: 'Astro' };
  if (has(/next\.js/i, powered) || has(/\/_next\/static\/|__NEXT_DATA__|self\.__next_f/i, html)) return { id: 'next', name: 'Next.js' };
  if (has(/\/_nuxt\/|__NUXT__|id=["']__nuxt["']/i, html)) return { id: 'nuxt', name: 'Nuxt' };
  if (has(/\/_app\/immutable\/|__sveltekit/i, html)) return { id: 'sveltekit', name: 'SvelteKit' };
  if (has(/__remixContext|__reactRouterContext/i, html)) return { id: 'remix', name: 'React Router / Remix' };
  if (has(/gatsby/i, generator) || has(/id=["']___gatsby["']/i, html)) return { id: 'gatsby', name: 'Gatsby' };
  if (has(/wordpress/i, generator) || has(/\/wp-content\/|\/wp-includes\//i, html)) return { id: 'wordpress', name: 'WordPress' };
  if (has(/webflow/i, generator) || has(/data-wf-site=/i, html)) return { id: 'webflow', name: 'Webflow' };
  if (has(/framer/i, generator) || has(/framerusercontent\.com/i, html)) return { id: 'framer', name: 'Framer' };
  if (has(/shopify/i, powered) || has(/cdn\.shopify\.com/i, html)) return { id: 'shopify', name: 'Shopify' };
  // A client-rendered single-page app: a mount node plus a module script, the
  // output of Vite, Create React App and most AI app builders.
  if (has(/<div[^>]+id=["'](root|app)["'][^>]*>\s*<\/div>/i, html) || has(/\/assets\/index-[\w-]+\.js|lovable|gptengineer/i, html)) {
    return { id: 'spa', name: 'a client-rendered app (Vite / React single-page app)' };
  }
  return { id: 'unknown', name: 'an unknown stack' };
}

// Extra, stack-specific fix text for the faults these stacks hit most.
// Keyed by rule id, then by framework id.
const HINTS = {
  'crawlability-content-in-initial-html': {
    spa: 'A single-page app sends an empty page and builds the content in the browser. Prerender the public pages to HTML at build time (for Vite: a static-site plugin such as vite-react-ssg or vike), or move the marketing pages to a framework that renders on the server (Next.js, Astro, React Router framework mode). Keep the logged-in app client-rendered if you like; only public pages need HTML.',
    next: 'In Next.js, a page is in the HTML only when it renders on the server. Fetch page data in a Server Component (or generateStaticParams for static pages), not in useEffect. A "use client" component still renders on the server, but data it loads after mount is not in the HTML.',
  },
  'crawlability-sitemap-present-and-served': {
    spa: 'Add a real file at public/sitemap.xml that lists every public URL on your production domain, or generate it in your build step. Check that /sitemap.xml returns XML and not your app page.',
    next: 'Add app/sitemap.ts that returns every public URL with your production domain (Next.js serves it at /sitemap.xml).',
  },
  'crawlability-robots-references-sitemap': {
    spa: 'Add a real file at public/robots.txt with a line "Sitemap: https://your-domain.com/sitemap.xml".',
    next: 'Add app/robots.ts and return `sitemap: "https://your-domain.com/sitemap.xml"`.',
  },
  'foundations-robots-txt-200-text-plain': {
    spa: 'Your host answers /robots.txt with the app page. Add a real file at public/robots.txt so the host serves it before the catch-all route.',
    next: 'Add app/robots.ts (or public/robots.txt). Do not let a catch-all route or middleware answer /robots.txt.',
  },
  'crawlability-404-real-status': {
    spa: 'A catch-all rewrite to index.html answers every unknown URL with 200. Prerender the real pages and let the host return its 404 page for all other paths.',
    next: 'Call notFound() for unknown records and add app/not-found.tsx. Do not render a "not found" message with a 200 status.',
  },
  'foundations-custom-404-returns-404': {
    spa: 'A catch-all rewrite to index.html answers every unknown URL with 200. Prerender the real pages and let the host return its 404 page for all other paths.',
    next: 'Call notFound() for unknown records and add app/not-found.tsx. Do not render a "not found" message with a 200 status.',
  },
  'urls-self-referencing-canonical': {
    spa: 'One index.html means one <head> for all routes. Each public page needs its own canonical in the HTML the server sends, which needs prerendering or server rendering.',
    next: 'Set metadataBase in the root layout and `alternates: { canonical: "/path" }` in each page\'s metadata or generateMetadata.',
  },
  'foundations-site-config-production-url': {
    spa: 'Put <link rel="canonical" href="https://your-domain.com/"> in the HTML the server sends, with your real production domain.',
    next: 'Set `metadataBase: new URL("https://your-domain.com")` in the root layout metadata, and `alternates: { canonical: "/" }`.',
  },
  'metadata-meta-description': {
    spa: 'Tags set in the browser (react-helmet and similar) are not in the HTML most crawlers read. Prerender the public pages so each one ships its own description.',
    next: 'Export `metadata` (or generateMetadata) with a `description` from every page.',
  },
  'metadata-title-present-and-unique': {
    spa: 'One index.html gives every route the same title. Prerender the public pages so each one ships its own <title>.',
    next: 'Export `metadata` (or generateMetadata) with a `title` from every page. Use a title template in the root layout.',
  },
  'metadata-og-image': {
    spa: 'Social and chat apps do not run JavaScript. Put og:image in the HTML the server sends, with an absolute https URL.',
    next: 'Add opengraph-image.png (or opengraph-image.tsx) next to the page, or set `openGraph.images` in metadata.',
  },
  'metadata-og-core-properties': {
    spa: 'Social and chat apps do not run JavaScript. Put the og: tags in the HTML the server sends.',
    next: 'Set `openGraph: { title, description, url, siteName, type }` in metadata.',
  },
  'crawlability-no-accidental-noindex': {
    next: 'Look for `robots: { index: false }` in a layout\'s metadata (it applies to every page below it) and for an X-Robots-Tag header in next.config or middleware.',
  },
};

/** A stack-specific fix for this rule, or undefined. */
export function frameworkHint(ruleId, frameworkId) {
  return HINTS[ruleId]?.[frameworkId];
}
