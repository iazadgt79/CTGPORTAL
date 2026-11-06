/**
 * Chattogram Portal — Service Worker (sw.js)
 * Intelligent Caching Strategy:
 * - Network-First with Cache Fallback for HTML documents & data (ensures real-time updates for emergency hotlines)
 * - Stale-While-Revalidate for static CSS, JS, fonts, and icons (blazing fast load)
 */

const CACHE_VERSION = 'ctg-portal-v2.9.3';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const DYNAMIC_CACHE = `${CACHE_VERSION}-dynamic`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './emergency.html',
  './css/style.css?v=2.8.0',
  './js/data.js?v=2.8.0',
  './js/i18n.js?v=2.8.0',
  './js/app.js?v=2.8.0',
  './js/engage.js?v=2.8.0',
  './manifest.json',
  './icons/ctg-portal-favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable.png',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/leaflet.js',
  'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Tiro+Bangla&family=IBM+Plex+Mono:wght@500;600&display=swap'
];

// Install Event: Pre-cache App Shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[SW] Pre-caching static app shell');
      return cache.addAll(PRECACHE_URLS);
    })
  );
  self.skipWaiting();
});

// Activate Event: Clear Stale Caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== STATIC_CACHE && key !== DYNAMIC_CACHE) {
            console.log('[SW] Deleting obsolete cache:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Strategy 1: Network-First for HTML navigation & JSON data
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html') || url.pathname.endsWith('.json')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match(request).then((cachedResponse) => {
            if (cachedResponse) return cachedResponse;
            // Offline fallback
            return caches.match('./index.html');
          });
        })
    );
    return;
  }

  // Strategy 2: Stale-While-Revalidate for CSS, JS, Images, Fonts
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          // Network fail, already handled by cachedResponse if available
        });

      return cachedResponse || fetchPromise;
    })
  );
});
