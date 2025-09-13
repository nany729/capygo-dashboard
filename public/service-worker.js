const CACHE_NAME = "capygo-cache-v1";
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/img/logo.png",
  "/img/logo-192.png",
  "/img/logo-512.png",
  "/assets/styles.css"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(keys.map((key) => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Ignore non http/https requests (e.g. chrome-extension://)
  try {
    const url = new URL(event.request.url);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return;
    }
  } catch (e) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        // Clone before caching
        try {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone).catch(()=>{});
          });
        } catch (e) {
          // ignore caching errors
        }
        return networkResponse;
      }).catch(() => cachedResponse);
    })
  );
});
