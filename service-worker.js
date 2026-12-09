const CACHE_NAME = "quran-portal-shell-v7";
const SHELL = ["./", "./index.html", "./assets/css/styles.css", "./assets/js/app.js", "./assets/js/features.js", "./assets/css/features.css", "./assets/images/icon.svg", "./assets/images/icon-192.png", "./assets/images/icon-512.png", "./manifest.webmanifest"];
const NAV_TIMEOUT_MS = 4000;

self.addEventListener("install", (event) => event.waitUntil((async () => {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(SHELL);
  await self.skipWaiting();
})()));

self.addEventListener("activate", (event) => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
  await self.clients.claim();
})()));

const offlineResponse = () => new Response("أنت غير متصل بالإنترنت.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), NAV_TIMEOUT_MS)),
    ]);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    return (await cache.match(request)) || (await cache.match(new URL("./index.html", self.registration.scope).href)) || offlineResponse();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const refresh = fetch(request).then((response) => {
    if (response.ok && response.type === "basic") cache.put(request, response.clone());
    return response;
  }).catch(() => null);
  if (cached) return cached;
  return (await refresh) || new Response("", { status: 503, statusText: "Offline" });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  // Never intercept: non-GET, cross-origin (APIs, audio CDNs), API paths, or Range requests (audio seeking).
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.includes("/api/") || request.headers.has("range")) return;
  event.respondWith(request.mode === "navigate" ? networkFirst(request) : staleWhileRevalidate(request));
});
