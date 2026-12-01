// 晨諾創意 Sincerity Design — Service Worker 資產緩衝快取 v2026.11
// 策略：圖片與字型 CacheFirst；JSON/CSS/JS StaleWhileRevalidate；HTML NetworkFirst
const CACHE_VERSION = 'sd-live-v1';
const IMAGE_CACHE = CACHE_VERSION + '-images';
const STATIC_CACHE = CACHE_VERSION + '-static';
const MAX_IMAGE_ENTRIES = 80;

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/js/site-loader.js',
  '/images/logo_dark_transparent.png',
  '/images/logo_light_transparent.png',
  '/images/uploads/hero_0.webp',
  '/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const valid = new Set([IMAGE_CACHE, STATIC_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => (valid.has(k) ? null : caches.delete(k)))))
      .then(() => self.clients.claim())
  );
});

async function trimCache(name, maxItems) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  if (keys.length > maxItems) {
    await cache.delete(keys[0]);
    await trimCache(name, maxItems);
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.startsWith('/admin/')) return; // 後台不走快取

  const isImg = req.destination === 'image' || /\.(webp|png|jpe?g|svg|avif|ico)$/i.test(url.pathname);
  const isFont = req.destination === 'font' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (isImg || isFont) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          if (res && (res.ok || res.type === 'opaque')) {
            cache.put(req, res.clone());
            trimCache(IMAGE_CACHE, MAX_IMAGE_ENTRIES);
          }
          return res;
        } catch {
          return hit || Response.error();
        }
      })
    );
    return;
  }

  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('/index.html')))
    );
    return;
  }

  if (url.origin === self.location.origin && /\.(js|css|json)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        const net = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
