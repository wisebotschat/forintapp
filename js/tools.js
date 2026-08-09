/* WallStreet — nástroje: slovník, kalkulačky, kartičky, poznámky, nastavenia */
window.Tools = (function () {
  const V = () => document.getElementById("view");

  /* =============== HUB =============== */
  function hub() {
    const due = WS.dueCards().length;
    const notes = Object.keys(WS.allNotes()).length;
    let html = `
      <div class="appbar"><div class="bartitle"><h1>Nástroje</h1></div></div>

      <div class="card tap" onclick="location.hash='#/glossary'">
        <div class="rowline"><div class="micon">📖</div>
        <div class="grow"><div class="ttitle">Slovník pojmov</div>
        <div class="small muted">${WS.glossary().length} pojmov od A po Z</div></div><div class="muted">›</div></div>
      </div>

      <div class="card tap" onclick="location.hash='#/cards'">
        <div class="rowline"><div class="micon">🃏</div>
        <div class="grow"><div class="ttitle">Kartičky na opakovanie</div>
        <div class="small muted">${due ? "<b>" + due + "</b> kartičiek na dnes" : "všetko zopakované ✓"}</div></div><div class="muted">›</div></div>
      </div>

      <h2 class="mt16" style="margin-bottom:10px">Kalkulačky</h2>
      <div class="card tap" onclick="location.hash='#/calc/compound'">
        <div class="rowline"><div class="micon">🌱</div>
        <div class="grow"><div class="ttitle">Zložený úrok</div>
        <div class="small muted">Čo spraví čas s pravidelným investovaním</div></div><div class="muted">›</div></div>
      </div>
      <div class="card tap" onclick="location.hash='#/calc/mortgage'">
        <div class="rowline"><div class="micon">🏠</div>
        <div class="grow"><div class="ttitle">Hypotéka</div>
        <div class="small muted">Mesačná splátka a koľko preplatíš</div></div><div class="muted">›</div></div>
      </div>
      <div class="card tap" onclick="location.hash='#/calc/inflation'">
        <div class="rowline"><div class="micon">🎈</div>
        <div class="grow"><div class="ttitle">Inflácia</div>
        <div class="small muted">Čo spraví inflácia s tvojimi úsporami</div></div><div class="muted">›</div></div>
      </div>

      <h2 class="mt16" style="margin-bottom:10px">Moje</h2>
      <div class="card tap" onclick="location.hash='#/notes'">
        <div class="rowline"><div class="micon">✍️</div>
        <div class="grow"><div class="ttitle">Poznámky</div>
        <div class="small muted">${notes ? notes + " tém s poznámkami" : "zatiaľ žiadne"}</div></div><div class="muted">›</div></div>
      </div>
      <div class="card tap" onclick="location.hash='#/settings'">
        <div class="rowline"><div class="micon">⚙️</div>
        <div class="grow"><div class="ttitle">Nastavenia</div>
        <div class="small muted">Vzhľad, meno, záloha, inštalácia</div></div><div class="muted">›</div></div>
      </div>`;
    V().innerHTML = html;
  }

  /* =============== SLOVNÍK =============== */
  function glossary() {
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>📖 Slovník</h1></div>
      </div>
      <input class="in" id="gsearch" placeholder="Hľadaj pojem…" style="margin-bottom:14px">
      <div id="glist"></div>`;
    V().innerHTML = html;

    function renderList(filter) {
      const f = (filter || "").trim().toLowerCase();
      const items = WS.glossary()
        .filter((e) => !f || e.t.toLowerCase().includes(f) || e.d.toLowerCase().includes(f))
        .slice().sort((a, b) => a.t.localeCompare(b.t, "sk"));
      let out = "";
      let letter = "";
      items.forEach((e) => {
        const L = e.t[0].toUpperCase();
        if (L !== letter && !f) { letter = L; out += `<div class="crumb" style="margin:14px 4px 6px;color:var(--gold-strong);font-weight:700">${L}</div>`; }
        out += `<div class="card tap" style="padding:12px 14px;margin-bottom:8px" onclick="R.showTerm('${e.t.replace(/'/g, "\\'")}')">
          <b>${R.esc(e.t)}</b>
          <div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${R.esc(e.d)}</div>
        </div>`;
      });
      document.getElementById("glist").innerHTML = out || `<p class="muted center mt16">Nič sa nenašlo.</p>`;
    }
    renderList("");
    document.getElementById("gsearch").addEventListener("input", (e) => renderList(e.target.value));
  }

  /* =============== KALKULAČKY =============== */
  function num(id, fallback) {
    const el = document.getElementById(id);
    const v = el ? parseFloat(String(el.value).replace(",", ".")) : NaN;
    return isNaN(v) || v < 0 ? fallback : v;
  }

  function calcCompound() {
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>🌱 Zložený úrok</h1></div>
      </div>
      <div class="card">
        <div class="field"><label>Začiatočný vklad (€)</label><input class="in" id="c-init" type="number" value="1000" inputmode="decimal"></div>
        <div class="field"><label>Mesačný vklad (€)</label><input class="in" id="c-month" type="number" value="100" inputmode="decimal"></div>
        <div class="field"><label>Ročný výnos (%)</label><input class="in" id="c-rate" type="number" value="7" inputmode="decimal"></div>
        <div class="field"><label>Počet rokov</label><input class="in" id="c-years" type="number" value="30" inputmode="numeric"></div>
        <div id="c-out"></div>
      </div>
      <p class="muted small">Modré stĺpce = tvoje vklady, zlaté = hodnota s výnosom. Výnos 7 % zodpovedá dlhodobému priemeru svetových akcií pred infláciou — nie je garantovaný.</p>`;
    V().innerHTML = html;

    function recalc() {
      const init = num("c-init", 0), m = num("c-month", 0), r = num("c-rate", 0) / 100, y = Math.min(num("c-years", 0), 80);
      let v = init;
      const series = [];
      for (let mo = 1; mo <= y * 12; mo++) {
        v = v * (1 + r / 12) + m;
        if (mo % 12 === 0) series.push({ val: v, dep: init + m * mo });
      }
      const dep = init + m * y * 12;
      const profit = v - dep;
      const maxV = series.length ? series[series.length - 1].val : 1;
      let chart = "";
      series.forEach((s) => {
        chart += `<i class="dep" style="height:${Math.max(2, (s.dep / maxV) * 100)}%"></i><i style="height:${Math.max(2, (s.val / maxV) * 100)}%"></i>`;
      });
      document.getElementById("c-out").innerHTML = `
        <div class="result">
          <div class="rline"><span>Vložíš spolu</span><b>${R.fmtEur(dep)}</b></div>
          <div class="rline"><span>Výnos navyše</span><b>+${R.fmtEur(profit)}</b></div>
          <div class="rline hero"><span>Konečná hodnota</span><b>${R.fmtEur(v)}</b></div>
          <div class="chart">${chart}</div>
        </div>`;
    }
    ["c-init", "c-month", "c-rate", "c-years"].forEach((id) => document.getElementById(id).addEventListener("input", recalc));
    recalc();
  }

  function calcMortgage() {
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>🏠 Hypotéka</h1></div>
      </div>
      <div class="card">
        <div class="field"><label>Výška úveru (€)</label><input class="in" id="m-sum" type="number" value="150000" inputmode="decimal"></div>
        <div class="field"><label>Úroková sadzba (% ročne)</label><input class="in" id="m-rate" type="number" value="4" step="0.1" inputmode="decimal"></div>
        <div class="field"><label>Splatnosť (roky)</label><input class="in" id="m-years" type="number" value="25" inputmode="numeric"></div>
        <div id="m-out"></div>
      </div>
      <p class="muted small">Orientačný výpočet anuitnej splátky. Skutočná ponuka banky sa líši o poplatky a poistenie — porovnávaj podľa RPMN (téma v module Banky a úvery).</p>`;
    V().innerHTML = html;

    function recalc() {
      const s = num("m-sum", 0), r = num("m-rate", 0) / 100 / 12, n = Math.round(num("m-years", 0) * 12);
      let pay = 0;
      if (n > 0) pay = r > 0 ? (s * r) / (1 - Math.pow(1 + r, -n)) : s / n;
      const total = pay * n;
      document.getElementById("m-out").innerHTML = `
        <div class="result">
          <div class="rline hero"><span>Mesačná splátka</span><b>${R.fmtEur(pay)}</b></div>
          <div class="rline"><span>Zaplatíš spolu</span><b>${R.fmtEur(total)}</b></div>
          <div class="rline"><span>Z toho úroky</span><b>${R.fmtEur(total - s)}</b></div>
        </div>`;
    }
    ["m-sum", "m-rate", "m-years"].forEach((id) => document.getElementById(id).addEventListener("input", recalc));
    recalc();
  }

  function calcInflation() {
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>🎈 Inflácia</h1></div>
      </div>
      <div class="card">
        <div class="field"><label>Suma dnes (€)</label><input class="in" id="i-sum" type="number" value="10000" inputmode="decimal"></div>
        <div class="field"><label>Priemerná inflácia (% ročne)</label><input class="in" id="i-rate" type="number" value="3" step="0.1" inputmode="decimal"></div>
        <div class="field"><label>Počet rokov</label><input class="in" id="i-years" type="number" value="15" inputmode="numeric"></div>
        <div id="i-out"></div>
      </div>`;
    V().innerHTML = html;

    function recalc() {
      const s = num("i-sum", 0), r = num("i-rate", 0) / 100, y = Math.min(num("i-years", 0), 100);
      const future = s * Math.pow(1 + r, y);
      const real = s / Math.pow(1 + r, y);
      const halfIn = r > 0 ? Math.round(72 / (r * 100) * 10) / 10 : null;
      document.getElementById("i-out").innerHTML = `
        <div class="result">
          <div class="rline"><span>Čo dnes stojí ${R.fmtEur(s)}, bude o ${y} r. stáť</span><b>${R.fmtEur(future)}</b></div>
          <div class="rline hero"><span>Kúpna sila tvojich ${R.fmtEur(s)} klesne na</span><b>${R.fmtEur(real)}</b></div>
          ${halfIn ? `<div class="rline"><span>Polovicu hodnoty stratia za</span><b>~${halfIn} r.</b></div>` : ""}
        </div>
        <p class="small muted mt8" style="margin-bottom:0">Presne preto peniaze „pod vankúšom“ dlhodobo prehrávajú — viac v module Inflácia a Investovanie.</p>`;
    }
    ["i-sum", "i-rate", "i-years"].forEach((id) => document.getElementById(id).addEventListener("input", recalc));
    recalc();
  }

  /* =============== KARTIČKY =============== */
  let sess = null;

  function cards() {
    const all = WS.allCards();
    const due = WS.dueCards();
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>🃏 Kartičky</h1></div>
      </div>`;
    if (!all.length) {
      html += `<div class="card center">
        <div style="font-size:2rem">🔒</div>
        <b>Kartičky sa odomykajú učením</b>
        <p class="muted small mt8">Každá dokončená téma pridá 2 – 3 kartičky na opakovanie. Dokonči prvú tému a vráť sa!</p>
        <a class="btn mt8" href="#/course">Ísť na kurz</a>
      </div>`;
    } else {
      html += `
      <div class="card center">
        <div style="font-size:2.4rem">${due.length ? "📬" : "🎉"}</div>
        <b>${due.length ? "Na dnes čaká " + due.length + " kartičiek" : "Všetko zopakované!"}</b>
        <p class="muted small mt8">Spolu máš odomknutých ${all.length} kartičiek z ${WS.doneCount()} tém. Krátke opakovanie každý deň porazí hodinové bifľovanie raz za mesiac.</p>
        ${due.length ? `<button class="btn mt8" onclick="Tools.cardsStart()">Začať opakovanie</button>` : `<button class="btn subtle mt8" onclick="Tools.cardsStart(true)">Zopakovať aj tak</button>`}
      </div>`;
    }
    V().innerHTML = html;
  }

  function cardsStart(force) {
    let pool = WS.dueCards();
    if ((!pool.length && force) || force) pool = WS.allCards();
    pool = pool.slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    sess = { queue: pool.slice(0, 20), i: 0, shown: false, doneN: 0 };
    if (!sess.queue.length) { cards(); return; }
    cardScreen();
  }

  function cardScreen() {
    if (sess.i >= sess.queue.length) { cardsEnd(); return; }
    const c = sess.queue[sess.i];
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/cards'">✕</button>
        <div class="bartitle">
          <div class="testbar" style="margin:6px 0 0">
            <div class="bar"><i style="width:${(sess.i / sess.queue.length) * 100}%"></i></div>
            <span class="qcount">${sess.i + 1}/${sess.queue.length}</span>
          </div>
        </div>
      </div>
      <div class="card fcard" onclick="Tools.cardFlip()">
        <span class="fside">${sess.shown ? "odpoveď" : "otázka — ťukni pre odpoveď"}</span>
        <div class="ftext">${R.md(sess.shown ? c.b : c.f)}</div>
        ${sess.shown ? `<span class="small muted">📚 ${R.esc(c.topic.title)}</span>` : ""}
      </div>`;
    if (sess.shown) {
      html += `<div class="fgrid">
        <button class="btn ghost" onclick="Tools.cardRate(0)">😵 Znova</button>
        <button class="btn subtle" onclick="Tools.cardRate(1)">🙂 Dobre</button>
        <button class="btn" onclick="Tools.cardRate(2)">😎 Ľahké</button>
      </div>`;
    } else {
      html += `<button class="btn block" onclick="Tools.cardFlip()">Otočiť kartičku</button>`;
    }
    V().innerHTML = html;
  }

  function cardFlip() { sess.shown = !sess.shown; cardScreen(); }

  function cardRate(grade) {
    const c = sess.queue[sess.i];
    const stats = WS.cardStats();
    const prev = stats[c.id] && stats[c.id].ivl ? stats[c.id].ivl : 0;
    let ivl;
    if (grade === 0) ivl = 0;
    else if (grade === 1) ivl = prev ? Math.min(Math.round(prev * 2.5), 180) : 1;
    else ivl = prev ? Math.min(Math.round(prev * 3.5), 365) : 3;
    const d = new Date(); d.setDate(d.getDate() + ivl);
    const due = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    WS.setCardStat(c.id, { ivl, due });
    sess.doneN++;
    if (grade === 0) sess.queue.push(c); // „Znova“ sa vráti na koniec kola
    sess.i++; sess.shown = false;
    cardScreen();
  }

  function cardsEnd() {
    WS.bumpCardsReviewed(sess.doneN);
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>Hotovo!</h1></div>
      </div>
      <div class="card center">
        <div style="font-size:2.4rem">🧠</div>
        <b>Zopakoval si ${sess.doneN} kartičiek</b>
        <p class="muted small mt8">Kartičky, ktoré ti išli ľahko, sa vrátia neskôr. Tie ťažšie uvidíš skôr — presne tak funguje dlhodobá pamäť.</p>
        <a class="btn mt8" href="#/home">Späť na domov</a>
      </div>`;
    V().innerHTML = html;
    sess = null;
  }

  /* =============== POZNÁMKY =============== */
  function notes() {
    const n = WS.allNotes();
    const ids = Object.keys(n);
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tools'">←</button>
        <div class="bartitle"><h1>✍️ Poznámky</h1></div>
      </div>`;
    if (!ids.length) {
      html += `<div class="card center"><p class="muted">Zatiaľ žiadne poznámky. Píšu sa priamo v témach — pole nájdeš na konci každej témy.</p></div>`;
    } else {
      ids.forEach((id) => {
        const f = WS.findTopic(id);
        if (!f) return;
        html += `<div class="card tap" onclick="location.hash='#/topic/${id}'">
          <div class="small muted">${f.m.icon} ${R.esc(f.m.title)}</div>
          <div class="ttitle">${R.esc(f.t.title)}</div>
          <p class="small muted mt8" style="white-space:pre-wrap">${R.esc(n[id].length > 220 ? n[id].slice(0, 220) + "…" : n[id])}</p>
        </div>`;
      });
    }
    V().innerHTML = html;
  }

  /* =============== NASTAVENIA =============== */
  function settings() {
    const th = WS.theme(), fo = WS.font();
    let html = `
      <div class="appbar">
        <button class="back" onclick="history.back()">←</button>
        <div class="bartitle"><h1>⚙️ Nastavenia</h1></div>
      </div>

      <div class="card">
        <b>Vzhľad</b>
        <div class="seg mt8">
          <button class="${th === "auto" ? "on" : ""}" onclick="Tools.setTheme('auto')">Auto</button>
          <button class="${th === "light" ? "on" : ""}" onclick="Tools.setTheme('light')">☀️ Svetlý</button>
          <button class="${th === "dark" ? "on" : ""}" onclick="Tools.setTheme('dark')">🌙 Tmavý</button>
        </div>
        <b class="mt16" style="display:block">Veľkosť písma</b>
        <div class="seg mt8">
          <button class="${fo === "s" ? "on" : ""}" onclick="Tools.setFont('s')">A−</button>
          <button class="${fo === "m" ? "on" : ""}" onclick="Tools.setFont('m')">A</button>
          <button class="${fo === "l" ? "on" : ""}" onclick="Tools.setFont('l')">A+</button>
        </div>
      </div>

      <div class="card">
        <b>Tvoje meno</b>
        <p class="small muted">Použije sa na pozdrav a na diplome.</p>
        <input class="in mt8" id="setname" value="${R.esc(WS.name())}" placeholder="Meno">
        <button class="btn subtle block mt8" onclick="Tools.saveName()">Uložiť meno</button>
      </div>

      <div class="card">
        <b>Záloha progresu</b>
        <p class="small muted">Progres žije len v tomto zariadení. Pred výmenou mobilu si stiahni zálohu.</p>
        <div class="rowline mt8" style="gap:8px">
          <button class="btn subtle grow" onclick="Tools.doExport()">⬇️ Exportovať</button>
          <button class="btn subtle grow" onclick="document.getElementById('importfile').click()">⬆️ Importovať</button>
        </div>
        <input type="file" id="importfile" accept=".json,application/json" style="display:none">
        <button class="btn ghost block mt8" style="color:var(--bad)" onclick="Tools.doReset()">🗑️ Vymazať celý progres</button>
      </div>

      <div class="card">
        <b>Inštalácia do mobilu</b>
        <p class="small muted">Aby si mal WallStreet na ploche ako normálnu appku.</p>
        <button class="btn subtle block mt8" onclick="Tools.installGuide()">📲 Ukázať návod</button>
      </div>

      <div class="card">
        <b>O appke</b>
        <p class="small muted mt8">WallStreet — škola peňazí · verzia 1.1<br>
        Trhové údaje v obsahu (ceny, sadzby, dlhy) sú aktuálne k <b>augustu 2026</b> a slúžia ako ilustrácia rádu veľkosti — nie ako živý kurz. Historické fakty a mechanizmy platia bez ohľadu na dátum.<br><br>
        Celý obsah funguje offline. Jediné, čo potrebuje internet, je tlačidlo „Spýtaj sa AI“ — to otvorí tvoju Claude appku s kontextom témy.<br><br>
        Obsah má vzdelávací charakter, nie je to investičné ani daňové poradenstvo.<br>
        Postavil Claude. 🤖</p>
      </div>`;
    V().innerHTML = html;

    document.getElementById("importfile").addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const rd = new FileReader();
      rd.onload = function () {
        try { WS.importData(rd.result); UI.toast("✓ Záloha obnovená"); setTimeout(() => location.reload(), 700); }
        catch (err) { UI.toast("❌ " + err.message); }
      };
      rd.readAsText(file);
    });
  }

  function setTheme(v) { WS.setTheme(v); settings(); }
  function setFont(v) { WS.setFont(v); settings(); }
  function saveName() {
    const v = (document.getElementById("setname") || {}).value || "";
    WS.setName(v.trim()); UI.toast("✓ Uložené");
  }
  function doExport() {
    const blob = new Blob([WS.exportData()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "wallstreet-zaloha-" + WS.todayStr() + ".json";
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function doReset() {
    if (confirm("Naozaj vymazať celý progres, poznámky a odznaky? Toto sa nedá vrátiť.")) {
      WS.resetAll(); location.reload();
    }
  }
  function installGuide() {
    UI.modal(`
      <h3>📲 Ako si nainštalovať appku</h3>
      <p><b>Android (Chrome):</b><br>1. Otvor túto stránku v Chrome.<br>2. Ťukni na menu ⋮ vpravo hore.<br>3. Vyber <b>„Pridať na plochu“</b> alebo <b>„Inštalovať aplikáciu“</b>.<br>4. Potvrď — ikona pribudne na plochu.</p>
      <p class="mt8"><b>iPhone (Safari):</b><br>1. Otvor stránku v Safari.<br>2. Ťukni na zdieľanie <b>⬆️</b> (štvorec so šípkou).<br>3. Vyber <b>„Pridať na plochu“</b>.<br>4. Potvrď.</p>
      <p class="mt8 small muted">Po prvom otvorení sa celá appka uloží do mobilu a funguje aj bez internetu. ✈️</p>`);
  }

  return {
    hub, glossary, calcCompound, calcMortgage, calcInflation,
    cards, cardsStart, cardFlip, cardRate,
    notes, settings, setTheme, setFont, saveName, doExport, doReset, installGuide
  };
})();
