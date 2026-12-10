// 離線快取：首次打開（需連網）後，之後沒有網路也能使用。更新 surface-dev.html 後請把 CACHE 版本號 +1。
const CACHE = 'surface-dev-v4';
const FILES = ['./surface-dev.html', 'surface-dev.manifest.json', 'surface-dev-icon-192.png', 'surface-dev-icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('surface-dev-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('./surface-dev.html'))));
});
