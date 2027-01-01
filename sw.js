/**
 * Chattogram Portal — Service Worker (sw.js)
 * - Lean fail-safe precache (excludes oversized 512px/OG images)
 * - Network-First with 3.5s AbortController timeout for HTML navigations
 * - Bounded Dynamic Cache (max 50 entries) + Stale-While-Revalidate for assets
 */

const CACHE_VERSION = 'ctg-portal-v4.7.0';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const DYNAMIC_CACHE = `${CACHE_VERSION}-dynamic`;
const MAX_DYNAMIC_ENTRIES = 150;

const PRECACHE_URLS = [
  './',
  './index.html',
  './emergency.html',
  './privacy.html',
  './about.html',
  './advertise.html',
  './js/share.js',
  './js/analytics-config.js',
  './patenga-guide.html',
  './crb-guide.html',
  './khoiyachora-guide.html',
  './cu-shuttle-guide.html',
  './chandranath-guide.html',
  './parki-guide.html',
  './foys-lake-guide.html',
  './batali-dc-hill-guide.html',
  './war-cemetery-guide.html',
  './sitakunda-day-tour-guide.html',
  './mirsarai-waterfalls-guide.html',
  './sandwip-guide.html',
  './mezbani-guide.html',
  './hospitals-guide.html',
  './train-guide.html',
  './upazila-sitakunda.html',
  './upazila-mirsarai.html',
  './upazila-fatikchhari.html',
  './upazila-fatikchhari-uttar.html',
  './upazila-hathazari.html',
  './upazila-raozan.html',
  './upazila-rangunia.html',
  './upazila-sandwip.html',
  './upazila-anwara.html',
  './upazila-banshkhali.html',
  './upazila-patiya.html',
  './upazila-karnaphuli.html',
  './upazila-boalkhali.html',
  './upazila-chandanaish.html',
  './upazila-satkania.html',
  './upazila-lohagara.html',
  './js/daily-widget.js?v=4.6.0',
  './404.html',
  './css/style.css?v=4.6.1',
  './js/data.js?v=4.2.0',
  './js/place-photos.js?v=4.2.0',
  './js/i18n.js?v=4.6.1',
  './js/chatbot-kb.js?v=4.7.0',
  './js/app.js?v=4.7.0',
  './js/engage.js?v=4.6.1',
  './js/emergency.js?v=4.2.0',
  './manifest.json',
  './icons/ctg-portal-favicon.png',
  './icons/ctg-portal-main-logo.png',
  './icons/ctg-portal-main-logo-dark.png',
  './icons/icon-192.png'
];

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await Promise.all(keys.slice(0, keys.length - maxItems).map(k => cache.delete(k)));
    }
  } catch (_) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          }).catch(() => {})
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== STATIC_CACHE && name !== DYNAMIC_CACHE)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) return;

  // Bypass external map tile servers
  if (url.hostname.includes('tile.openstreetmap.org') ||
      url.hostname.includes('arcgisonline.com') ||
      url.hostname.includes('cartocdn.com')) {
    return;
  }

  // Strategy 1: Network-First with 3.5s timeout for HTML navigation & JSON
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html') || url.pathname.endsWith('.json')) {
    event.respondWith((async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      try {
        const networkResponse = await fetch(request, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(DYNAMIC_CACHE).then((c) => {
            c.put(request, clone);
            trimCache(DYNAMIC_CACHE, MAX_DYNAMIC_ENTRIES);
          });
        }
        return networkResponse;
      } catch (_) {
        clearTimeout(timeoutId);
        const cached = await caches.match(request);
        if (cached) return cached;
        return caches.match('./index.html');
      }
    })());
    return;
  }

  // Strategy 2: Stale-While-Revalidate for CSS, JS, Icons
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(request, { cache: 'no-cache' })
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const clone = networkResponse.clone();
              caches.open(DYNAMIC_CACHE).then((c) => {
                c.put(request, clone);
                trimCache(DYNAMIC_CACHE, MAX_DYNAMIC_ENTRIES);
              });
            }
          })
          .catch(() => {});
        return cachedResponse;
      }
      return fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(DYNAMIC_CACHE).then((c) => {
              c.put(request, clone);
              trimCache(DYNAMIC_CACHE, MAX_DYNAMIC_ENTRIES);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }));
    })
  );
});
