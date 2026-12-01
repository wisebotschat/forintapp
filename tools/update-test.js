/* Test automatickej aktualizácie nainštalovanej appky (service worker):
   1) „stará" verzia sa nainštaluje a funguje offline, 2) po nasadení novej verzie
   stačí JEDNO spustenie, aby sa zobrazil nový obsah. Pracuje na dočasnej kópii repa.
   Použitie: node tools/update-test.js   (WS_TMP = priečinok pre dočasnú kópiu) */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { REPO, serve, launch } = require("./lib");

const MARK = "ZZSTARAVERZIA ";
const tmp = fs.mkdtempSync(path.join(process.env.WS_TMP || os.tmpdir(), "ws-update-"));
const skip = new Set([".git", "tools", "node_modules"]);
fs.cpSync(REPO, tmp, { recursive: true, filter: (src) => !skip.has(path.basename(src)) });

const f = (rel) => path.join(tmp, rel);
const m01 = fs.readFileSync(f("data/m01.js"), "utf8");
const sw = fs.readFileSync(f("sw.js"), "utf8");
const firstTitle = /title: "([^"]+)"/.exec(m01.slice(m01.indexOf("topics:")))[1];
fs.writeFileSync(f("data/m01.js"), m01.replace(`title: "${firstTitle}"`, `title: "${MARK}${firstTitle}"`));
fs.writeFileSync(f("sw.js"), sw.replace(/const VERSION = "[^"]+"/, 'const VERSION = "ws-OLD-TEST"'));

(async () => {
  const srv = await serve(tmp);
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const problems = [];
  const title = (p) => p.evaluate(() => WS.allTopics()[0].t.title);
  try {
    let page = await ctx.newPage();
    await page.goto(srv.url + "/#/course", { waitUntil: "load" });
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 10000 });
    if (!(await title(page)).startsWith(MARK)) problems.push("stará verzia sa nenačítala");

    await ctx.setOffline(true);
    await page.reload({ waitUntil: "load" });
    const offlineOk = await page.evaluate(() => document.getElementById("view").innerText.length > 100);
    if (!offlineOk) problems.push("offline sa appka nevykreslila");
    await ctx.setOffline(false);
    await page.close();

    // nasadenie novej verzie
    fs.writeFileSync(f("data/m01.js"), m01);
    fs.writeFileSync(f("sw.js"), sw);

    // jedno nové spustenie appky
    page = await ctx.newPage();
    await page.goto(srv.url + "/#/course", { waitUntil: "load" });
    try {
      await page.waitForFunction((mark) => window.WS && !WS.allTopics()[0].t.title.startsWith(mark), MARK, { timeout: 15000 });
    } catch (e) { problems.push("po jednom spustení sa nová verzia nezobrazila"); }
    const v = await page.evaluate(async () => (await caches.keys()).join(","));
    if (!v.includes(/const VERSION = "([^"]+)"/.exec(sw)[1])) problems.push(`v cache nie je nová verzia (${v})`);
    console.log(`Stará verzia offline: ${offlineOk ? "OK" : "CHYBA"} · cache po aktualizácii: ${v}`);
  } finally {
    await browser.close(); await srv.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  console.log(`PROBLÉMY (${problems.length})`); problems.forEach((p) => console.log("  ✗", p));
  process.exit(problems.length ? 1 : 0);
})();
