const CACHE_NAME = "go3monkeys-offline-v52";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=52",
  "./i18n.js?v=52",
  "./names.js?v=52",
  "./xlsx-reader.js?v=52",
  "./supabase-client.js?v=52",
  "./curriculum-pack.js?v=52",
  "./curriculum-library.js?v=52",
  "./taiwan-map-data.js?v=52",
  "./taiwan-geo-quiz.js?v=52",
  "./store.js?v=52",
  "./script.js?v=52",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first strategy: always serves the freshest app when online (or in local Docker),
// and seamlessly falls back to the offline cache when travelling or without Wi-Fi.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
