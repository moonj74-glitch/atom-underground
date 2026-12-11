/* Atom Underground: offline support. After one visit with internet, the game also opens without it.
   The game itself: network first, so an update is never hidden behind an old copy; the saved copy only when offline.
   The fonts are inside index.html, so nothing else is fetched. Saves live in localStorage and are never touched here. */
const CACHE = 'au-offline-1';
const CORE = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];
const keep = (req, res) => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { }); };
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => { })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('au-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Jason's local Talk-with-a-friend helper marks its pages no-store and answers under /ai-friend/: never cached.
  if (u.origin === self.location.origin && !u.pathname.startsWith('/ai-friend/')) {
    e.respondWith(fetch(r).then(res => { if (res.ok && !/no-store/i.test(res.headers.get('Cache-Control') || '')) keep(r, res); return res; }).catch(() =>
      caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : null)).then(m => m || Response.error())));
  }
});
