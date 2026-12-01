/* Smoke test: každá obrazovka sa vykreslí bez JS chyby, v tmavom aj svetlom režime.
   Použitie: node tools/smoke.js */
const { serve, launch, routes } = require("./lib");

(async () => {
  const srv = await serve();
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const problems = [];
  page.on("pageerror", (e) => problems.push(`JS chyba: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error" && !/favicon|serviceWorker|sw\.js/i.test(m.text())) problems.push(`console: ${m.text()}`); });

  await page.goto(srv.url + "/#/home", { waitUntil: "load" });
  const list = await routes(page);
  let n = 0;
  for (const theme of ["dark", "light"]) {
    await page.evaluate((t) => WS.setTheme(t), theme);
    for (const r of list) {
      const before = problems.length;
      await page.goto(srv.url + "/#" + r, { waitUntil: "load" });
      await page.waitForTimeout(60);
      const len = await page.evaluate(() => document.getElementById("view").innerText.trim().length);
      if (len < 40) problems.push(`${theme} ${r}: prázdna obrazovka (${len} znakov)`);
      for (let i = before; i < problems.length; i++) problems[i] = `${theme} ${r} → ${problems[i]}`;
      n++;
    }
  }
  // klik na každý pojem v jednej téme otvorí okno s definíciou
  await page.goto(srv.url + "/#/topic/m01-t01", { waitUntil: "load" });
  const missing = await page.evaluate(() => [...document.querySelectorAll(".term")].map((t) => t.dataset.term).filter((t) => !R.glossaryEntry(t)));
  missing.forEach((t) => problems.push(`pojem bez definície: ${t}`));
  await page.evaluate(() => WS.resetAll());
  await browser.close(); await srv.close();
  console.log(`Obrazoviek: ${n} (${list.length} trás × 2 režimy)`);
  console.log(`PROBLÉMY (${problems.length})`); problems.forEach((p) => console.log("  ✗", p));
  process.exit(problems.length ? 1 : 0);
})();
