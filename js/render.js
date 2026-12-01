/* WallStreet — render obsahu (markdown-lite, bloky, pojmy) */
window.R = (function () {

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* **tučné** a [[pojem]] / [[tvar|Pojem]] */
  function md(s) {
    let h = esc(s);
    h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, function (_, shown, target) {
      return '<span class="term" data-term="' + esc(target.trim()) + '">' + shown + "</span>";
    });
    h = h.replace(/\[\[([^\]]+)\]\]/g, function (_, target) {
      return '<span class="term" data-term="' + esc(target.trim()) + '">' + target + "</span>";
    });
    return h;
  }

  function paras(s) {
    return String(s).split(/\n\n+/).map((p) => "<p>" + md(p) + "</p>").join("");
  }

  function block(b) {
    switch (b.t) {
      case "p": return "<p>" + md(b.x) + "</p>";
      case "h": return "<h2>" + md(b.x) + "</h2>";
      case "list":
        return "<ul>" + b.items.map((i) => "<li>" + md(i) + "</li>").join("") + "</ul>";
      case "ex":
        return '<div class="box ex"><span class="boxtitle">' + md(b.title || "💡 Reálny príklad") + "</span>" + paras(b.x) + "</div>";
      case "note":
        return '<div class="box note"><span class="boxtitle">ℹ️ Dobré vedieť</span>' + paras(b.x) + "</div>";
      case "warn":
        return '<div class="box warn"><span class="boxtitle">⚠️ Pozor</span>' + paras(b.x) + "</div>";
      case "region": {
        let h = '<div class="region">';
        if (b.sk) h += '<div class="reg"><span class="reglab">🇸🇰 Slovensko</span><p>' + md(b.sk) + "</p></div>";
        if (b.eu) h += '<div class="reg"><span class="reglab">🇪🇺 Európa</span><p>' + md(b.eu) + "</p></div>";
        if (b.us) h += '<div class="reg"><span class="reglab">🇺🇸 USA</span><p>' + md(b.us) + "</p></div>";
        return h + "</div>";
      }
      case "deep":
        return '<details class="deep"><summary>🔍 Do hĺbky' + (b.title ? ": " + md(b.title) : "") + '</summary><div class="deepbody">' + paras(b.x) + "</div></details>";
      default: return "";
    }
  }

  function blocks(list) { return (list || []).map(block).join(""); }

  /* ---------- slovník ---------- */
  function glossaryEntry(term) {
    const g = WS.glossary();
    const norm = term.trim().toLowerCase();
    return g.find((e) => e.t.toLowerCase() === norm) || null;
  }

  function showTerm(term) {
    const e = glossaryEntry(term);
    if (e) {
      UI.modal(
        "<h3>" + esc(e.t) + "</h3><p>" + md(e.d) + "</p>" +
        '<div class="mt16"><a class="btn subtle" href="#/glossary" onclick="UI.closeModal()">📖 Otvoriť slovník</a></div>'
      );
    } else {
      UI.modal("<h3>" + esc(term) + "</h3><p class='muted'>Tento pojem zatiaľ v slovníku nie je.</p>");
    }
  }

  /* klik na pojem — delegovane pre celý dokument */
  document.addEventListener("click", function (ev) {
    const t = ev.target.closest ? ev.target.closest(".term") : null;
    if (t && t.dataset.term) showTerm(t.dataset.term);
  });

  /* nezalomiteľné medzery: „15 580 €“ sa nikdy nerozdelí na dva riadky */
  function fmtEur(n) {
    const r = Math.round(n);
    return r.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0€";
  }
  /* slovenské skloňovanie podľa počtu: plural(2, "kartička", "kartičky", "kartičiek") */
  function plural(n, one, few, many) {
    return n === 1 ? one : n >= 2 && n <= 4 ? few : many;
  }
  function fmtDate(iso) {
    if (!iso) return "";
    const p = iso.split("-");
    return p.length === 3 ? (parseInt(p[2], 10) + ". " + parseInt(p[1], 10) + ". " + p[0]) : iso;
  }

  return { esc, md, paras, block, blocks, glossaryEntry, showTerm, fmtEur, fmtDate, plural };
})();
