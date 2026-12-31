// GitHub Pages projects share an origin. Only manage this app's own caches.
const scope = self.registration.scope;
const prefix = 'washapp:' + scope + ':';
const cacheName = prefix + 'v2-c043ff39ea90aef5';
const home = new URL('index.html', scope).href;
const files = [
  "app.js",
  "art.js",
  "common.js",
  "cs.js",
  "fonts/archivo-latin-ext-standard-normal.woff2",
  "fonts/archivo-latin-standard-normal.woff2",
  "fonts/fonts.css",
  "fonts/ibm-plex-mono-latin-500-normal.woff2",
  "fonts/ibm-plex-mono-latin-600-normal.woff2",
  "fonts/ibm-plex-mono-latin-ext-500-normal.woff2",
  "fonts/ibm-plex-mono-latin-ext-600-normal.woff2",
  "guide.js",
  "gym.js",
  "home.js",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/laundry.svg",
  "icons/maskable-512.png",
  "icons/washer.svg",
  "index.html",
  "learning.css",
  "learning.js",
  "lessons.js",
  "library.js",
  "logic.js",
  "machine.js",
  "manifest.webmanifest",
  "preferences.js",
  "prep.js",
  "pwa.js",
  "reasons.js",
  "simulator.js",
  "storage.js",
  "styles.css",
  "timer.js",
  "ui.css",
  "wash.js"
].map(file => new URL(file, scope).href);

self.addEventListener('message', event => {
  if (event.data === 'activate') event.waitUntil(self.skipWaiting());
});

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(files.map(url => new Request(url, { cache: 'reload' })))
  ).then(async () => {
    if (await caches.has(prefix + 'v1')) await self.skipWaiting();
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  // Tab links, home screen shortcuts and /index.html use the same document.
  const key = url.href === scope ? home : url.href;
  if (!files.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(key) || fetch(event.request);
  })());
});
