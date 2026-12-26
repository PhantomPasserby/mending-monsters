// Keeps the whole game on the device. Change the version in build.py whenever the game changes.
const NAME = 'quokka-toolbox-', VERSION = NAME + '1', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// The game registers this file as sw.js?own. Without that, an old copy of Mending Monsters' offline
// helper answered this address with the wrong game, so load the page again once this one is in charge.
const wrong = !self.location.search;
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(NAME) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(() => wrong && self.clients.matchAll({type: 'window'})).then(cs => {
  // Not waited for: the reload can't be answered until this step has finished
  for (const c of cs || []) if (c.url.startsWith(self.registration.scope) && c.navigate) c.navigate(c.url).catch(() => {});
})));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? c.match('./') : null) || fetch(e.request))));
});
