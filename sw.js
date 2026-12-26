// Keeps the whole game on the device. Change VERSION whenever the game changes.
const VERSION = 'mending-monsters-6', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'guide.html', ...['saved', 'walk', 'pad', 'board', 'mini', 'portal', 'ios-lines', 'ios-menu', 'ios-share', 'ios-add'].map(n => `guide/${n}.jpg`)];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mending-monsters-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? c.match('./') : null) || fetch(e.request))));
});
