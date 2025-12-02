// Service Worker para PWA de Órdenes de Café
const CACHE_NAME = 'cafe-pos-v5';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.webmanifest',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://i.imgur.com/dL35yv5.png',
  'https://i.imgur.com/I2XGH32.jpeg',
  'https://i.imgur.com/fLlfOPJ.png',
  'https://i.imgur.com/6MWV0co.png',
  'https://i.imgur.com/M9tpeWC.png',
  'https://i.imgur.com/gMfGyGf.png',
  'https://i.imgur.com/aFTr65n.png',
  'https://i.imgur.com/GGVgr2l.png',
  'https://i.imgur.com/qtqgfwk.png',
  'https://i.imgur.com/7IJj3H9.png',
  'https://i.imgur.com/EjPso2X.png',
  'https://i.imgur.com/4jyWYmQ.png',
  'https://i.imgur.com/LPAJqEE.png',
  'https://i.imgur.com/YOPpsZV.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
