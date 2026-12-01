/* WallStreet — service worker: offline-first so stale-while-revalidate aktualizáciou */
const VERSION = "ws-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./js/state.js",
  "./js/render.js",
  "./js/views.js",
  "./js/tests.js",
  "./js/tools.js",
  "./js/app.js",
  "./data/m01.js",
  "./data/m02.js",
  "./data/m03.js",
  "./data/m04.js",
  "./data/m05.js",
  "./data/m06.js",
  "./data/m07.js",
  "./data/m08.js",
  "./data/m09.js",
  "./data/m10.js",
  "./data/glossary.js",
  "./data/finaltest.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" obchádza HTTP cache prehliadača, takže sa naozaj stiahnu čerstvé súbory
  const fresh = ASSETS.map((u) => new Request(u, { cache: "reload" }));
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(fresh).catch(() => c.addAll(ASSETS)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const refresh = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(VERSION).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => null);
      // offline-first: vráť cache hneď, na pozadí sa aktualizuje
      return cached || refresh.then((res) => {
        if (res) return res;
        if (req.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 504 });
      });
    })
  );
});
