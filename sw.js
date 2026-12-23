/* Offline support for ti-30xs-emulator.
   Every cache this app makes starts with "ti-30xs-emulator-". Other apps on this
   web address have their own caches, and this file never opens or deletes them. */
const PREFIX = 'ti-30xs-emulator-';
const CACHE = PREFIX + 'v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const SCOPE = new URL('./', self.location.href).href;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Open instantly from the saved copy, then quietly fetch a newer copy for next time.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? './index.html' : req;
    const saved = await cache.match(key, { ignoreSearch: true });
    const update = fetch(req.mode === 'navigate' ? new Request('./index.html', { cache: 'no-cache' }) : new Request(req, { cache: 'no-cache' }))
      .then(async res => { if (res.ok) await cache.put(key, res.clone()); return res; });
    if (saved) { event.waitUntil(update.catch(() => {})); return saved; }
    return update;
  })());
});
