// Cache only this version's fixed, same-origin static assets; never arbitrary requests.
const CACHE = "ham-asteroid-preview-v3";
const ASSETS = ["./","./index.html","./styles.css","./game.js","./sound.js","./game.wasm","./manifest.webmanifest","./icon-192.png","./icon-512.png","./source.tar.gz","./specification.md","./cartridge-specification.md","./hgl-specification.md","./hgl-specification.html","./LICENSE"];
const KNOWN = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith("ham-asteroid-preview-") && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if(event.request.method !== "GET" || !KNOWN.has(event.request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request);
    if (cached) return cached;
    return fetch(event.request);
  }));
});
