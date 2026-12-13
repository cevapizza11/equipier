// Service worker — Moule & Smile Espace équipier
// Change CACHE à chaque livraison pour forcer la mise à jour chez les équipiers
const CACHE = 'eq-v2026-12-13-01';
const ASSETS = [
  './',
  './index.html',
  './livret-defaut.js',
  './manifest.json',
  './icon-equipier-180.png',
  './icon-equipier.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  // Jamais de cache pour Firebase / Firestore (données en direct)
  if (url.includes('firestore') || url.includes('googleapis') || url.includes('gstatic')) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (e.request.method === 'GET' && r.ok) {
        const cp = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, cp)).catch(() => {});
      }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
