const CACHE_NAME = 'trail-hud-shell-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  'https://fastly.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css',
  'https://fastly.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js',
  'https://fastly.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== 'trail-hud-tiles-v1').map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  if (url.includes('api.open-meteo.com')) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok && (url.startsWith(self.location.origin) || url.includes('jsdelivr.net'))) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
