/* Dola Fashion v4 service worker — offline shell */
var CACHE = 'dola4-v1';
var CORE = ['./', 'index.html', 'style.css', 'assets/fonts.css', 'assets/css-views.css',
  'assets/js/data.js', 'assets/js/core.js', 'assets/js/anim.js', 'assets/js/home.js',
  'assets/js/views.js', 'assets/js/footer.js', 'assets/js/app.js', 'offline.html'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) { return hit || caches.match('offline.html'); });
    })
  );
});
