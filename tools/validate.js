/* Validátor obsahu appky WallStreet.
   Použitie: node tools/validate.js
   Chyby (✗) = treba opraviť, varovania (!) = posúdiť. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const REPO = process.env.WS_REPO || path.resolve(__dirname, "..");
const D = path.join(REPO, "data");
const errors = [], warns = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);

const modFiles = fs.readdirSync(D).filter((f) => /^m\d+\.js$/.test(f)).sort();
const ctx = { window: {} };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of [...modFiles, "glossary.js", "finaltest.js"]) {
  try { vm.runInContext(fs.readFileSync(path.join(D, f), "utf8"), ctx, { filename: f }); }
  catch (e) { err(`${f}: nedá sa načítať — ${e.message}`); }
}
const A = ctx.APP_DATA || { modules: [], glossary: [], finalTest: [] };
const mods = A.modules.slice().sort((a, b) => a.order - b.order);
const gl = A.glossary || [], ft = A.finalTest || [];

/* moduly */
if (mods.length !== modFiles.length) err(`modulov ${mods.length}, súborov m*.js ${modFiles.length}`);
mods.forEach((m, i) => {
  if (m.order !== i + 1) err(`${m.id}: order ${m.order}, čakal som ${i + 1} (poradie nie je súvislé)`);
  for (const k of ["id", "title", "icon", "desc"]) if (!m[k]) err(`${m.id || "?"}: modul nemá ${k}`);
  if (!Array.isArray(m.topics) || !m.topics.length) err(`${m.id}: modul nemá témy`);
});

/* slovník */
const gset = new Map();
gl.forEach((g, i) => {
  if (!g.t || !g.d) err(`slovník #${i}: chýba t alebo d`);
  const k = String(g.t).toLowerCase();
  if (gset.has(k)) err(`slovník: duplicitný pojem „${g.t}"`);
  gset.set(k, g);
});

/* odkazy [[…]] */
const linkRe = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
function checkLinks(where, s) {
  if (typeof s !== "string") return;
  let m;
  while ((m = linkRe.exec(s))) {
    const target = (m[2] || m[1]).trim().toLowerCase();
    if (!gset.has(target)) err(`${where}: odkaz na neexistujúci pojem „${m[2] || m[1]}"`);
  }
}

/* témy */
const ids = new Set();
let words = 0, topics = 0;
const wc = (s) => (String(s || "").match(/\S+/g) || []).length;
for (const m of mods) {
  m.topics.forEach((t, i) => {
    topics++;
    const W = `${t.id || m.id + "#" + i}`;
    if (!t.id || !/^m\d{2}-t\d{2}$/.test(t.id)) err(`${W}: zlé id`);
    if (ids.has(t.id)) err(`${W}: duplicitné id`);
    ids.add(t.id);
    if (t.id && !t.id.startsWith(m.id + "-")) err(`${W}: id nepatrí modulu ${m.id}`);
    for (const k of ["title", "sum"]) if (!t[k]) err(`${W}: chýba ${k}`);
    if (!(t.minutes > 0)) err(`${W}: chýba minutes`);
    const b = t.blocks || [];
    if (!b.length) err(`${W}: žiadne bloky`);
    const known = ["p", "h", "list", "ex", "region", "note", "warn", "deep"];
    b.forEach((x, j) => {
      if (!known.includes(x.t)) err(`${W}: blok #${j} neznámy typ ${x.t}`);
      if (["p", "h", "note", "warn"].includes(x.t) && !x.x) err(`${W}: blok #${j} (${x.t}) bez textu`);
      if (x.t === "list" && !(Array.isArray(x.items) && x.items.length)) err(`${W}: list #${j} bez položiek`);
      if (x.t === "ex" && !x.x) err(`${W}: ex #${j} bez textu`);
      if (x.t === "region" && !(x.sk || x.eu || x.us)) err(`${W}: region #${j} prázdny`);
      if (x.t === "deep" && !x.x) err(`${W}: deep bez textu`);
      for (const s of [x.x, x.title, x.sk, x.eu, x.us, ...(x.items || [])]) { checkLinks(W, s); words += wc(s); }
    });
    if (!b.some((x) => x.t === "ex")) err(`${W}: chýba ex (reálny príklad)`);
    const deep = b.filter((x) => x.t === "deep").length;
    if (deep !== 1) err(`${W}: deep blokov ${deep}, má byť 1`);
    const q = t.quiz || [];
    if (q.length !== 3) err(`${W}: kvíz ${q.length}, má byť 3`);
    q.forEach((x, j) => {
      if (!x.q || !Array.isArray(x.a) || x.a.length !== 3 || ![0, 1, 2].includes(x.c) || !x.why) err(`${W}: kvíz #${j} neúplný`);
    });
    const f = t.faq || [];
    if (f.length < 3 || f.length > 5) warn(`${W}: FAQ ${f.length} (odporúčané 3–4)`);
    f.forEach((x, j) => { if (!x.q || !x.a) err(`${W}: FAQ #${j} neúplné`); checkLinks(W + " FAQ", x.a); });
    const c = t.cards || [];
    if (c.length < 2 || c.length > 3) warn(`${W}: kartičiek ${c.length} (odporúčané 2–3)`);
    c.forEach((x, j) => { if (!x.f || !x.b) err(`${W}: kartička #${j} neúplná`); });
    checkLinks(W + " sum", t.sum);
  });
}
gl.forEach((g) => checkLinks(`slovník „${g.t}"`, g.d));

/* záverečný test */
ft.forEach((x, i) => {
  if (!x.q || !Array.isArray(x.a) || x.a.length !== 3 || ![0, 1, 2].includes(x.c) || !x.why) err(`záverečný test #${i + 1}: neúplná otázka`);
  if (!x.ref || !ids.has(x.ref)) err(`záverečný test #${i + 1}: ref „${x.ref}" neexistuje`);
});

/* index.html + sw.js */
const idx = fs.readFileSync(path.join(REPO, "index.html"), "utf8");
const sw = fs.readFileSync(path.join(REPO, "sw.js"), "utf8");
for (const f of [...modFiles, "glossary.js", "finaltest.js"]) {
  if (!idx.includes(`src="data/${f}"`)) err(`index.html nenačítava data/${f}`);
  if (!sw.includes(`"./data/${f}"`)) err(`sw.js ASSETS neobsahuje ./data/${f}`);
}

console.log(`Moduly ${mods.length} · témy ${topics} · slov v blokoch ${words.toLocaleString("sk")} · pojmy ${gl.length} · záverečný test ${ft.length}`);
console.log(`CHYBY (${errors.length})`); errors.forEach((e) => console.log("  ✗", e));
console.log(`VAROVANIA (${warns.length})`); warns.forEach((w) => console.log("  !", w));
process.exit(errors.length ? 1 : 0);
