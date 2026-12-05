// LabelDesk service worker: network first, so updates arrive at once; the last copy opens when offline.
// The designer lives at /app/; the home page at /. Offline, either address opens the last copy of the designer.
const C = "ld-shell-v2", APP = "/app/";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll([APP, "/icons/icon.svg", "/icons/icon-192.png", "/manifest.webmanifest"])).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (r.mode === "navigate" && (u.pathname === "/" || u.pathname === APP)) {
    e.respondWith(fetch(r).then(res => { if (res.ok && u.pathname === APP) { const cp = res.clone(); caches.open(C).then(c => c.put(APP, cp)); } return res; })
      .catch(() => caches.match(APP)));
    return;
  }
  if (u.pathname.startsWith("/icons/")) e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
