const CACHE_NAME = 'gws-explore-cache-v1';
const STATIC_RESOURCES = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/src/index.css',
  '/src/App.tsx',
  '/src/data.ts',
  '/src/types.ts',
];

// Install Service Worker and pre-cache key static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_RESOURCES);
    }).then(() => {
      return self.skipWaiting();
    })
  );
});

// Activate and clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Intercept fetch requests
self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // Skip non-GET requests or chrome-extension/internal schemes
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  // Strategy: Network-First for API calls, map assets, and Unsplash plant images
  const isDynamicOrExternal = 
    requestUrl.origin !== self.location.origin ||
    requestUrl.pathname.includes('/api/') ||
    event.request.url.includes('unsplash.com') ||
    event.request.url.includes('googleapis.com') ||
    event.request.url.includes('gstatic.com');

  if (isDynamicOrExternal) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          // If successful network response, clone and cache it for future offline use
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // If offline / connection timeout, try returning from cache
          return caches.match(event.request);
        })
    );
  } else {
    // Strategy: Stale-While-Revalidate for local assets (HTML, bundle JS, styles, local assets)
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache);
              });
            }
            return networkResponse;
          })
          .catch(() => {
            // Silently absorb network failures for background revalidation
          });

        return cachedResponse || fetchPromise;
      })
    );
  }
});
