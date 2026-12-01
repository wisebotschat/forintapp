/* Vloženie nových tém, pojmov a otázok záverečného testu do appky WallStreet.
   Použitie: node tools/insert_topics.js <plan.json> [--apply]
   plan.json = {
     newModule: { needed, id, title, icon, desc } | null,
     topics:    [ { id, targetModule, afterTopicId, jsObject | topic } ],   // poradie = poradie vkladania; topic = objekt témy
     newTerms:  [ { t, d } ],
     finalTest: [ { q, a, c, why, ref } ]
   }
   Témy sa vkladajú textovo (bez prepisovania súborov), každý objekt sa najprv overí parserom.
   Pri akejkoľvek chybe node --check sa všetky zmenené súbory vrátia do pôvodného stavu. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const REPO = process.env.WS_REPO || path.resolve(__dirname, "..");
const [, , inFile, flag] = process.argv;
const APPLY = flag === "--apply";
const plan = JSON.parse(fs.readFileSync(inFile, "utf8"));
const SEP = "    // ------------------------------------------------------------------";

const problems = [];
const files = {}; // relatívna cesta -> obsah (pracovná kópia)
const orig = {};
const read = (rel) => {
  if (!(rel in files)) {
    const full = path.join(REPO, rel);
    orig[rel] = fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
    files[rel] = orig[rel];
  }
  return files[rel];
};

/* téma ako objekt → JS v rovnakom formáte ako ostatné moduly */
const q = (s) => JSON.stringify(String(s));
function blockJs(b) {
  if (b.t === "list") return `        { t: "list", items: [\n${b.items.map((i) => "          " + q(i)).join(",\n")}\n        ] }`;
  if (b.t === "region") {
    const r = ["sk", "eu", "us"].filter((k) => b[k]).map((k) => `          ${k}: ${q(b[k])}`);
    return `        { t: "region",\n${r.join(",\n")}\n        }`;
  }
  return `        { t: ${q(b.t)}${b.title ? ", title: " + q(b.title) : ""}, x: ${q(b.x)} }`;
}
function topicJs(t) {
  const words = (t.blocks || []).map((b) => [b.x, b.title, b.sk, b.eu, b.us, ...(b.items || [])].join(" ")).join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = t.minutes || Math.max(4, Math.round(words / 180));
  return `{
      id: ${q(t.id)},
      title: ${q(t.title)},
      minutes: ${minutes},
      sum: ${q(t.sum)},
      blocks: [
${t.blocks.map(blockJs).join(",\n")}
      ],
      quiz: [
${t.quiz.map((x) => `        { q: ${q(x.q)},\n          a: [${x.a.map(q).join(", ")}],\n          c: ${x.c},\n          why: ${q(x.why)} }`).join(",\n")}
      ],
      faq: [
${t.faq.map((x) => `        { q: ${q(x.q)},\n          a: ${q(x.a)} }`).join(",\n")}
      ],
      cards: [
${t.cards.map((x) => `        { f: ${q(x.f)}, b: ${q(x.b)} }`).join(",\n")}
      ]
    }`;
}

function parseTopic(t) {
  if (!t.jsObject && t.topic) t.jsObject = topicJs(t.topic);
  let obj;
  try { obj = vm.runInNewContext("(" + t.jsObject + ")", {}, { timeout: 1000 }); }
  catch (e) { problems.push(`${t.id}: objekt témy sa nedá parsovať — ${e.message}`); return null; }
  if (!obj || obj.id !== t.id) { problems.push(`${t.id}: id v objekte (${obj && obj.id}) nesedí s pridelením ${t.id}`); return null; }
  const q = obj.quiz || [], f = obj.faq || [], c = obj.cards || [], b = obj.blocks || [];
  if (q.length !== 3) problems.push(`${t.id}: kvíz ${q.length}, má byť 3`);
  if (f.length < 3 || f.length > 4) problems.push(`${t.id}: FAQ ${f.length}, má byť 3–4`);
  if (c.length < 2 || c.length > 3) problems.push(`${t.id}: kartičky ${c.length}, má byť 2–3`);
  if (!b.some((x) => x.t === "ex")) problems.push(`${t.id}: chýba ex blok`);
  if (b.filter((x) => x.t === "deep").length !== 1) problems.push(`${t.id}: deep blok musí byť práve 1`);
  return obj;
}

function insertAfter(text, afterId, block, id) {
  const pos = text.indexOf(`      id: "${afterId}",`);
  if (pos < 0) { problems.push(`${id}: tému ${afterId} (za ktorú sa má vložiť) som nenašiel`); return text; }
  const next = text.indexOf("\n" + SEP + "\n", pos);
  if (next >= 0) {
    const at = next + 1;
    return text.slice(0, at) + SEP + "\n    " + block + ",\n\n" + text.slice(at);
  }
  return appendAtEnd(text, block, id);
}

function appendAtEnd(text, block, id) {
  const end = text.lastIndexOf("\n  ]\n});");
  if (end < 0) { problems.push(`${id}: nenašiel som koniec poľa tém`); return text; }
  let head = text.slice(0, end).replace(/\s*$/, "");
  if (head.endsWith("}")) head += ",";
  else if (!head.endsWith(",") && !head.endsWith("[")) { problems.push(`${id}: neočakávaný koniec poľa tém`); return text; }
  return head + "\n\n" + SEP + "\n    " + block + "\n" + text.slice(end);
}

function appendToArray(rel, items, sectionTitle) {
  let text = read(rel);
  const end = text.lastIndexOf("\n];");
  if (end < 0) { problems.push(`${rel}: nenašiel som koniec poľa`); return; }
  let head = text.slice(0, end).replace(/\s*$/, "");
  if (head.endsWith("}")) head += ",";
  files[rel] = head + "\n\n  /* ---------- " + sectionTitle + " ---------- */\n" + items.join(",\n") + "\n" + text.slice(end);
}

/* 1. témy */
const newMod = plan.newModule && plan.newModule.needed ? plan.newModule : null;
const m11Blocks = [];
for (const t of plan.topics || []) {
  const obj = parseTopic(t);
  if (!obj) continue;
  const block = t.jsObject.trim();
  if (newMod && t.targetModule === newMod.id) { m11Blocks.push(block); continue; }
  const rel = `data/${t.targetModule}.js`;
  const text = read(rel);
  if (text === null) { problems.push(`${t.id}: modul ${rel} neexistuje`); continue; }
  if (text.includes(`id: "${t.id}",`)) { problems.push(`${t.id}: id už v module existuje`); continue; }
  files[rel] = t.afterTopicId ? insertAfter(text, t.afterTopicId, block, t.id) : appendAtEnd(text, block, t.id);
}

/* 2. nový modul */
if (newMod && m11Blocks.length) {
  const rel = `data/${newMod.id}.js`;
  if (read(rel) !== null) problems.push(`${rel} už existuje`);
  const order = parseInt(newMod.id.replace(/\D/g, ""), 10);
  const body = m11Blocks.map((b) => SEP + "\n    " + b).join(",\n\n");
  files[rel] = `// WallStreet — Modul ${order}: ${newMod.title}
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: ${JSON.stringify(newMod.id)},
  order: ${order},
  icon: ${JSON.stringify(newMod.icon)},
  title: ${JSON.stringify(newMod.title)},
  desc: ${JSON.stringify(newMod.desc)},
  topics: [

${body}

  ]
});
`;
  // index.html + sw.js
  const idx = read("index.html");
  const prevScript = `  <script src="data/m${String(order - 1).padStart(2, "0")}.js"></script>\n`;
  if (!idx.includes(prevScript)) problems.push("index.html: nenašiel som riadok predchádzajúceho modulu");
  else if (!idx.includes(`data/${newMod.id}.js`)) files["index.html"] = idx.replace(prevScript, prevScript + `  <script src="data/${newMod.id}.js"></script>\n`);
  const sw = read("sw.js");
  const prevAsset = `  "./data/m${String(order - 1).padStart(2, "0")}.js",\n`;
  if (!sw.includes(prevAsset)) problems.push("sw.js: nenašiel som riadok predchádzajúceho modulu v ASSETS");
  else if (!sw.includes(`./data/${newMod.id}.js`)) files["sw.js"] = sw.replace(prevAsset, prevAsset + `  "./data/${newMod.id}.js",\n`);
}

/* 3. slovník */
if ((plan.newTerms || []).length) {
  const g = read("data/glossary.js");
  const existing = new Set((g.match(/\{ t: "([^"]+)"/g) || []).map((m) => m.slice(6, -1).toLowerCase()));
  const fresh = [];
  for (const term of plan.newTerms) {
    if (!term.t || !term.d) { problems.push(`pojem bez t/d: ${JSON.stringify(term).slice(0, 60)}`); continue; }
    if (existing.has(term.t.toLowerCase())) continue; // už existuje
    existing.add(term.t.toLowerCase());
    fresh.push(`  { t: ${JSON.stringify(term.t)}, d: ${JSON.stringify(term.d)} }`);
  }
  if (fresh.length) appendToArray("data/glossary.js", fresh, "Doplnené radou expertov (10/2026)");
}

/* 4. záverečný test */
if ((plan.finalTest || []).length) {
  const items = plan.finalTest.map((q) => {
    if (!Array.isArray(q.a) || q.a.length !== 3 || ![0, 1, 2].includes(q.c) || !q.q || !q.why || !q.ref) {
      problems.push(`záverečný test: neúplná otázka „${String(q.q).slice(0, 50)}"`);
    }
    return `  { q: ${JSON.stringify(q.q)},\n    a: ${JSON.stringify(q.a)},\n    c: ${q.c}, why: ${JSON.stringify(q.why)}, ref: ${JSON.stringify(q.ref)} }`;
  });
  appendToArray("data/finaltest.js", items, "Doplnené radou expertov (10/2026)");
}

/* 5. zápis + kontrola syntaxe */
const changed = Object.keys(files).filter((rel) => files[rel] !== orig[rel]);
if (APPLY && !problems.length) {
  for (const rel of changed) fs.writeFileSync(path.join(REPO, rel), files[rel]);
  for (const rel of changed.filter((r) => r.endsWith(".js"))) {
    try { execFileSync("node", ["--check", path.join(REPO, rel)], { stdio: "pipe" }); }
    catch (e) { problems.push(`${rel}: node --check zlyhal — ${String(e.stderr || e.message).split("\n")[0]}`); }
  }
  if (problems.length) {
    for (const rel of changed) {
      if (orig[rel] === null) fs.unlinkSync(path.join(REPO, rel)); else fs.writeFileSync(path.join(REPO, rel), orig[rel]);
    }
    console.log("VRÁTENÉ — všetky súbory obnovené do pôvodného stavu.");
  }
}
console.log(`${APPLY ? "APLIKOVANÉ" : "SKÚŠKA (dry run)"}: tém ${(plan.topics || []).length}, pojmov ${(plan.newTerms || []).length}, otázok ${(plan.finalTest || []).length}`);
console.log("Dotknuté súbory:", changed.join(", ") || "—");
console.log(`PROBLÉMY (${problems.length}):`);
problems.forEach((p) => console.log("  ✗", p));
process.exit(problems.length ? 2 : 0);
