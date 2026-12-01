/* Osnova kurzu (moduly, témy, zhrnutia, nadpisy, príklady, kvízy) — podklad pre posudzovateľov.
   Použitie: node tools/outline.js > osnova.md */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const REPO = process.env.WS_REPO || path.resolve(__dirname, "..");
const D = path.join(REPO, "data");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const files = fs.readdirSync(D).filter((f) => /^m\d+\.js$/.test(f)).sort().concat(["glossary.js", "finaltest.js"]);
files.forEach((f) => vm.runInContext(fs.readFileSync(path.join(D, f), "utf8"), ctx));
const A = ctx.APP_DATA;
const plain = (s) => String(s || "").replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$1").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/\*\*/g, "");
const ftBy = {};
A.finalTest.forEach((q) => { const m = q.ref.slice(0, 3); ftBy[m] = (ftBy[m] || 0) + 1; });
const out = [`# Osnova kurzu WallStreet — ${A.modules.length} modulov, ${A.modules.reduce((n, m) => n + m.topics.length, 0)} tém\n`];
A.modules.slice().sort((a, b) => a.order - b.order).forEach((m) => {
  out.push(`## ${m.id.toUpperCase()} ${m.icon} ${m.title} — ${plain(m.desc)} (otázok v záverečnom teste: ${ftBy[m.id] || 0})\n`);
  m.topics.forEach((t) => {
    const b = t.blocks || [];
    out.push(`### ${t.id} ${t.title} (${t.minutes} min)`);
    out.push(`Zhrnutie: ${plain(t.sum)}`);
    const hs = b.filter((x) => x.t === "h").map((x) => plain(x.x));
    if (hs.length) out.push(`Nadpisy: ${hs.join(" · ")}`);
    const ex = b.filter((x) => x.t === "ex").map((x) => plain(x.title).replace(/^💡\s*Reálny príklad:\s*/, ""));
    if (ex.length) out.push(`Príklady: ${ex.join(" · ")}`);
    const reg = b.filter((x) => x.t === "region").length, warn = b.filter((x) => x.t === "warn").length;
    const deep = b.find((x) => x.t === "deep");
    out.push(`SK/EÚ/USA porovnaní: ${reg} · varovaní: ${warn} · Do hĺbky: ${deep ? plain(deep.title) : "—"}`);
    out.push(`Kvíz: ${(t.quiz || []).map((q) => plain(q.q)).join(" | ")}`);
    out.push(`FAQ: ${(t.faq || []).map((q) => plain(q.q)).join(" | ")}\n`);
  });
});
out.push(`## Slovník (${A.glossary.length} pojmov)\n${A.glossary.map((g) => g.t).join(" · ")}\n`);
process.stdout.write(out.join("\n"));
