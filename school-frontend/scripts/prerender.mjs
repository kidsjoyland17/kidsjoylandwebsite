/**
 * prerender.mjs — runs AFTER `vite build`.
 *
 * Opens the built site in a headless browser, waits for the public home page
 * (including data from your API) to render, and saves that finished HTML into
 * dist/index.html. Search engines and AI crawlers that do not run JavaScript
 * then see the real content. React still starts normally in the browser
 * (main.jsx is untouched), so the site behaves exactly as before.
 *
 * SAFE BY DESIGN: if a browser is not available (or anything fails) this script
 * prints a warning and exits 0 — the normal, un-prerendered build is kept.
 *
 * Optional env:
 *   CHROME_PATH      path to a Chrome/Chromium binary
 *   PRERENDER=0      skip prerendering entirely
 *   PRERENDER_WAIT   extra ms to wait after network idle (default 2500)
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2",
};

const skip = (msg) => {
  console.warn(`\n⚠️  Prerender skipped: ${msg}\n   The normal build is unchanged and still works.\n`);
  process.exit(0);
};

if (process.env.PRERENDER === "0") skip("PRERENDER=0");
if (!fs.existsSync(path.join(DIST, "index.html"))) skip("dist/index.html not found — run `vite build` first");

// ── tiny static server with SPA fallback ─────────────────────────────
const server = http.createServer((req, res) => {
  let file = path.join(DIST, decodeURIComponent(req.url.split("?")[0]));
  if (!file.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, "index.html");
  res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

let browser;
try {
  const { default: puppeteer } = await import("puppeteer-core");

  // Find a browser: CHROME_PATH → @sparticuz/chromium (works on Vercel/Linux CI) → common local paths
  let executablePath = process.env.CHROME_PATH;
  let args = ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage",
              "--disable-web-security"]; // build-time only: lets the page call your API from localhost
  if (!executablePath) {
    try {
      const chromium = (await import("@sparticuz/chromium")).default;
      executablePath = await chromium.executablePath();
      args = [...chromium.args, ...args];
    } catch {
      const candidates = [
        "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      ];
      executablePath = candidates.find((p) => fs.existsSync(p));
    }
  }
  if (!executablePath) skip("no Chrome/Chromium found (set CHROME_PATH to enable prerendering)");

  browser = await puppeteer.launch({ executablePath, args, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  page.on("pageerror", (e) => console.warn("   page error:", e.message));

  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0", timeout: 45000 });
  await page.waitForSelector("#home", { timeout: 15000 });
  await new Promise((r) => setTimeout(r, Number(process.env.PRERENDER_WAIT || 2500))); // let API data + animations settle

  // Take ONLY the rendered app markup (not the head, not injected dev state)
  const rootHtml = await page.evaluate(() => document.getElementById("root").innerHTML);

  if (!rootHtml || rootHtml.length < 2000) skip("rendered page looked empty — keeping the normal build");
  if (/tspin/.test(rootHtml) && !/id="testimonials"[^>]*>[\s\S]{200,}/.test(rootHtml)) {
    console.warn("   note: testimonials were still loading when captured (API slow/unreachable at build time).");
  }

  const indexPath = path.join(DIST, "index.html");
  const html = fs.readFileSync(indexPath, "utf8");
  const out = html.replace('<div id="root"></div>', `<div id="root">${rootHtml}</div>`);
  if (out === html) skip('could not find <div id="root"></div> in dist/index.html');

  fs.writeFileSync(indexPath, out);
  console.log(`✅ Prerendered home page → dist/index.html (${(rootHtml.length / 1024).toFixed(0)} KB of HTML)`);
} catch (err) {
  skip(err?.message || String(err));
} finally {
  await browser?.close().catch(() => {});
  server.close();
}
