// Renders a page with JavaScript, so the auditor can compare the HTML a crawler
// receives with the page a person sees.
//
// It uses a Chrome-family browser that is already on the machine (Chrome,
// Chromium, Edge or Brave) in headless mode. There is no dependency to install.
// When no browser is found, or the runtime has no child processes (Cloudflare
// Workers, some serverless hosts), every function returns null and the checks
// fall back to the raw-HTML signals.
//
// Node built-ins are imported lazily so that importing this file never fails in
// a runtime that does not have them.
import { BROWSER_UA } from './bots.mjs';

const MAC = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
];
const LINUX = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'];
const WIN = [
  'Google\\Chrome\\Application\\chrome.exe',
  'Microsoft\\Edge\\Application\\msedge.exe',
  'BraveSoftware\\Brave-Browser\\Application\\brave.exe',
];

let cached; // undefined = not looked up yet, null = none found

/** Path of a usable browser, or null. Set CHROME_PATH to choose one. */
export async function findBrowser() {
  if (cached !== undefined) return cached;
  cached = null;
  try {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const exists = (p) => { try { fs.accessSync(p, fs.constants.X_OK); return true; } catch { return false; } };
    const env = process.env.CHROME_PATH;
    if (env && exists(env)) return (cached = env);

    const candidates = [];
    if (process.platform === 'darwin') {
      candidates.push(...MAC, ...MAC.map((p) => path.join(process.env.HOME || '', p)));
    } else if (process.platform === 'win32') {
      for (const base of [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]) {
        if (base) candidates.push(...WIN.map((p) => path.join(base, p)));
      }
    } else {
      for (const dir of (process.env.PATH || '').split(path.delimiter)) {
        if (dir) candidates.push(...LINUX.map((b) => path.join(dir, b)));
      }
    }
    cached = candidates.find(exists) || null;
  } catch {
    cached = null;
  }
  return cached;
}

/**
 * Take a PNG picture of a local HTML file with headless Chrome.
 * Returns true when the file was written, false when there is no browser.
 */
export async function screenshotFile(htmlPath, pngPath, { width = 1200, height = 675, scale = 2, timeout = 30000 } = {}) {
  const bin = await findBrowser();
  if (!bin) return false;
  let profile;
  let fs;
  try {
    fs = await import('node:fs/promises');
    const os = await import('node:os');
    const path = await import('node:path');
    const { pathToFileURL } = await import('node:url');
    const { execFile } = await import('node:child_process');
    profile = await fs.mkdtemp(path.join(os.tmpdir(), 'seo-audit-chrome-'));
    const args = [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
      '--hide-scrollbars', `--user-data-dir=${profile}`, `--window-size=${width},${height}`,
      `--force-device-scale-factor=${scale}`, '--virtual-time-budget=4000',
      `--screenshot=${path.resolve(pngPath)}`, pathToFileURL(path.resolve(htmlPath)).href,
    ];
    if (typeof process.getuid === 'function' && process.getuid() === 0) args.unshift('--no-sandbox');
    await new Promise((resolve) => execFile(bin, args, { timeout, windowsHide: true }, () => resolve()));
    return (await fs.stat(pngPath).catch(() => null))?.size > 0;
  } catch {
    return false;
  } finally {
    if (profile && fs) { try { await fs.rm(profile, { recursive: true, force: true }); } catch { /* temp dir cleanup */ } }
  }
}

/**
 * Load a URL in headless Chrome, let its JavaScript run, and return the final
 * DOM as an HTML string. Returns null when rendering is not possible.
 */
export async function renderUrl(url, { timeout = 30000, budget = 8000 } = {}) {
  const bin = await findBrowser();
  if (!bin) return null;
  let profile;
  let fs;
  try {
    fs = await import('node:fs/promises');
    const os = await import('node:os');
    const path = await import('node:path');
    const { execFile } = await import('node:child_process');
    profile = await fs.mkdtemp(path.join(os.tmpdir(), 'seo-audit-chrome-'));
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-background-networking',
      '--hide-scrollbars',
      '--mute-audio',
      `--user-data-dir=${profile}`,
      `--user-agent=${BROWSER_UA}`,
      `--virtual-time-budget=${budget}`,
      '--dump-dom',
      url,
    ];
    // Chrome refuses to start as root without this (common in CI containers).
    if (typeof process.getuid === 'function' && process.getuid() === 0) args.unshift('--no-sandbox');
    const html = await new Promise((resolve) => {
      execFile(bin, args, { timeout, maxBuffer: 64 * 1024 * 1024, windowsHide: true }, (err, stdout) => {
        resolve(stdout && stdout.length > 0 ? String(stdout) : null);
      });
    });
    return html;
  } catch {
    return null;
  } finally {
    if (profile && fs) { try { await fs.rm(profile, { recursive: true, force: true }); } catch { /* temp dir cleanup */ } }
  }
}
