// Service worker : l'appli fonctionne hors ligne une fois installée.
// Stratégie « stale-while-revalidate » : on répond tout de suite depuis le cache,
// puis on met le cache à jour en arrière-plan. Changer VERSION force un nouveau cache.
const VERSION = 'vamos-v11';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css', 'js/srs.js', 'js/app.js',
  'data/a1.js', 'data/a2.js', 'data/b1.js', 'data/b2.js', 'data/c1.js', 'data/placement.js', 'data/pieges.js', 'data/historias.js', 'data/pronunciacion.js', 'data/verbos.js', 'data/dialogos.js', 'data/escucha.js', 'js/conj.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res && res.ok && new URL(req.url).origin === location.origin) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  }));
});
