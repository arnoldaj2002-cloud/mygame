// MyGame 1.7.0 - Offline-Zwischenspeicher (Seite immer zuerst aus dem Netz)
var CACHE = 'mygame-1.7.0';
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "lib/buzzer.js", "lib/fonts.css", "lib/fragen.js", "lib/fragen2.js", "lib/fragen3.js", "lib/fragen4.js", "lib/qrcode.js", "lib/rad.js", "lib/sound.js", "lib/spiele.js", "lib/team.js"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url), same = u.origin === location.origin;
  if (!same) return;
  var isPage = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname);
  if (isPage) {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
      if (r && r.ok) { var c = r.clone(); caches.open(CACHE).then(function (ch) { ch.put('index.html', c); }); }
      return r;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) { return hit || fetch(e.request); }));
});
