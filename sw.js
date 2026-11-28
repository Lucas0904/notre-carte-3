// Garde la carte disponible même sans réseau.
const CACHE = "notre-carte-v1";
const FICHIERS = ["./", "index.html", "contours.js", "lieux.js", "carte.js", "manifest.webmanifest", "icones/icone-192.png", "icones/icone-512.png", "icones/icone-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
// Réseau d'abord (pour voir les nouveaux souvenirs), cache en secours.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); return r; }).catch(() => caches.match(e.request)));
});
