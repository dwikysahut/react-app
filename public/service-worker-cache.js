/* eslint-disable no-undef */
/* eslint-disable no-restricted-globals */
const CACHE_NAME = "pwa-cache-v1";
const RUNTIME_CACHE = "pwa-runtime-v1";

// Assets yang akan di-cache saat install
const STATIC_ASSETS = ["/", "/index.html", "/manifest.json", "/favicon.ico"];

// Install event - cache static assets
self.addEventListener("install", (event) => {
  console.log("[Service Worker] Installing...");
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[Service Worker] Caching static assets");
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean old caches
self.addEventListener("activate", (event) => {
  console.log("[Service Worker] Activating...");
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME && cache !== RUNTIME_CACHE) {
              console.log("[Service Worker] Deleting old cache:", cache);
              return caches.delete(cache);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ============================================
// STRATEGI CACHING
// ============================================

// 1. CACHE FIRST (Cache, falling back to network)
// Cocok untuk: Static assets (CSS, JS, images, fonts)
// Cepat, tapi data bisa stale
function cacheFirst(request) {
  return caches.match(request).then((cached) => {
    return (
      cached ||
      fetch(request).then((response) => {
        return caches.open(RUNTIME_CACHE).then((cache) => {
          cache.put(request, response.clone());
          return response;
        });
      })
    );
  });
}

// 2. NETWORK FIRST (Network, falling back to cache)
// Cocok untuk: API calls, data yang sering berubah
// Selalu fresh, tapi butuh koneksi
function networkFirst(request) {
  return fetch(request)
    .then((response) => {
      return caches.open(RUNTIME_CACHE).then((cache) => {
        cache.put(request, response.clone());
        return response;
      });
    })
    .catch(() => {
      return caches.match(request);
    });
}

// 3. NETWORK ONLY (Always fetch from network)
// Cocok untuk: Real-time data, analytics
// Tidak ada fallback
function networkOnly(request) {
  return fetch(request);
}

// 4. CACHE ONLY (Always serve from cache)
// Cocok untuk: Pre-cached resources yang tidak berubah
function cacheOnly(request) {
  return caches.match(request);
}

// 5. STALE WHILE REVALIDATE
// Cocok untuk: Balance antara speed & freshness
// Serve cache instantly, update di background
function staleWhileRevalidate(request) {
  const fetchPromise = fetch(request).then((response) => {
    caches.open(RUNTIME_CACHE).then((cache) => {
      cache.put(request, response.clone());
    });
    return response;
  });

  return caches.match(request).then((cached) => cached || fetchPromise);
}

// Fetch event - routing berdasarkan strategi
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (!request.url.startsWith(self.location.origin)) {
    return;
  }

  // Route berdasarkan jenis request
  if (url.pathname.startsWith("/api/")) {
    // API: Network First
    event.respondWith(networkFirst(request));
  } else if (request.destination === "image") {
    // Images: Cache First
    event.respondWith(cacheFirst(request));
  } else if (url.pathname.match(/\.(css|js)$/)) {
    // CSS/JS: Stale While Revalidate
    event.respondWith(staleWhileRevalidate(request));
  } else if (url.pathname === "/analytics") {
    // Analytics: Network Only
    event.respondWith(networkOnly(request));
  } else {
    // Default: Cache First with fallback
    event.respondWith(
      cacheFirst(request).catch(() => {
        return caches.match("/index.html");
      })
    );
  }
});

// Push notification event
self.addEventListener("push", (event) => {
  console.log("[Service Worker] Push received");
  const data = event.data ? event.data.json() : { title: "Hello", body: "Default message" };

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/favicon.ico",
      badge: "/favicon.ico",
      vibrate: [200, 100, 200],
    })
  );
});

// Notification click event
self.addEventListener("notificationclick", (event) => {
  console.log("[Service Worker] Notification clicked");
  event.notification.close();

  event.waitUntil(clients.openWindow("/"));
});
