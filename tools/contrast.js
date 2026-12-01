/* Kontrast textu podľa WCAG AA (4,5 : 1, veľký text 3 : 1) na hlavných obrazovkách v oboch režimoch.
   Zohľadňuje priehľadnosť (opacity, rgba). Prvky na gradiente/obrázku len spočíta ako „neoverené".
   Použitie: node tools/contrast.js */
const { serve, launch } = require("./lib");

const SCREENS = [
  ["/home"], ["/course"], ["/module/m03"], ["/topic/m03-t03", "deep+quiz"], ["/badges"], ["/tests"],
  ["/test/module/m01", "answer"], ["/test/module/m01", "results"], ["/tools"], ["/glossary", "term"],
  ["/calc/compound"], ["/calc/mortgage"], ["/calc/inflation"], ["/cards", "flip"], ["/notes"], ["/settings"], ["/diploma"],
];

function audit() {
  const parse = (c) => {
    const m = /rgba?\(([^)]+)\)/.exec(c || "");
    if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const blend = (top, a, under) => ({ r: top.r * a + under.r * (1 - a), g: top.g * a + under.g * (1 - a), b: top.b * a + under.b * (1 - a) });
  const lum = (c) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const out = [], skipped = { grad: 0 };
  let checked = 0;
  const all = document.querySelectorAll("body *");
  for (const el of all) {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    if (!own || !/[\p{L}\p{N}]/u.test(own)) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (!r.width || !r.height || cs.visibility === "hidden" || cs.display === "none") continue;
    // reťaz predkov od koreňa po prvok
    const chain = [];
    for (let x = el; x && x.nodeType === 1; x = x.parentElement) chain.unshift(x);
    let bg = { r: 255, g: 255, b: 255 }, op = 1, grad = false;
    for (const x of chain) {
      const s = getComputedStyle(x);
      op *= parseFloat(s.opacity);
      if (s.backgroundImage && s.backgroundImage !== "none") grad = true;
      const c = parse(s.backgroundColor);
      if (c && c.a > 0) { bg = blend(c, c.a * op, bg); grad = s.backgroundImage !== "none"; }
    }
    if (op < 0.1 || el.closest(".hidden")) continue; // neviditeľný alebo práve sa skrývajúci prvok
    if (grad) { skipped.grad++; continue; }
    const fg = parse(cs.color);
    if (!fg) continue;
    const eff = blend(fg, fg.a * op, bg);
    const L1 = lum(eff), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
    const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    checked++;
    if (ratio < need) {
      const cls = (el.className && typeof el.className === "string") ? "." + el.className.trim().split(/\s+/).join(".") : "";
      out.push({ sel: el.tagName.toLowerCase() + cls, text: own.slice(0, 40), ratio: Math.round(ratio * 100) / 100, need });
    }
  }
  return { out, checked, skipped };
}

(async () => {
  const srv = await serve();
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(srv.url + "/#/home", { waitUntil: "load" });
  await page.evaluate(() => { WS.resetAll(); WS.allTopics().slice(0, 6).forEach((x) => WS.setDone(x.t.id, true)); });
  const fails = new Map();
  let checked = 0, grad = 0;
  for (const theme of ["dark", "light"]) {
    await page.evaluate((t) => WS.setTheme(t), theme);
    for (const [route, act] of SCREENS) {
      await page.goto(srv.url + "/#" + route, { waitUntil: "load" });
      await page.waitForTimeout(80);
      if (act === "deep+quiz") await page.evaluate(() => { document.querySelectorAll("details.deep").forEach((d) => (d.open = true)); ["q-0-o-0", "q-1-o-1", "q-2-o-2"].forEach((id) => { const b = document.getElementById(id); if (b) b.click(); }); });
      if (act === "answer") await page.evaluate(() => { const o = document.querySelector(".opt"); if (o) o.click(); });
      if (act === "results") for (let i = 0; i < 15; i++) await page.evaluate(() => { const o = document.querySelectorAll(".opt")[1]; if (o) o.click(); const n = document.getElementById("nextbtn"); if (n) n.click(); });
      if (act === "term") await page.evaluate(() => R.showTerm("Inflácia"));
      if (act === "flip") await page.evaluate(() => { Tools.cardsStart(true); Tools.cardFlip(); });
      await page.waitForTimeout(60);
      const r = await page.evaluate(audit);
      checked += r.checked; grad += r.skipped.grad;
      for (const f of r.out) {
        const k = `${theme} ${f.sel} ${f.ratio}`;
        if (!fails.has(k)) fails.set(k, `${theme.padEnd(5)} ${route}${act ? " [" + act + "]" : ""}  ${f.sel}  „${f.text}"  ${f.ratio} (treba ${f.need})`);
      }
      await page.evaluate(() => UI.closeModal());
    }
  }
  await page.evaluate(() => WS.resetAll());
  await browser.close(); await srv.close();
  console.log(`Overených textových prvkov: ${checked} · na gradiente (neoverené): ${grad}`);
  console.log(`POD AA (${fails.size})`); [...fails.values()].forEach((f) => console.log("  ✗", f));
  process.exit(fails.size ? 1 : 0);
})();
