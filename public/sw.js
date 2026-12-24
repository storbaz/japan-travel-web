const CACHE_NAME = "japan-travel-v9";
const API_CACHE = "japan-travel-api-v2";
const MAPS_CACHE = "japan-travel-maps-v1";

const PRECACHE_URLS = [
  "/",
  "/phrases",
  "/budget",
  "/events",
  "/food",
  "/transport",
  "/emergency",
  "/weather",
  "/currency",
  "/visa",
  "/packing",
  "/login",
  "/register",
  "/search",
  "/translator",
  "/map",
  "/restaurants",
  "/tips",
  "/favorites",
  "/itineraries",
  "/expenses",
  "/profile",
  "/freaky",
  "/flights",
  "/trip-planner",
  "/seasons",
  "/sports",
  "/culture",
  "/history",
  "/nature",
  "/shopping",
  "/reservations",
  "/jr-pass",
  "/wallet",
  "/authentic",
  "/today",
  "/free-tours",
  "/about",
  "/contact",
  "/survival-kit",
  "/allergy-card",
  "/cash-card-map",
  "/community",
  "/forgot-to-buy",
  "/shared-expenses",
  "/blog",
  "/offline",
  "/logo-nav.png",
];

const OFFLINE_PAGES = ["/", "/offline", "/phrases", "/emergency", "/allergy-card", "/itineraries"];
const OFFLINE_DATA = [
  ...["basico", "restaurante", "compras", "transporte", "hotel", "emergencia"].map((c) => `/api/content/culture/phrases?category=${c}`),
  ...["contacts", "phrases", "hospitals", "tips"].map((name) => `/api/content/emergency/${name}`),
  "/api/content/culture/allergies",
];

async function saveAssets(cache, path) {
  const page = await cache.match(path);
  if (!page) return;
  const assets = new Set((await page.text()).match(/\/_next\/static\/[^"'\\\s)]+\.(?:js|css|woff2)/g));
  await Promise.allSettled([...assets].map(async (url) => (await cache.match(url)) || cache.add(url)));
}

async function saveForOffline() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)));
  await Promise.allSettled(OFFLINE_PAGES.map((path) => saveAssets(cache, path)));
  const data = await caches.open(API_CACHE);
  await Promise.allSettled(OFFLINE_DATA.map((url) => data.add(url)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(saveForOffline());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== API_CACHE && key !== MAPS_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Google Maps tiles — cache aggressively for offline
  if (
    url.hostname.includes("googleapis.com") &&
    (url.pathname.includes("/maps/") || url.pathname.includes("/tile") || url.pathname.includes("maps.googleapis.com"))
  ) {
    event.respondWith(
      caches.open(MAPS_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          }).catch(() => new Response("", { status: 503 }));
        })
      )
    );
    return;
  }

  // OpenStreetMap tiles — cache for offline
  if (url.hostname.includes("tile.openstreetmap.org")) {
    event.respondWith(
      caches.open(MAPS_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          }).catch(() => new Response("", { status: 503 }));
        })
      )
    );
    return;
  }

  // API requests — cache with network-first strategy
  if (url.pathname.startsWith("/v1/") || url.pathname.startsWith("/api/content/")) {
    event.respondWith(
      caches.open(API_CACHE).then((cache) =>
        fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(async () =>
            (await cache.match(request)) ||
            new Response(JSON.stringify({ error: "Sin conexion" }), { status: 503, headers: { "Content-Type": "application/json" } })
          )
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname === "/logo-nav.png") {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }))
    );
    return;
  }

  // Pages — network first, so visitors always get the latest version
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok && PRECACHE_URLS.includes(url.pathname)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(url.pathname, copy));
        }
        return response;
      }).catch(async () =>
        (await caches.match(url.pathname)) || (await caches.match("/offline")) || new Response("Sin conexion", { status: 503 })
      )
    );
  }
});
