/* App shell cache. Relative URLs follow this file, including on a project subpath. */
const CACHE = "goldbox-v1";

const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL.filter((item) => item !== "./index.html"));
      try {
        const response = await fetch("./index.html", { cache: "reload" });
        if (response.ok && !response.redirected) {
          await cache.put("./index.html", response);
        }
      } catch (error) {
        /* The directory URL already covers the start page. */
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const cachedPromise = caches.match(request);
  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok && response.type === "basic" && !response.redirected) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
      }
      return response;
    })
    .catch(() => null);

  event.waitUntil(networkPromise.then(() => undefined));

  event.respondWith(
    (async () => {
      const cached = await cachedPromise;
      if (cached) return cached;

      const response = await networkPromise;
      if (response) return response;

      if (request.mode === "navigate") {
        const fallback = (await caches.match("./index.html")) || (await caches.match("./"));
        if (fallback) return fallback;
      }

      return new Response("오프라인 상태입니다.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    })()
  );
});
