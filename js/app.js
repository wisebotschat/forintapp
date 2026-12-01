/* WallStreet — router, UI pomôcky, inicializácia */
window.UI = (function () {
  let toastTimer = null;
  const queue = [];
  let showing = false;
  let navCount = 0;

  /* hlásenia idú za sebou, aby sa neprepisovali (napr. „téma hotová“ + nový odznak) */
  function toast(msg) {
    if (queue[queue.length - 1] === msg) return;
    queue.push(msg);
    if (!showing) nextToast();
  }
  function nextToast() {
    const t = document.getElementById("toast");
    if (!queue.length) { showing = false; return; }
    showing = true;
    t.textContent = queue.shift();
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.add("hidden"); setTimeout(nextToast, 300); }, 2600);
  }

  function modal(html) {
    const m = document.getElementById("modal");
    const c = document.getElementById("modal-card");
    c.innerHTML = '<button class="modal-x" onclick="UI.closeModal()" aria-label="Zavrieť">×</button>' + html;
    m.classList.remove("hidden");
  }
  function closeModal() {
    document.getElementById("modal").classList.add("hidden");
  }

  /* Späť v rámci appky; ak appka práve naštartovala na tejto obrazovke, ide na náhradnú adresu */
  function back(fallback) {
    if (navCount > 1) history.back();
    else location.hash = fallback || "#/home";
  }
  function navigated() { navCount++; }

  document.addEventListener("click", function (e) {
    if (e.target.classList && e.target.classList.contains("modal-backdrop")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  return { toast, modal, closeModal, back, navigated };
})();

(function () {
  /* ---------- router ---------- */
  function route() {
    const hash = location.hash || "#/home";
    const parts = hash.replace(/^#\//, "").split("/");
    const page = parts[0] || "home";

    // rozbehnutý test sa nezahodí bez opýtania (spodná navigácia, systémové Späť)
    const testRoute = window.Tests && Tests.active();
    if (testRoute && hash !== testRoute) {
      if (confirm("Ukončiť test? Rozpracované odpovede sa stratia.")) Tests.abandon();
      else { location.hash = testRoute; return; }
    }
    UI.closeModal();
    UI.navigated();
    document.body.classList.remove("in-test");

    // aktívna položka v spodnej navigácii
    const navMap = { home: "home", course: "course", module: "course", topic: "course", tests: "tests", test: "tests", diploma: "tests", tools: "tools", glossary: "tools", calc: "tools", cards: "tools", notes: "tools", settings: "tools", badges: "home" };
    document.querySelectorAll("#bottomnav a").forEach((a) => {
      a.classList.toggle("active", a.dataset.nav === (navMap[page] || "home"));
    });

    window.scrollTo(0, 0);

    switch (page) {
      case "home": Views.home(); break;
      case "course": Views.course(); break;
      case "module": Views.module_(parts[1]); break;
      case "topic": Views.topic(parts[1]); break;
      case "badges": Views.badges(); break;
      case "tests": Tests.hub(); break;
      case "test":
        if (parts[1] === "result") Tests.showLast();
        else if (parts[1] === "module") Tests.open(hash, "module", parts[2]);
        else if (parts[1] === "review") Tests.open(hash, "review");
        else Tests.open(hash, "final");
        break;
      case "diploma": Tests.diploma(); break;
      case "tools": Tools.hub(); break;
      case "glossary": Tools.glossary(); break;
      case "calc":
        if (parts[1] === "mortgage") Tools.calcMortgage();
        else if (parts[1] === "inflation") Tools.calcInflation();
        else Tools.calcCompound();
        break;
      case "cards": Tools.cards(); break;
      case "notes": Tools.notes(); break;
      case "settings": Tools.settings(); break;
      default: Views.home();
    }
  }

  window.addEventListener("hashchange", route);

  /* prístupnosť: klikateľné karty a riadky sa dajú ovládať aj klávesnicou a čítačkou obrazovky */
  function a11y(root) {
    root.querySelectorAll("[onclick]:not(button):not(a):not(input):not(textarea), .term").forEach(function (el) {
      if (!el.hasAttribute("role")) el.setAttribute("role", "button");
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    });
  }
  document.addEventListener("keydown", function (e) {
    const el = e.target;
    if ((e.key === "Enter" || e.key === " ") && el.getAttribute && el.getAttribute("role") === "button" && el.tagName !== "BUTTON") {
      e.preventDefault();
      el.click();
    }
  });

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    WS.applyTheme();
    document.documentElement.setAttribute("data-font", WS.font());

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () {
        if (WS.theme() === "auto") WS.applyTheme();
      });
    }

    window.addEventListener("offline", () => UI.toast("✈️ Si offline — appka funguje ďalej"));

    ["view", "modal-card"].forEach(function (id) {
      const el = document.getElementById(id);
      new MutationObserver(function () { a11y(el); }).observe(el, { childList: true, subtree: true });
    });

    route();

    /* service worker — offline režim + automatická aktualizácia */
    if ("serviceWorker" in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      var reloading = false;

      // keď novú verziu prevezme nový service worker, stránku sama obnovíme
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController || reloading) return; // pri prvej inštalácii netreba
        reloading = true;
        location.reload();
      });

      navigator.serviceWorker.register("sw.js").then(function (reg) {
        // pri každom spustení sa aktívne spýtaj, či nie je novšia verzia
        if (reg.update) reg.update().catch(function () {});
        reg.addEventListener("updatefound", function () {
          var nw = reg.installing;
          if (!nw || !hadController) return;
          nw.addEventListener("statechange", function () {
            if (nw.state === "installed") UI.toast("⬇️ Sťahujem novú verziu…");
          });
        });
      }).catch(function () { /* http://localhost bez https je ok */ });
    }
  });
})();
