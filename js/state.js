/* WallStreet — stav aplikácie (localStorage) */
window.WS = (function () {
  const P = "ws_";

  function get(key, fallback) {
    try {
      const raw = localStorage.getItem(P + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function set(key, val) {
    try { localStorage.setItem(P + key, JSON.stringify(val)); } catch (e) {}
  }

  /* ---------- dáta kurzu ---------- */
  function modules() {
    return (window.APP_DATA && APP_DATA.modules ? APP_DATA.modules : [])
      .slice().sort((a, b) => a.order - b.order);
  }
  function allTopics() {
    const out = [];
    modules().forEach((m) => m.topics.forEach((t) => out.push({ m, t })));
    return out;
  }
  function findTopic(id) {
    for (const m of modules()) {
      const i = m.topics.findIndex((t) => t.id === id);
      if (i >= 0) return { m, t: m.topics[i], i };
    }
    return null;
  }
  function glossary() {
    return (window.APP_DATA && APP_DATA.glossary) || [];
  }

  /* ---------- progres ---------- */
  const doneMap = () => get("done", {});
  function isDone(id) { return !!doneMap()[id]; }
  function setDone(id, val) {
    const d = doneMap();
    if (val) d[id] = true; else delete d[id];
    set("done", d);
    if (val) { touchStreak(); }
    checkBadges();
  }
  function doneCount() { return Object.keys(doneMap()).length; }
  function totalCount() { return allTopics().length; }
  function moduleDone(m) { return m.topics.filter((t) => isDone(t.id)).length; }
  function moduleComplete(m) { return moduleDone(m) === m.topics.length && m.topics.length > 0; }
  function completedModules() { return modules().filter(moduleComplete).length; }

  function nextTopic() {
    const last = get("last", null);
    if (last) {
      const f = findTopic(last);
      if (f && !isDone(last)) return f;
    }
    for (const x of allTopics()) if (!isDone(x.t.id)) return { m: x.m, t: x.t };
    return null;
  }

  /* ---------- kvízy a testy ---------- */
  function quizBest(id) { const q = get("quizBest", {}); return q[id] === undefined ? null : q[id]; }
  function setQuizBest(id, score) {
    const q = get("quizBest", {});
    if (q[id] === undefined || score > q[id]) q[id] = score;
    set("quizBest", q);
    touchStreak(); checkBadges();
  }
  function modTestBest(mid) { const t = get("modtests", {}); return t[mid] === undefined ? null : t[mid]; }
  function setModTestBest(mid, pct) {
    const t = get("modtests", {});
    if (t[mid] === undefined || pct > t[mid]) t[mid] = pct;
    set("modtests", t);
    touchStreak(); checkBadges();
  }
  function finalState() { return get("final", { best: null, attempts: 0, passedAt: null }); }
  function recordFinal(pct) {
    const f = finalState();
    f.attempts += 1;
    if (f.best === null || pct > f.best) f.best = pct;
    if (pct >= 90 && !f.passedAt) f.passedAt = todayStr();
    set("final", f);
    touchStreak(); checkBadges();
    return f;
  }

  /* ---------- poznámky ---------- */
  function note(id) { const n = get("notes", {}); return n[id] || ""; }
  function setNote(id, text) {
    const n = get("notes", {});
    if (text && text.trim()) n[id] = text; else delete n[id];
    set("notes", n);
  }
  function allNotes() { return get("notes", {}); }

  /* ---------- séria dní ---------- */
  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function streak() { return get("streak", { last: null, n: 0, best: 0 }); }
  function touchStreak() {
    const s = streak();
    const today = todayStr();
    if (s.last === today) return s;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yest = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    s.n = (s.last === yest) ? s.n + 1 : 1;
    s.last = today;
    if (s.n > s.best) s.best = s.n;
    set("streak", s);
    return s;
  }
  function streakAlive() {
    const s = streak();
    if (!s.last) return 0;
    const today = todayStr();
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yest = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    return (s.last === today || s.last === yest) ? s.n : 0;
  }

  /* ---------- kartičky (jednoduché opakovanie) ---------- */
  function cardStats() { return get("cards", {}); }
  function setCardStat(id, stat) {
    const c = cardStats(); c[id] = stat; set("cards", c);
  }
  function cardsReviewed() { return get("cardsDone", 0); }
  function bumpCardsReviewed(n) { set("cardsDone", cardsReviewed() + n); touchStreak(); checkBadges(); }

  function allCards() {
    // kartičky len z dokončených tém — opakuješ, čo si už prebral
    const out = [];
    allTopics().forEach(({ m, t }) => {
      if (!isDone(t.id) || !t.cards) return;
      t.cards.forEach((c, i) => out.push({ id: t.id + "#" + i, f: c.f, b: c.b, topic: t, module: m }));
    });
    return out;
  }
  function dueCards() {
    const stats = cardStats();
    const today = todayStr();
    return allCards().filter((c) => {
      const s = stats[c.id];
      return !s || !s.due || s.due <= today;
    });
  }

  /* ---------- odznaky ---------- */
  const BADGES = [
    { id: "b_first",    ico: "🥇", name: "Prvá téma",            test: (s) => s.done >= 1 },
    { id: "b_5",        ico: "⭐", name: "5 tém",                 test: (s) => s.done >= 5 },
    { id: "b_10",       ico: "🌟", name: "10 tém",                test: (s) => s.done >= 10 },
    { id: "b_25",       ico: "🏆", name: "25 tém",                test: (s) => s.done >= 25 },
    { id: "b_all",      ico: "👑", name: "Celý kurz",             test: (s) => s.total > 0 && s.done >= s.total },
    { id: "b_mod1",     ico: "📗", name: "Prvý modul",            test: (s) => s.mods >= 1 },
    { id: "b_mod5",     ico: "📚", name: "5 modulov",             test: (s) => s.mods >= 5 },
    { id: "b_mod10",    ico: "🎓", name: "Všetky moduly",         test: (s) => s.modsTotal > 0 && s.mods >= s.modsTotal },
    { id: "b_quiz3",    ico: "🎯", name: "Kvíz na plný počet",    test: (s) => s.perfectQuiz },
    { id: "b_modtest",  ico: "🧪", name: "Modulový test 80 %+",   test: (s) => s.modTest80 },
    { id: "b_final",    ico: "🏛️", name: "Diplom WallStreet",     test: (s) => s.finalPassed },
    { id: "b_streak7",  ico: "🔥", name: "7 dní v kuse",          test: (s) => s.streakBest >= 7 },
    { id: "b_streak30", ico: "💎", name: "30 dní v kuse",         test: (s) => s.streakBest >= 30 },
    { id: "b_cards",    ico: "🃏", name: "Prvé kartičky",         test: (s) => s.cards >= 1 },
    { id: "b_cards100", ico: "🧠", name: "100 kartičiek",         test: (s) => s.cards >= 100 }
  ];
  function earnedBadges() { return get("badges", {}); }
  function checkBadges() {
    const earned = earnedBadges();
    const q = get("quizBest", {});
    const mt = get("modtests", {});
    const snap = {
      done: doneCount(), total: totalCount(),
      mods: completedModules(), modsTotal: modules().length,
      perfectQuiz: Object.values(q).some((v) => v >= 3),
      modTest80: Object.values(mt).some((v) => v >= 80),
      finalPassed: !!finalState().passedAt,
      streakBest: streak().best,
      cards: cardsReviewed()
    };
    const fresh = [];
    BADGES.forEach((b) => {
      if (!earned[b.id] && b.test(snap)) { earned[b.id] = todayStr(); fresh.push(b); }
    });
    if (fresh.length) {
      set("badges", earned);
      if (window.UI) {
        UI.toast(fresh.length === 1
          ? fresh[0].ico + " Nový odznak: " + fresh[0].name
          : "🏅 Nové odznaky: " + fresh.map((b) => b.ico + " " + b.name).join(", "));
      }
    }
    return fresh;
  }

  /* ---------- nastavenia ---------- */
  function theme() { return get("theme", "dark"); }
  function setTheme(v) { set("theme", v); applyTheme(); }
  function applyTheme() {
    let v = theme();
    if (v === "auto") {
      v = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    document.documentElement.setAttribute("data-theme", v);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", v === "dark" ? "#0b1220" : "#f2f3f6");
  }
  function font() { return get("font", "m"); }
  function setFont(v) { set("font", v); document.documentElement.setAttribute("data-font", v); }
  function name() { return get("name", ""); }
  function setName(v) { set("name", v); }

  /* ---------- záloha ---------- */
  function exportData() {
    const out = { app: "WallStreet", exportedAt: new Date().toISOString(), data: {} };
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf(P) === 0) out.data[k] = localStorage.getItem(k);
    }
    return JSON.stringify(out, null, 2);
  }
  function importData(json) {
    const obj = JSON.parse(json);
    if (!obj || obj.app !== "WallStreet" || !obj.data) throw new Error("Neplatný súbor zálohy.");
    Object.keys(obj.data).forEach((k) => {
      if (k.indexOf(P) === 0) localStorage.setItem(k, obj.data[k]);
    });
  }
  function resetAll() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf(P) === 0) keys.push(k);
    }
    keys.forEach((k) => localStorage.removeItem(k));
  }

  return {
    get, set,
    modules, allTopics, findTopic, glossary,
    isDone, setDone, doneCount, totalCount, moduleDone, moduleComplete, completedModules, nextTopic,
    quizBest, setQuizBest, modTestBest, setModTestBest, finalState, recordFinal,
    note, setNote, allNotes,
    todayStr, streak, streakAlive, touchStreak,
    cardStats, setCardStat, allCards, dueCards, cardsReviewed, bumpCardsReviewed,
    BADGES, earnedBadges, checkBadges,
    theme, setTheme, applyTheme, font, setFont, name, setName,
    exportData, importData, resetAll
  };
})();
