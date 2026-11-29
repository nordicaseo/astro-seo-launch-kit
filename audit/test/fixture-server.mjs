// Small fake sites for the tests. Each one has one fault that a real
// self-built site often has. All of them listen on 127.0.0.1 on a free port.
import http from 'node:http';

const PATHS = ['/', '/pricing', '/about', '/contact', '/privacy', '/blog/hello', '/blog/second', '/docs/setup'];
const AI_BOT_UA = /GPTBot|ClaudeBot|Claude-SearchBot|PerplexityBot|OAI-SearchBot|ChatGPT-User/i;

// A client-rendered app: the HTML is an empty shell and the script builds the page.
const SHELL = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acme</title><script type="module" src="/assets/index-a1b2c3d4.js"></script></head><body><div id="root"></div></body></html>`;
const APP_JS = `
const text = 'Acme makes invoices with AI for small teams. Send, track and get paid faster. '.repeat(8);
document.title = 'Acme — AI invoices for small teams';
const d = document.createElement('meta'); d.name = 'description'; d.content = 'Acme makes invoices with AI for small teams.'; document.head.appendChild(d);
document.getElementById('root').innerHTML =
  '<nav><a href="/pricing">Pricing</a> <a href="/about">About</a> <a href="/contact">Contact</a> <a href="/privacy">Privacy</a></nav>' +
  '<main><h1>Invoices that write themselves</h1><p>' + text + '</p></main>';
`;

function page(base, path, { noindex = false } = {}) {
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Acme ${path === '/' ? 'home' : path.slice(1)} page</title>
<meta name="description" content="Acme makes invoices with AI for small teams. Send, track and get paid faster with one simple tool that works. Page ${path}.">
<link rel="canonical" href="${base}${path}">${noindex ? '<meta name="robots" content="noindex">' : ''}
</head><body><header><nav><a href="/">Home</a> <a href="/pricing">Pricing</a> <a href="/blog/hello">Blog</a> <a href="/about">About</a> <a href="/contact">Contact</a> <a href="/privacy">Privacy</a></nav></header>
<main><h1>Acme ${path}</h1><p>${'Acme makes invoices with AI for small teams. '.repeat(12)}</p></main><footer>Acme</footer></body></html>`;
}

const sitemapXml = (base, paths = PATHS) =>
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${base}${p}</loc></url>`).join('')}</urlset>`;

const ROBOTS = {
  clean: (base) => `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
  // Named groups: `*` allows all, but Googlebot and the AI crawlers are blocked by name.
  botblock: (base) => `User-agent: Googlebot\nDisallow: /\n\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: PerplexityBot\nUser-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
  // Only the model-training crawlers are blocked: a valid choice.
  trainingonly: (base) => `User-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
};

/**
 * mode:
 *   clean        a correct server-rendered site
 *   spa          a client-rendered app shell; every URL returns the shell with 200
 *   botblock     robots.txt blocks Googlebot + AI crawlers by name; 2 sitemap pages are noindex
 *   trainingonly robots.txt blocks only the AI training crawlers
 *   firewall     the server answers AI crawler user agents with 403
 *   wronghost    the sitemap lists URLs on another host
 */
export function startSite(mode) {
  const hits = [];
  const server = http.createServer((req, res) => {
    const base = `http://${req.headers.host}`;
    const path = new URL(req.url, base).pathname;
    hits.push({ path, ua: req.headers['user-agent'] || '' });
    const send = (status, type, body) => { res.writeHead(status, { 'content-type': type }); res.end(body); };

    if (mode === 'spa') {
      if (path.startsWith('/assets/')) return send(200, 'text/javascript', APP_JS);
      return send(200, 'text/html; charset=utf-8', SHELL);
    }
    if (mode === 'firewall' && AI_BOT_UA.test(req.headers['user-agent'] || '')) {
      return send(403, 'text/html', '<html><body><h1>Access denied</h1></body></html>');
    }
    if (path === '/robots.txt') return send(200, 'text/plain', (ROBOTS[mode] || ROBOTS.clean)(base));
    if (path === '/sitemap.xml') return send(200, 'application/xml', sitemapXml(mode === 'wronghost' ? 'https://my-app-preview.example.invalid' : base));
    if (path === '/llms.txt' && mode === 'clean') return send(200, 'text/plain', '# Acme\n\n- [Pricing](/pricing)\n');
    if (!PATHS.includes(path)) return send(404, 'text/html', '<html><body><h1>Not found</h1></body></html>');
    const noindex = mode === 'botblock' && (path === '/blog/second' || path === '/docs/setup');
    return send(200, 'text/html; charset=utf-8', page(base, path, { noindex }));
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const url = `http://127.0.0.1:${server.address().port}`;
      resolve({ url, hits, close: () => new Promise((r) => server.close(r)) });
    });
  });
}
