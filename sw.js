/* Hors ligne : la page et le code viennent du reseau d'abord, les images du cache d'abord. Les videos ne sont jamais gardees. */
const C = 'cht-v5';
const BASE = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'manifest.json', 'font/marque.woff2', 'img/avatar.webp', 'img/rond.webp', 'img/icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/v/')) return;
  const reseau = () => fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; });
  const image = /\.(webp|png|woff2)$/.test(u.pathname);
  e.respondWith(image ? caches.match(e.request).then(r => r || reseau()) : reseau().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
