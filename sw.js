// Service worker for sUAS Flight Log.
//
// Makes the app installable and usable offline. The page itself is fetched
// network-first so a new deploy shows up as soon as you're online; static
// assets and the CDN libraries are cache-first and runtime-cached, so once
// they've loaded the app (including PDF/xlsx export) also works offline.
//
// Bump CACHE when the core file list changes to retire old caches.
const CACHE = 'suas-flight-log-v1';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var isHTML = req.mode === 'navigate' ||
               (req.headers.get('accept') || '').indexOf('text/html') >= 0;

  if (isHTML) {
    // Network-first: newest deploy when online, cached shell when offline.
    e.respondWith(
      fetch(req)
        .then(function (r) {
          var copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
          return r;
        })
        .catch(function () {
          return caches.match(req).then(function (m) { return m || caches.match('./index.html'); });
        })
    );
    return;
  }

  // Everything else (icons, fonts, jsPDF, SheetJS): cache-first, cache on miss.
  e.respondWith(
    caches.match(req).then(function (m) {
      return m || fetch(req).then(function (r) {
        if (r && (r.ok || r.type === 'opaque')) {
          var copy = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return r;
      }).catch(function () { return m; });
    })
  );
});
