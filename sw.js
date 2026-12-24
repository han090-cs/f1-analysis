// F1 Analysis service worker (static Vercel/GitHub Pages export).
// ROOT-CAUSE FIX (2026-12-25, "track map doesn't work on Vercel"):
// the old worker was cache-first for EVERYTHING same-origin, including
// index.html, under a fixed cache name that never changed between
// releases. After a redeploy the browser kept serving the OLD index.html
// from cache; that index referenced the OLD hashed chunk names, which no
// longer exist on the new deployment, so the entry script 404'd and the
// first tab (track map) never rendered. It bit hardest on the Vercel
// origin because that origin had been visited across many redeploys.
// Rules now:
//  - navigations / index.html: NETWORK-FIRST (fresh shell always wins,
//    cache is only an offline fallback);
//  - hashed assets/ chunks: cache-first (immutable by name);
//  - sw.js itself: never cached by the worker;
//  - API/data: network-first, only successful responses cached;
//  - CACHE name is stamped by build.mjs with the entry hash, so every
//    release purges the previous cache on activate.
const CACHE = "f1-analysis-main-m08m1cth";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(["./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./og.png"]).catch(() => undefined),
    ),
  );
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  const isApi = ["jolpi.ca", "openf1.org", "open-meteo.com", "rainviewer.com"].some((h) => url.hostname.includes(h));
  if (isApi) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request)),
    );
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return; // always fresh from network
  const isNavigation =
    event.request.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html");
  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }
  // Hashed chunks + static files: cache-first (names are immutable).
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        }),
    ),
  );
});
