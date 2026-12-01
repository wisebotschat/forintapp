/* Test ovládania: priebeh testu a návrat na výsledky, ochrana pred zahodením testu,
   kalkulačky s desatinnou čiarkou, kartičky, hlásenia, okno pojmu, klávesnica.
   Použitie: node tools/flows-test.js */
const { serve, launch } = require("./lib");

(async () => {
  const srv = await serve();
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  const fail = (m) => errs.push(m);
  page.on("pageerror", (e) => fail("JS chyba: " + e.message));
  const go = async (h) => { await page.goto(srv.url + "/#" + h, { waitUntil: "load" }); await page.waitForTimeout(120); };
  const hash = () => page.evaluate(() => location.hash);
  const text = () => page.evaluate(() => document.getElementById("view").innerText);

  await go("/home");
  await page.evaluate(() => WS.resetAll());

  /* 1) kalkulačka hypotéky: 3,5 % s čiarkou */
  await go("/calc/mortgage");
  await page.fill("#m-rate", "3,5");
  await page.fill("#m-sum", "150 000");
  const pay = await page.evaluate(() => document.querySelector("#m-out .hero b").textContent);
  if (pay.replace(/\s/g, "") !== "751€") fail(`hypotéka 150 000 € / 3,5 % / 25 r.: čakal som 751 €, je ${pay}`);
  if (!/ /.test(pay)) fail("suma nemá nezalomiteľnú medzeru");
  await page.fill("#m-rate", "abc");
  const bad = await page.evaluate(() => document.getElementById("m-rate").classList.contains("bad") && /Skontroluj/.test(document.getElementById("m-out").innerText));
  if (!bad) fail("neplatný údaj v kalkulačke sa nezvýraznil");

  /* 2) modulový test z hubu → výsledok → Doštudovať → Späť → výsledok */
  await go("/tests");
  await page.click(".topicrow");
  await page.waitForTimeout(100);
  if ((await hash()) !== "#/test/module/m01") fail("test sa nespustil na vlastnej adrese: " + (await hash()));
  const navHidden = await page.evaluate(() => getComputedStyle(document.getElementById("bottomnav")).display === "none");
  if (!navHidden) fail("počas testu je viditeľná spodná navigácia");

  // ochrana: systémové Späť počas testu → zrušiť → test pokračuje na tej istej otázke
  await page.click(".opt");
  await page.click("#nextbtn");
  const qBefore = await page.evaluate(() => document.querySelector(".qcount").textContent);
  page.once("dialog", (d) => d.dismiss());
  await page.evaluate(() => history.back());
  await page.waitForTimeout(250);
  const qAfter = await page.evaluate(() => (document.querySelector(".qcount") || {}).textContent);
  if (qAfter !== qBefore) fail(`po zrušení odchodu z testu nie som na rovnakej otázke (${qBefore} → ${qAfter})`);

  // dokonči test (vždy prvá možnosť)
  for (let i = 0; i < 12; i++) {
    const done = await page.evaluate(() => { const o = document.querySelector(".opt"); if (!o) return true; o.click(); document.getElementById("nextbtn").click(); return false; });
    if (done) break;
    await page.waitForTimeout(30);
  }
  if ((await hash()) !== "#/test/result") fail("výsledok nie je na adrese #/test/result: " + (await hash()));
  const hasReview = /Rozbor chýb|Bez jedinej chyby/.test(await text());
  if (!hasReview) fail("na výsledku chýba rozbor");
  const chip = await page.$("a.chip");
  if (chip) {
    await chip.click(); await page.waitForTimeout(150);
    if (!(await hash()).startsWith("#/topic/")) fail("Doštudovať neotvorilo tému");
    await page.evaluate(() => history.back()); await page.waitForTimeout(200);
    if ((await hash()) !== "#/test/result" || !/Rozbor chýb/.test(await text())) fail("Späť z témy sa nevrátil na rozbor chýb");
  }
  await page.click(".appbar .back"); await page.waitForTimeout(150);
  if ((await hash()) !== "#/tests" || !/Záverečný test/.test(await text())) fail("tlačidlo ← na výsledku nefunguje");

  /* 3) okno pojmu sa zavrie pri zmene obrazovky */
  await go("/topic/m01-t01");
  await page.click(".term"); await page.waitForTimeout(80);
  await page.evaluate(() => { location.hash = "#/tools"; }); await page.waitForTimeout(150);
  if (await page.evaluate(() => !document.getElementById("modal").classList.contains("hidden"))) fail("okno pojmu ostalo otvorené po zmene obrazovky");

  /* 4) hlásenia v poradí: téma hotová → nový odznak */
  await go("/topic/m01-t01");
  const seen = [];
  await page.exposeFunction("__toast", (t) => seen.push(t));
  await page.evaluate(() => new MutationObserver(() => { const t = document.getElementById("toast"); if (!t.classList.contains("hidden")) window.__toast(t.textContent); }).observe(document.getElementById("toast"), { attributes: true, childList: true }));
  await page.click("#donebtn");
  await page.waitForTimeout(3400);
  const uniq = [...new Set(seen)];
  if (!uniq.some((t) => /Téma hotová/.test(t)) || !uniq.some((t) => /odznak/i.test(t))) fail("hlásenia: " + JSON.stringify(uniq));

  /* 5) kartičky: hodnotenie sa započíta hneď, ✕ funguje, skloňovanie */
  await page.evaluate(() => { WS.setDone("m01-t02", true); });
  await go("/cards");
  const due = await page.evaluate(() => document.getElementById("view").innerText);
  if (/\b[2-4] kartičiek|1 kartičiek|1 tém\b/.test(due)) fail("zlé skloňovanie: " + due.slice(0, 160));
  await page.evaluate(() => Tools.cardsStart(true)); await page.evaluate(() => Tools.cardFlip());
  await page.evaluate(() => Tools.cardRate(1));
  if ((await page.evaluate(() => WS.cardsReviewed())) !== 1) fail("ohodnotená kartička sa nezapočítala hneď");
  await page.click(".appbar .back"); await page.waitForTimeout(100);
  if (!/Kartičky/.test(await text()) || (await page.$(".fcard"))) fail("✕ v kartičkách nefunguje");

  /* 6) klávesnica: karta s onclick má role=button a Enter ju otvorí */
  await go("/tools");
  const role = await page.evaluate(() => { const c = document.querySelector(".card.tap"); return c && c.getAttribute("role") + "/" + c.getAttribute("tabindex"); });
  if (role !== "button/0") fail("klikateľná karta nie je dostupná z klávesnice: " + role);
  await page.focus(".card.tap"); await page.keyboard.press("Enter"); await page.waitForTimeout(120);
  if ((await hash()) !== "#/glossary") fail("Enter na karte neotvoril slovník: " + (await hash()));

  /* 7) Kurz: počet modulov podľa dát */
  await go("/course");
  const n = await page.evaluate(() => WS.modules().length);
  if (!(await text()).includes(`${n} modul`)) fail("počet modulov v Kurze nie je dynamický");

  await page.evaluate(() => WS.resetAll());
  await browser.close(); await srv.close();
  console.log(`PROBLÉMY (${errs.length})`); errs.forEach((e) => console.log("  ✗", e));
  process.exit(errs.length ? 1 : 0);
})();
