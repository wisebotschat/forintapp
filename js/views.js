/* WallStreet — hlavné obrazovky: Domov, Kurz, Modul, Téma, Odznaky */
window.Views = (function () {
  const V = () => document.getElementById("view");
  const LET = ["A", "B", "C"];

  /* =============== DOMOV =============== */
  function home() {
    const total = WS.totalCount();
    const done = WS.doneCount();
    const pct = total ? Math.round((done / total) * 100) : 0;
    const next = WS.nextTopic();
    const s = WS.streakAlive();
    const earned = Object.keys(WS.earnedBadges()).length;
    const name = WS.name();
    const h = new Date().getHours();
    const greet = h < 9 ? "Dobré ráno" : h < 18 ? "Pekný deň" : "Dobrý večer";

    const circ = 2 * Math.PI * 52;
    const off = circ * (1 - pct / 100);

    let html = `
      <div class="appbar">
        <div class="brand grow">
          <span class="wordmark">Wall<span class="w2">Street</span></span>
          <span class="tagline">škola peňazí</span>
        </div>
        <button class="back" onclick="location.hash='#/settings'" aria-label="Nastavenia">⚙️</button>
      </div>

      <p class="muted" style="margin-bottom:14px">${greet}${name ? ", <b>" + R.esc(name) + "</b>" : ""}! Pripravený posunúť sa ďalej?</p>

      <div class="card center">
        <div class="ringwrap">
          <svg width="130" height="130" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--ring-track)" stroke-width="10"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--gold)" stroke-width="10"
              stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
              transform="rotate(-90 60 60)"/>
          </svg>
          <div class="ringnum"><b>${pct}%</b><span>${done}/${total} tém</span></div>
        </div>
        <div class="mt8">
          <span class="chip">🔥 séria: <b>&nbsp;${s} ${s === 1 ? "deň" : s >= 2 && s <= 4 ? "dni" : "dní"}</b></span>
          <span class="chip tap" onclick="location.hash='#/badges'" style="cursor:pointer">🏅 odznaky: <b>&nbsp;${earned}/${WS.BADGES.length}</b></span>
        </div>
      </div>`;

    if (next) {
      html += `
      <div class="card tap" onclick="location.hash='#/topic/${next.t.id}'">
        <div class="rowline">
          <div class="micon">${next.m.icon}</div>
          <div class="grow">
            <div class="small muted">Pokračovať · ${R.esc(next.m.title)}</div>
            <div class="ttitle">${R.esc(next.t.title)}</div>
          </div>
          <div style="font-size:1.3rem;color:var(--gold)">→</div>
        </div>
      </div>`;
    } else if (total > 0) {
      html += `
      <div class="card center">
        <div style="font-size:2rem">👑</div>
        <b>Prešiel si celý kurz!</b>
        <p class="muted small mt8">Otestuj sa v záverečnom teste a získaj diplom.</p>
        <a class="btn mt8" href="#/tests">Prejsť na testy</a>
      </div>`;
    }

    html += `<h2 class="mt24" style="margin-bottom:10px">Moduly</h2>`;
    WS.modules().forEach((m) => {
      const md_ = WS.moduleDone(m);
      const mp = m.topics.length ? Math.round((md_ / m.topics.length) * 100) : 0;
      html += `
      <div class="card tap" onclick="location.hash='#/module/${m.id}'">
        <div class="rowline">
          <div class="micon">${m.icon}</div>
          <div class="grow">
            <div class="ttitle">${m.order}. ${R.esc(m.title)}</div>
            <div class="bar mt8"><i style="width:${mp}%"></i></div>
          </div>
          <div class="small muted" style="flex:0 0 auto">${md_}/${m.topics.length}</div>
        </div>
      </div>`;
    });

    html += `<div class="footer-note">Funguje offline · tvoje dáta ostávajú len v tomto zariadení</div>`;
    V().innerHTML = html;
  }

  /* =============== KURZ =============== */
  function course() {
    let html = `
      <div class="appbar"><div class="bartitle"><h1>Kurz</h1></div></div>
      <p class="muted small" style="margin-bottom:14px">${WS.modules().length} ${R.plural(WS.modules().length, "modul", "moduly", "modulov")} · ${WS.totalCount()} tém · odporúčam ísť poporiadku, ale preskakovať sa nezakazuje.</p>`;
    WS.modules().forEach((m) => {
      const md_ = WS.moduleDone(m);
      const full = WS.moduleComplete(m);
      html += `
      <div class="card tap" onclick="location.hash='#/module/${m.id}'">
        <div class="rowline">
          <div class="micon">${m.icon}</div>
          <div class="grow">
            <div class="ttitle">${m.order}. ${R.esc(m.title)} ${full ? "✅" : ""}</div>
            <div class="small muted">${R.esc(m.desc)}</div>
          </div>
        </div>
        <div class="rowline mt8">
          <div class="bar grow"><i style="width:${m.topics.length ? (md_ / m.topics.length) * 100 : 0}%"></i></div>
          <span class="small muted">${md_}/${m.topics.length}</span>
        </div>
      </div>`;
    });
    V().innerHTML = html;
  }

  /* =============== MODUL =============== */
  function module_(id) {
    const m = WS.modules().find((x) => x.id === id);
    if (!m) { location.hash = "#/course"; return; }
    const md_ = WS.moduleDone(m);
    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/course'" aria-label="Späť na kurz">←</button>
        <div class="bartitle">
          <div class="crumb">Modul ${m.order}</div>
          <h1>${m.icon} ${R.esc(m.title)}</h1>
        </div>
      </div>
      <p class="muted" style="margin-bottom:12px">${R.esc(m.desc)}</p>
      <div class="rowline" style="margin-bottom:8px">
        <div class="bar grow"><i style="width:${m.topics.length ? (md_ / m.topics.length) * 100 : 0}%"></i></div>
        <span class="small muted">${md_}/${m.topics.length}</span>
      </div>
      <div class="card" style="padding:6px 14px">`;
    m.topics.forEach((t, i) => {
      const done = WS.isDone(t.id);
      const qb = WS.quizBest(t.id);
      html += `
        <div class="topicrow" onclick="location.hash='#/topic/${t.id}'">
          <div class="tstate ${done ? "done" : ""}">${done ? "✓" : i + 1}</div>
          <div class="grow">
            <div class="ttitle">${R.esc(t.title)}</div>
            <div class="tmeta">⏱ ${t.minutes} min${qb !== null ? " · kvíz " + qb + "/3" + (qb === 3 ? " ⭐" : "") : ""}</div>
          </div>
          <div class="muted">›</div>
        </div>`;
    });
    html += `</div>
      <a class="btn subtle block mt16" href="#/test/module/${m.id}">🧪 Test z modulu ${m.order}${WS.modTestBest(m.id) !== null ? " · najlepšie " + WS.modTestBest(m.id) + " %" : ""}</a>`;
    V().innerHTML = html;
  }

  /* =============== TÉMA =============== */
  let quizState = null;

  function topic(id) {
    const f = WS.findTopic(id);
    if (!f) { location.hash = "#/course"; return; }
    const { m, t } = f;
    WS.set("last", id);
    const done = WS.isDone(id);

    const flat = WS.allTopics();
    const idx = flat.findIndex((x) => x.t.id === id);
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx < flat.length - 1 ? flat[idx + 1] : null;

    quizState = { id: id, answers: {}, count: (t.quiz || []).length };

    let html = `
      <div class="appbar">
        <button class="back" onclick="location.hash='#/module/${m.id}'" aria-label="Späť na modul">←</button>
        <div class="bartitle">
          <div class="crumb">${m.icon} ${R.esc(m.title)}</div>
          <h1>${R.esc(t.title)}</h1>
        </div>
      </div>
      <div style="margin-bottom:14px">
        <span class="chip">⏱ ${t.minutes} min</span>
        ${done ? '<span class="chip goldc">✓ hotová</span>' : ""}
      </div>
      <div class="topic-body">${R.blocks(t.blocks)}</div>`;

    /* kvíz */
    if (t.quiz && t.quiz.length) {
      html += `<hr class="divider"><h2 style="margin-bottom:4px">📝 Rýchly kvíz</h2>
        <p class="muted small" style="margin-bottom:14px">Over si, či ti to sadlo. Odpovede sa vyhodnotia hneď.</p>`;
      t.quiz.forEach((q, qi) => {
        html += `<div class="quiz-q">${qi + 1}. ${R.esc(q.q)}</div><div id="q-${qi}">`;
        q.a.forEach((opt, oi) => {
          html += `<button class="opt" onclick="Views.quizPick(${qi},${oi})" id="q-${qi}-o-${oi}">
              <span class="ol">${LET[oi]}</span><span>${R.esc(opt)}</span></button>`;
        });
        html += `</div><div id="q-${qi}-why" class="why" style="display:none"></div>`;
      });
      html += `<div id="quiz-result"></div>`;
    }

    /* FAQ */
    if (t.faq && t.faq.length) {
      html += `<hr class="divider"><h2 style="margin-bottom:6px">🙋 Najčastejšie otázky</h2>
        <p class="muted small" style="margin-bottom:8px">Fungujú aj offline — odpovede sú zabudované v appke.</p>
        <div class="card" style="padding:4px 14px">`;
      t.faq.forEach((fq) => {
        html += `<details class="faq"><summary>${R.esc(fq.q)}</summary><div class="faqbody">${R.md(fq.a)}</div></details>`;
      });
      html += `</div>`;
    }

    /* AI box */
    html += `
      <hr class="divider">
      <div class="aibox">
        <h3>🤖 Nerozumiem — spýtam sa AI</h3>
        <p class="small muted" style="margin-bottom:10px">Napíš otázku k tejto téme. Otvorí sa tvoja Claude appka s celým kontextom témy — odpovie presne na to, čo ti nesadlo. (Potrebuje internet; offline ti pomôžu otázky vyššie.)</p>
        <textarea class="in" id="aiq" placeholder="Napr.: Prečo vlastne...?" aria-label="Tvoja otázka pre AI"></textarea>
        <div class="rowline mt8" style="gap:8px">
          <button class="btn grow" onclick="Views.askAI('${t.id}')">Otvoriť v Claude</button>
          <button class="btn ghost" onclick="Views.copyAI('${t.id}')" title="Skopírovať otázku s kontextom" aria-label="Skopírovať otázku s kontextom">📋</button>
        </div>
      </div>`;

    /* poznámky */
    html += `
      <hr class="divider">
      <h2 style="margin-bottom:6px">✍️ Moje poznámky</h2>
      <textarea class="in" id="notebox" placeholder="Sem si píš vlastné poznámky k téme — uložia sa samy." aria-label="Moje poznámky k téme">${R.esc(WS.note(id))}</textarea>
      <div class="small muted mt8" id="notesaved" style="visibility:hidden">Uložené ✓</div>`;

    /* hotovo + navigácia */
    html += `
      <button class="btn block mt16 ${done ? "ghost" : ""}" id="donebtn" onclick="Views.toggleDone('${id}')">
        ${done ? "✓ Hotová — zrušiť označenie" : "Označiť tému za hotovú ✓"}
      </button>
      <div class="pn">
        ${prev ? `<button class="btn subtle" onclick="location.hash='#/topic/${prev.t.id}'">← <span class="lbl">${R.esc(prev.t.title)}</span></button>` : ""}
        ${next ? `<button class="btn subtle" onclick="location.hash='#/topic/${next.t.id}'"><span class="lbl">${R.esc(next.t.title)}</span> →</button>` : ""}
      </div>`;

    V().innerHTML = html;

    const nb = document.getElementById("notebox");
    let deb = null;
    nb.addEventListener("input", function () {
      clearTimeout(deb);
      deb = setTimeout(function () {
        WS.setNote(id, nb.value);
        const ns = document.getElementById("notesaved");
        if (ns) { ns.style.visibility = "visible"; setTimeout(() => { ns.style.visibility = "hidden"; }, 1200); }
      }, 400);
    });
  }

  function quizPick(qi, oi) {
    const f = WS.findTopic(quizState.id);
    if (!f || quizState.answers[qi] !== undefined) return;
    const q = f.t.quiz[qi];
    quizState.answers[qi] = oi;
    for (let i = 0; i < q.a.length; i++) {
      const btn = document.getElementById("q-" + qi + "-o-" + i);
      btn.disabled = true;
      if (i === q.c) btn.classList.add("correct");
      else if (i === oi) btn.classList.add("wrong");
    }
    const why = document.getElementById("q-" + qi + "-why");
    why.style.display = "block";
    why.innerHTML = (oi === q.c ? "✅ Správne! " : "❌ Správne je <b>" + LET[q.c] + "</b>. ") + R.md(q.why);

    if (Object.keys(quizState.answers).length === quizState.count) {
      let score = 0;
      f.t.quiz.forEach((qq, i) => { if (quizState.answers[i] === qq.c) score++; });
      WS.setQuizBest(quizState.id, score);
      const res = document.getElementById("quiz-result");
      res.innerHTML = `<div class="card center mt8"><b>Kvíz: ${score}/${quizState.count}</b> ${score === quizState.count ? "🎉 Perfektné!" : '<span class="muted">— mrkni vysvetlenia a skús tému prejsť ešte raz.</span>'}</div>`;
    }
  }

  function aiPrompt(id, question) {
    const f = WS.findTopic(id);
    if (!f) return "";
    return "Si trpezlivý lektor ekonómie a financií. Učím sa v appke WallStreet tému „" + f.t.title +
      "“ (modul: " + f.m.title + "). Zhrnutie témy, ktorú mám pred sebou: " + f.t.sum +
      " Moja otázka k tejto téme: " + (question || "Vysvetli mi túto tému ešte raz jednoduchšie.") +
      " Odpovedz po slovensky, jednoducho, stručne a s konkrétnym príkladom.";
  }
  function askAI(id) {
    const q = (document.getElementById("aiq") || {}).value || "";
    const url = "https://claude.ai/new?q=" + encodeURIComponent(aiPrompt(id, q.trim()));
    window.open(url, "_blank");
  }
  function copyAI(id) {
    const q = (document.getElementById("aiq") || {}).value || "";
    const text = aiPrompt(id, q.trim());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => UI.toast("📋 Skopírované — vlož do Claude appky"),
        () => UI.modal("<h3>Skopíruj text</h3><textarea class='in' style='min-height:140px'>" + R.esc(text) + "</textarea>")
      );
    } else {
      UI.modal("<h3>Skopíruj text</h3><textarea class='in' style='min-height:140px'>" + R.esc(text) + "</textarea>");
    }
  }

  function toggleDone(id) {
    const now = !WS.isDone(id);
    // poradie hlásení: téma → nové odznaky → modul (fronta hlásení ich ukáže postupne)
    if (now) UI.toast("✓ Téma hotová. Len tak ďalej!");
    WS.setDone(id, now);
    if (now) {
      const f = WS.findTopic(id);
      if (f && WS.moduleComplete(f.m)) UI.toast("🏁 Modul „" + f.m.title + "“ kompletný!");
    }
    topic(id);
    window.scrollTo(0, document.body.scrollHeight);
  }

  /* =============== ODZNAKY =============== */
  function badges() {
    const earned = WS.earnedBadges();
    let html = `
      <div class="appbar">
        <button class="back" onclick="UI.back('#/home')" aria-label="Späť">←</button>
        <div class="bartitle"><h1>🏅 Odznaky</h1></div>
      </div>
      <div class="badgegrid">`;
    WS.BADGES.forEach((b) => {
      const got = earned[b.id];
      html += `<div class="badge ${got ? "" : "locked"}">
        <span class="bico" aria-hidden="true">${b.ico}</span>
        <div class="bname">${b.name}</div>
        <div class="bdate">${got ? R.fmtDate(got) : "🔒 zatiaľ nie"}</div>
      </div>`;
    });
    html += `</div>`;
    V().innerHTML = html;
  }

  return { home, course, module_, topic, quizPick, askAI, copyAI, toggleDone, badges };
})();
