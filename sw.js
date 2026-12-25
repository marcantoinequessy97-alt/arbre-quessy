// Réseau d'abord, copie locale si on est hors ligne : une mise à jour paraît dès la prochaine ouverture.
const CACHE = "arbre-quessy";
const FICHIERS = ["./", "index.html", "style.css", "app.js", "donnees.js", "proches.js", "photos.js", "interactif.js", "carte.js", "adn.js", "quiz.js", "celebrites.js", "anecdotes.js", "manifest.webmanifest", "icone.svg", "icone-192.png", "icone-512.png", "fonts/playfair.woff2", "fonts/source-sans.woff2"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS))); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copie))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
