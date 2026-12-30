/* Keeps the app on the phone so it opens with no connection. Holds only the empty app, never any logs. */
const NAME = 'mm-bed503ef9249', MORE = ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const fresh = u => new Request(u, { cache: 'reload' });
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(async c => { await c.add(fresh('./')); await Promise.allSettled(MORE.map(u => c.add(fresh(u)))); await skipWaiting(); })));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mm-') && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(caches.open(NAME).then(async c => (e.request.mode === 'navigate' ? await c.match('./') : await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
