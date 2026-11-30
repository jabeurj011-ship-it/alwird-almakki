const CACHE_NAME = 'alwird-almakki-v2';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './config.js',
  './quran_data.js',
  './tafsir.js',
  './khatma.js',
  './baqarah.js',
  './mushaf_reader.js',
  './alarm.js',
  './app.js',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => {
      return cached || fetch(e.request);
    })
  );
});
