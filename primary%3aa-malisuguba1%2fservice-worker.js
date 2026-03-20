const CACHE_NAME = 'sugu-telimani-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/client.html',
  '/admin.html',
  '/auth.html',
  '/paiement.html',
  '/style.css',
  '/script.js',
  '/manifest.js'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});