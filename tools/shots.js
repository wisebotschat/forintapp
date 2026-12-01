/* Screenshoty kľúčových obrazoviek (tmavý + svetlý režim) pre vizuálnu kontrolu.
   Použitie: node tools/shots.js [výstupný priečinok]   (predvolene <tmp>/ws-shots) */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { serve, launch } = require("./lib");
const OUT = process.argv[2] || path.join(os.tmpdir(), "ws-shots");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const srv = await serve();
  const BASE = srv.url;
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
  const list = [];
  const shot = async (name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}/${name}.png` }); list.push(name); };
  const go = async (hash) => { await page.evaluate(() => window.UI && UI.closeModal()).catch(() => {}); await page.goto(BASE + "/#" + hash, { waitUntil: "load" }); await page.waitForTimeout(350); };
  const scrollTo = async (sel) => page.evaluate((s) => { const el = document.querySelector(s); if (el) el.scrollIntoView({ block: "start" }); }, sel);

  // realistický progres: 6 hotových tém, meno, séria
  await go("/home");
  await page.evaluate(() => {
    WS.resetAll();
    WS.allTopics().slice(0, 6).forEach((x) => WS.setDone(x.t.id, true));
    WS.setQuizBest("m01-t01", 3); WS.setQuizBest("m01-t02", 2);
    WS.setName("Adam");
  });

  for (const theme of ["dark", "light"]) {
    await go("/home");
    await page.evaluate((t) => WS.setTheme(t), theme);
    const p = theme === "dark" ? "D" : "L";

    await go("/home"); await shot(`${p}01-domov`);
    await go("/course"); await shot(`${p}02-kurz`);
    await go("/module/m03"); await shot(`${p}03-modul`);
    await go("/topic/m03-t03"); await shot(`${p}04-tema-zaciatok`);
    if (theme === "dark") {
      await scrollTo(".box.ex"); await shot(`${p}05-tema-priklad`);
      await scrollTo(".region"); await shot(`${p}06-tema-region`);
      await page.evaluate(() => { const d = document.querySelector("details.deep"); if (d) { d.open = true; d.scrollIntoView({ block: "start" }); } });
      await shot(`${p}07-tema-do-hlbky`);
      await page.evaluate(() => { ["q-0-o-0", "q-1-o-1", "q-2-o-2"].forEach((id) => { const b = document.getElementById(id); if (b) b.click(); }); });
      await scrollTo(".quiz-q"); await shot(`${p}08-tema-kviz`);
      await scrollTo(".aibox"); await shot(`${p}09-tema-ai-poznamky`);
      await go("/tests"); await shot(`${p}10-testy`);
      await go("/test/module/m01");
      await page.evaluate(() => { const o = document.querySelector(".opt"); if (o) o.click(); }); await shot(`${p}11-test-otazka`);
      for (let i = 0; i < 12; i++) {
        await page.evaluate(() => { const o = document.querySelectorAll(".opt")[1]; if (o) o.click(); const n = document.getElementById("nextbtn"); if (n) n.click(); });
        await page.waitForTimeout(80);
      }
      await shot(`${p}12-test-vysledok`);
      await go("/tools"); await shot(`${p}13-nastroje`);
      await go("/glossary"); await shot(`${p}14-slovnik`);
      await page.evaluate(() => R.showTerm("Inflácia")); await shot(`${p}15-pojem-modal`);
      await go("/calc/compound"); await shot(`${p}16-kalkulacka`);
      await go("/cards"); await page.evaluate(() => Tools.cardsStart(true)); await page.evaluate(() => Tools.cardFlip()); await shot(`${p}17-karticka`);
      await go("/badges"); await shot(`${p}18-odznaky`);
      await go("/settings"); await shot(`${p}19-nastavenia`);
    } else {
      await scrollTo(".box.ex"); await shot(`${p}05-tema-priklad`);
      await go("/tests"); await shot(`${p}10-testy`);
      await go("/calc/mortgage"); await shot(`${p}16-hypoteka`);
      await go("/settings"); await shot(`${p}19-nastavenia`);
    }
  }
  await page.evaluate(() => WS.resetAll());
  console.log("screenshotov:", list.length, "→", OUT, "\n" + list.join(", "));
  await browser.close(); await srv.close();
})();
