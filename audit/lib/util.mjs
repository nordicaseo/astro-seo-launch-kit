// Low-level HTTP + URL utilities used by the crawler and checks.

export const UA =
  'Mozilla/5.0 (compatible; SEOLaunchKit/2.0; +https://github.com/nordicaseo/astro-seo-launch-kit)';

const DEFAULT_TIMEOUT = 15000;

// The user agent the crawl sends. It is the kit's own name by default. When a
// site refuses that name but serves a browser, the crawl switches to a browser
// user agent (see buildContext) and the report says so.
let currentUa = UA;
export function setUserAgent(ua) { currentUa = ua || UA; }
export function getUserAgent() { return currentUa; }

/** Lowercase a Headers object into a plain object. */
export function headerObj(headers) {
  const out = {};
  if (!headers) return out;
  for (const [k, v] of headers.entries()) out[k.toLowerCase()] = v;
  return out;
}

/**
 * Fetch a URL and return a normalized result that never throws.
 * { ok, status, url (final), headers, body, timeMs, redirected, error }
 */
export async function get(url, opts = {}) {
  const { method = 'GET', redirect = 'follow', timeout = DEFAULT_TIMEOUT, headers = {}, body } = opts;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method,
      redirect,
      signal: ctrl.signal,
      headers: { 'user-agent': currentUa, accept: '*/*', 'accept-encoding': 'br, gzip', ...headers },
      body,
    });
    const timeMs = Date.now() - start;
    const h = headerObj(res.headers);
    let text = '';
    if (method !== 'HEAD') {
      try { text = await res.text(); } catch { text = ''; }
    }
    return {
      ok: res.status >= 200 && res.status < 300,
      status: res.status,
      url: res.url || url,
      requestedUrl: url,
      headers: h,
      body: text,
      timeMs,
      redirected: res.redirected,
      location: h['location'],
      error: null,
    };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      url,
      requestedUrl: url,
      headers: {},
      body: '',
      timeMs: Date.now() - start,
      redirected: false,
      error: e?.name === 'AbortError' ? 'timeout' : e?.message || String(e),
    };
  } finally {
    clearTimeout(t);
  }
}

/**
 * Walk a redirect chain manually (redirect: 'manual'), capturing each hop.
 * Returns { chain: [{url, status, location}], final: <get result> }.
 */
export async function follow(url, { maxHops = 8, timeout = DEFAULT_TIMEOUT } = {}) {
  const chain = [];
  let current = url;
  for (let i = 0; i < maxHops; i++) {
    const res = await get(current, { redirect: 'manual', timeout });
    if (res.status >= 300 && res.status < 400 && res.location) {
      const next = abs(res.location, current);
      chain.push({ url: current, status: res.status, location: next });
      if (chain.some((c, idx) => idx < chain.length - 1 && c.url === next)) {
        return { chain, final: res, loop: true };
      }
      current = next;
      continue;
    }
    return { chain, final: res, loop: false };
  }
  return { chain, final: await get(current, { redirect: 'manual', timeout }), loop: chain.length >= maxHops };
}

/** Resolve a possibly-relative URL against a base. */
export function abs(href, base) {
  try { return new URL(href, base).href; } catch { return href; }
}

/** Ensure the input has a protocol; default to https. */
export function normalizeTarget(input) {
  let t = String(input || '').trim();
  if (!/^https?:\/\//i.test(t)) t = 'https://' + t;
  const u = new URL(t);
  return u;
}

/** Toggle the leading "www." on a hostname. */
export function toggleWww(host) {
  return host.startsWith('www.') ? host.slice(4) : 'www.' + host;
}

export function isPlatformDefaultDomain(host) {
  return /\.(pages\.dev|vercel\.app|netlify\.app|workers\.dev)$/i.test(host);
}

/**
 * A build asset with a content hash in its path: Astro (/_astro/), Next.js
 * (/_next/static/), Nuxt (/_nuxt/), SvelteKit (/_app/immutable/) and Vite
 * (/assets/name-hash.js).
 */
export const HASHED_ASSET =
  /\/(?:_astro|_next\/static|_nuxt|_app\/immutable)\/[^"'\s]+\.(?:js|mjs|css)(?:\?|$)|\/assets\/[^/"'\s]+[-.][A-Za-z0-9_-]{8,}\.(?:js|mjs|css)(?:\?|$)/;

export function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

/**
 * True when a response is an HTML page. A site with a catch-all route answers
 * every path (robots.txt, llms.txt, favicon.ico…) with its app shell and a 200,
 * so "status 200" alone does not prove that a file exists.
 */
export function looksLikeHtml(res) {
  if (!res) return false;
  if (/text\/html|application\/xhtml/i.test(res.headers?.['content-type'] || '')) return true;
  return /^\s*(<!doctype html|<html[\s>])/i.test((res.body || '').slice(0, 300));
}

/** A real, non-HTML file answered with a 2xx status. */
export function isRealFile(res) {
  return !!res && res.ok && !looksLikeHtml(res) && (res.body || '').trim().length > 0;
}

/** Run an async function over a list with a fixed number of parallel workers. */
export async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker));
  return out;
}

/** Same URL, ignoring a trailing slash, the hash and letter case. */
export function sameUrl(a, b) {
  const norm = (u) => {
    try {
      const x = new URL(u);
      return (x.origin + (x.pathname.replace(/\/+$/, '') || '/') + x.search).toLowerCase();
    } catch { return String(u || '').toLowerCase(); }
  };
  return norm(a) === norm(b);
}
