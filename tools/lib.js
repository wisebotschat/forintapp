/* Spoločné pomôcky pre testy appky: Playwright + malý statický server. */
const http = require("http");
const fs = require("fs");
const path = require("path");

const REPO = process.env.WS_REPO || path.resolve(__dirname, "..");
const CHROMIUM = process.env.WS_CHROMIUM || "/opt/pw-browsers/chromium";

function playwright() {
  for (const m of ["playwright-core", "playwright", "/opt/node22/lib/node_modules/playwright"]) {
    try { return require(m); } catch (e) { /* skúsi ďalší */ }
  }
  throw new Error("Playwright sa nenašiel (npm i playwright-core)");
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".md": "text/plain; charset=utf-8" };

/* statický server nad priečinkom; vráti { url, close } */
function serve(dir = REPO, port = 0) {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (p.endsWith("/")) p += "index.html";
      const file = path.join(dir, p);
      if (!file.startsWith(path.resolve(dir))) { res.writeHead(403); return res.end(); }
      fs.readFile(file, (e, buf) => {
        if (e) { res.writeHead(404); return res.end("404"); }
        res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
        res.end(buf);
      });
    });
    srv.listen(port, "127.0.0.1", () => resolve({ url: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((r) => srv.close(r)) }));
  });
}

async function launch() {
  const { chromium } = playwright();
  return chromium.launch({ executablePath: CHROMIUM, headless: true });
}

/* všetky trasy appky (zo samotných dát) */
async function routes(page) {
  return page.evaluate(() => {
    const r = ["/home", "/course", "/badges", "/tests", "/test/final", "/test/review", "/diploma", "/tools", "/glossary",
      "/calc/compound", "/calc/mortgage", "/calc/inflation", "/cards", "/notes", "/settings"];
    WS.modules().forEach((m) => { r.push("/module/" + m.id); r.push("/test/module/" + m.id); });
    WS.allTopics().forEach((x) => r.push("/topic/" + x.t.id));
    return r;
  });
}

module.exports = { REPO, serve, launch, routes, playwright };
