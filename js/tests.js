/* WallStreet — testy: modulové, opakovací, záverečný + diplom */
window.Tests = (function () {
  const V = () => document.getElementById("view");
  const LET = ["A", "B", "C"];
  let st = null;
  let lastHtml = null; // posledný výsledok — vráti sa naň aj tlačidlo Späť z „Doštudovať“

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* =============== HUB =============== */
  function hub() {
    const fin = WS.finalState();
    const doneAny = WS.doneCount() > 0;
    const finalReady = window.APP_DATA && APP_DATA.finalTest && APP_DATA.finalTest.length > 0;

    let html = `
      <div class="appbar"><div class="bartitle"><h1>Testy</h1></div></div>

      <div class="card" style="border-color:var(--gold)">
        <div class="rowline">
          <div class="micon">🎓</div>
          <div class="grow">
            <div class="ttitle">Záverečný test</div>
            <div class="small muted">${finalReady ? APP_DATA.finalTest.length : 0} otázok zo všetkých modulov · na diplom treba 90 %</div>
          </div>
        </div>
        ${fin.best !== null ? `<div class="small mt8">Najlepší výsledok: <b>${fin.best} %</b> · pokusov: ${fin.attempts} ${fin.passedAt ? "· 🎓 diplom získaný" : ""}</div>` : ""}
        <div class="rowline mt8" style="gap:8px">
          <button class="btn grow" onclick="location.hash='#/test/final'" ${finalReady ? "" : "disabled"}>Spustiť test</button>
          ${fin.passedAt ? `<a class="btn ghost" href="#/diploma">🎓 Diplom</a>` : ""}
        </div>
        ${WS.doneCount() < WS.totalCount() ? `<div class="small muted mt8">Tip: najlepšie ti sadne po prejdení všetkých tém — ale skúsiť ho môžeš kedykoľvek.</div>` : ""}
      </div>

      <div class="card">
        <div class="rowline">
          <div class="micon">🔁</div>
          <div class="grow">
            <div class="ttitle">Opakovací test</div>
            <div class="small muted">10 náhodných otázok z tém, ktoré už máš hotové. Ideálny raz za týždeň.</div>
          </div>
        </div>
        <button class="btn subtle block mt8" onclick="location.hash='#/test/review'" ${doneAny ? "" : "disabled"}>${doneAny ? "Spustiť opakovanie" : "Najprv dokonči aspoň jednu tému"}</button>
      </div>

      <h2 class="mt24" style="margin-bottom:10px">Testy z modulov</h2>
      <div class="card" style="padding:6px 14px">`;

    WS.modules().forEach((m) => {
      const best = WS.modTestBest(m.id);
      html += `
        <div class="topicrow" onclick="location.hash='#/test/module/${m.id}'">
          <div class="micon" style="width:38px;height:38px;font-size:1.1rem">${m.icon}</div>
          <div class="grow">
            <div class="ttitle">Modul ${m.order}: ${R.esc(m.title)}</div>
            <div class="tmeta">${best !== null ? "najlepšie: " + best + " %" + (best >= 80 ? " ✅" : "") : "zatiaľ neabsolvovaný"}</div>
          </div>
          <div class="muted">›</div>
        </div>`;
    });
    html += `</div>`;
    V().innerHTML = html;
  }

  /* =============== ŠTART =============== */
  function poolFromTopics(topics) {
    const pool = [];
    topics.forEach((t) => (t.quiz || []).forEach((q) => pool.push({ q: q.q, a: q.a, c: q.c, why: q.why, ref: t.id })));
    return pool;
  }

  /* adresa testu: rozbehnutý test sa len znovu zobrazí, inak sa začne nový */
  function open(hash, mode, mid) {
    if (st && st.route === hash) question();
    else start(mode, mid, hash);
  }
  function active() { return st ? st.route : null; }
  function abandon() { st = null; document.body.classList.remove("in-test"); }

  function start(mode, mid, route) {
    let qs = [];
    let title = "";
    if (mode === "module") {
      const m = WS.modules().find((x) => x.id === mid);
      if (!m) return;
      qs = shuffle(poolFromTopics(m.topics)).slice(0, 10);
      title = "Test: " + m.title;
    } else if (mode === "review") {
      const doneTopics = WS.allTopics().filter((x) => WS.isDone(x.t.id)).map((x) => x.t);
      qs = shuffle(poolFromTopics(doneTopics)).slice(0, 10);
      title = "Opakovací test";
    } else {
      qs = shuffle((APP_DATA.finalTest || []).slice());
      title = "Záverečný test";
    }
    if (!qs.length) { UI.toast("Nie sú k dispozícii žiadne otázky."); location.replace("#/tests"); return; }

    st = {
      mode, mid, title, qs, i: 0, route: route || location.hash,
      picked: new Array(qs.length).fill(null),
      perms: qs.map((q) => shuffle(q.a.map((_, i) => i)))
    };
    question();
  }

  /* =============== OTÁZKA =============== */
  function question() {
    const q = st.qs[st.i];
    const perm = st.perms[st.i];
    const picked = st.picked[st.i];
    document.body.classList.add("in-test"); // počas testu bez spodnej navigácie

    let html = `
      <div class="appbar">
        <button class="back" onclick="Tests.quit()" aria-label="Ukončiť test">✕</button>
        <div class="bartitle">
          <div class="crumb">${R.esc(st.title)}</div>
          <div class="testbar" style="margin:6px 0 0">
            <div class="bar"><i style="width:${(st.i / st.qs.length) * 100}%"></i></div>
            <span class="qcount">${st.i + 1}/${st.qs.length}</span>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="quiz-q" style="font-size:1.08rem">${R.esc(q.q)}</div>
        <div class="mt8">`;
    perm.forEach((orig, pos) => {
      html += `<button class="opt ${picked === orig ? "sel" : ""}" onclick="Tests.pick(${orig})">
        <span class="ol">${LET[pos]}</span><span>${R.esc(q.a[orig])}</span></button>`;
    });
    html += `</div></div>
      <button class="btn block" id="nextbtn" onclick="Tests.next()" ${picked === null ? "disabled" : ""}>
        ${st.i === st.qs.length - 1 ? "Vyhodnotiť test" : "Ďalšia otázka →"}
      </button>`;
    V().innerHTML = html;
    window.scrollTo(0, 0);
  }

  function pick(orig) {
    st.picked[st.i] = orig;
    question();
  }

  function next() {
    if (st.picked[st.i] === null) return;
    if (st.i < st.qs.length - 1) { st.i++; question(); }
    else results();
  }

  function quit() {
    if (!st || confirm("Ukončiť test? Rozpracované odpovede sa stratia.")) {
      abandon(); location.hash = "#/tests";
    }
  }

  /* =============== VÝSLEDKY =============== */
  function results() {
    let score = 0;
    st.qs.forEach((q, i) => { if (st.picked[i] === q.c) score++; });
    const pct = Math.round((score / st.qs.length) * 100);

    let passedNote = "";
    if (st.mode === "module") {
      WS.setModTestBest(st.mid, pct);
      passedNote = pct >= 80 ? "Výborné — modul máš v malíčku. ✅" : "Prejdi si témy, kde si spravil chyby, a skús to znova.";
    } else if (st.mode === "review") {
      WS.touchStreak();
      passedNote = pct >= 80 ? "Pamäť drží. 💪" : "Opakovanie je matka múdrosti — mrkni vysvetlenia nižšie.";
    } else {
      const before = WS.finalState().passedAt;
      WS.recordFinal(pct);
      if (pct >= 90) {
        passedNote = before ? "Diplom obhájený! 🎓" : "PREŠIEL SI! Diplom ťa čaká nižšie. 🎓";
      } else {
        passedNote = "Na diplom treba 90 %. Rozbor chýb máš nižšie — dáš to nabudúce.";
      }
    }

    const emoji = pct >= 90 ? "🏆" : pct >= 70 ? "💪" : pct >= 50 ? "📚" : "🌱";

    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/tests'" aria-label="Späť na testy">←</button>
        <div class="bartitle"><h1>Výsledok</h1></div>
      </div>
      <div class="card score-hero">
        <div style="font-size:2.2rem">${emoji}</div>
        <div class="big">${pct} %</div>
        <div class="muted">${score} z ${st.qs.length} otázok správne</div>
        <p class="mt8">${passedNote}</p>
        ${st.mode === "final" && pct >= 90 ? `<a class="btn mt8" href="#/diploma">🎓 Zobraziť diplom</a>` : ""}
        <button class="btn ${st.mode === "final" && pct >= 90 ? "subtle" : ""} mt8" onclick="location.hash='${st.route}'">↻ Skúsiť znova</button>
      </div>`;

    const wrong = st.qs.map((q, i) => ({ q, i })).filter((x) => st.picked[x.i] !== x.q.c);
    if (wrong.length) {
      html += `<h2 class="mt16" style="margin-bottom:10px">Rozbor chýb (${wrong.length})</h2>`;
      wrong.forEach(({ q, i }) => {
        const ref = q.ref ? WS.findTopic(q.ref) : null;
        html += `
        <div class="card">
          <div class="quiz-q">${R.esc(q.q)}</div>
          <div class="small" style="color:var(--bad)">✗ Tvoja odpoveď: ${R.esc(q.a[st.picked[i]])}</div>
          <div class="small" style="color:var(--good)">✓ Správne: ${R.esc(q.a[q.c])}</div>
          <div class="why mt8" style="display:block">${R.md(q.why)}</div>
          ${ref ? `<a class="chip" href="#/topic/${q.ref}">📖 Doštudovať: ${R.esc(ref.t.title)}</a>` : ""}
        </div>`;
      });
    } else {
      html += `<div class="card center"><b>Bez jedinej chyby. Klobúk dole! 🎩</b></div>`;
    }

    V().innerHTML = html;
    window.scrollTo(0, 0);
    lastHtml = html;
    abandon();
    history.replaceState(null, "", "#/test/result"); // Späť z témy sa vráti sem, nie do nového testu
  }

  function showLast() {
    if (lastHtml) V().innerHTML = lastHtml;
    else location.replace("#/tests");
  }

  /* =============== DIPLOM =============== */
  function diploma() {
    const fin = WS.finalState();
    if (!fin.passedAt) { location.hash = "#/tests"; return; }
    let name = WS.name();

    let html = `
      <div class="appbar">
        <button class="back" onclick="UI.back('#/tests')" aria-label="Späť">←</button>
        <div class="bartitle"><h1>Diplom</h1></div>
      </div>`;

    if (!name) {
      html += `
      <div class="card">
        <b>Na koho meno má byť diplom?</b>
        <input class="in mt8" id="dipname" placeholder="Tvoje meno" aria-label="Meno na diplom" autocomplete="name">
        <button class="btn block mt8" onclick="Tests.saveName()">Vystaviť diplom</button>
      </div>`;
      V().innerHTML = html;
      return;
    }

    html += `
      <div class="diploma">
        <div class="dtag">WallStreet · škola peňazí</div>
        <h2>Certifikát absolventa</h2>
        <div class="muted small">týmto potvrdzuje, že</div>
        <div class="dname">${R.esc(name)}</div>
        <div class="muted small">úspešne zvládol záverečný test<br>s výsledkom <b>${fin.best} %</b></div>
        <div class="dseal">🎓</div>
        <div class="muted small mt8">${R.fmtDate(fin.passedAt)} · lektor: Claude</div>
      </div>
      <p class="muted small center mt16">Sprav si screenshot a pošli ho tomu, kto neveril. 😉</p>`;
    V().innerHTML = html;
  }

  function saveName() {
    const v = (document.getElementById("dipname") || {}).value || "";
    if (!v.trim()) { UI.toast("Napíš svoje meno 🙂"); return; }
    WS.setName(v.trim());
    diploma();
  }

  return { hub, open, active, abandon, start, pick, next, quit, showLast, diploma, saveName };
})();
