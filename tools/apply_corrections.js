/* Deterministické aplikovanie opráv rady: presné „citácia → náhrada".
   Použitie: node tools/apply_corrections.js <corrections.json> [--apply]
   Bez --apply len skontroluje (dry run). Opravu aplikuje iba ak:
   - citácia sa v súbore vyskytuje PRÁVE RAZ,
   - neprekrýva sa s inou opravou v tom istom súbore,
   - náhrada neobsahuje rovné úvodzovky " ani skutočné zalomenie riadku (rozbili by JS reťazec).
   Po zápise spustí node --check na každý zmenený súbor. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const REPO = process.env.WS_REPO || path.resolve(__dirname, "..");
const [, , inFile, flag] = process.argv;
const APPLY = flag === "--apply";
const corrections = JSON.parse(fs.readFileSync(inFile, "utf8"));

const byFile = {};
for (const c of corrections) {
  const f = path.isAbsolute(c.file) ? path.relative(REPO, c.file) : c.file.replace(/^\.\//, "");
  (byFile[f] = byFile[f] || []).push(c);
}

const problems = [];
const okIds = [];
let changedFiles = [];

for (const [f, list] of Object.entries(byFile)) {
  const full = path.join(REPO, f);
  if (!fs.existsSync(full)) { list.forEach((c) => problems.push(`${c.id}: súbor ${f} neexistuje`)); continue; }
  const src = fs.readFileSync(full, "utf8");
  const spans = [];
  for (const c of list) {
    const count = src.split(c.quote).length - 1;
    if (count !== 1) { problems.push(`${c.id} (${f}): citácia sa vyskytuje ${count}× (musí 1×): «${c.quote.slice(0, 90)}…»`); continue; }
    if (/(^|[^\\])"/.test(c.replacement)) { problems.push(`${c.id} (${f}): náhrada obsahuje rovnú úvodzovku "`); continue; }
    if (/\n/.test(c.replacement)) { problems.push(`${c.id} (${f}): náhrada obsahuje skutočné zalomenie riadku`); continue; }
    if (c.quote === c.replacement) { problems.push(`${c.id} (${f}): náhrada je zhodná s pôvodným textom`); continue; }
    const start = src.indexOf(c.quote);
    spans.push({ c, start, end: start + c.quote.length });
  }
  spans.sort((a, b) => a.start - b.start);
  const clean = [];
  for (let i = 0; i < spans.length; i++) {
    const prev = clean[clean.length - 1];
    if (prev && spans[i].start < prev.end) {
      problems.push(`${spans[i].c.id} (${f}): prekrýva sa s ${prev.c.id} — treba zlúčiť`);
      continue;
    }
    clean.push(spans[i]);
  }
  if (!clean.length) continue;
  let out = src;
  for (const s of clean.slice().reverse()) out = out.slice(0, s.start) + s.c.replacement + out.slice(s.end);
  if (APPLY) {
    fs.writeFileSync(full, out);
    try { execFileSync("node", ["--check", full], { stdio: "pipe" }); }
    catch (e) {
      fs.writeFileSync(full, src); // syntaktická chyba → vrátiť súbor
      problems.push(`${f}: po opravách neprešiel node --check — súbor vrátený: ${String(e.stderr || e.message).split("\n")[0]}`);
      continue;
    }
    changedFiles.push(f);
  }
  clean.forEach((s) => okIds.push(s.c.id));
}

console.log(`${APPLY ? "APLIKOVANÉ" : "SKÚŠKA (dry run)"}: ${okIds.length}/${corrections.length} opráv v poriadku`);
if (APPLY) console.log("Zmenené súbory:", changedFiles.join(", ") || "—");
console.log(`PROBLÉMY (${problems.length}):`);
problems.forEach((p) => console.log("  ✗", p));
process.exit(problems.length ? 2 : 0);
