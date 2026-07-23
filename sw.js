const CACHE_NAME = 'hutang-piutang-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
];

// Saat instal, simpan file ke memori HP
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Saat dibuka, ambil dari memori HP (tidak butuh internet)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
