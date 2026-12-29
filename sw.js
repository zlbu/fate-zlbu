/* FateLens service worker — v7 (PWA installable)
   Rule:
   · App shell, HTML, icons: straight to the network — never cached here.
   · /data/*.json (화투·트럼프·결단·전생·꿈·징조·풍수·택일 DB): cache-first + background refresh
     (stale-while-revalidate) — small static JSON, speeds up repeat tab opens and keeps them usable offline.
   · /api/*, payments, POST, cross-origin: never touched or cached. */
const SW_VERSION = 'fatelens-sw-v7';
const DATA_CACHE = 'fatelens-data-v7';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== DATA_CACHE).map(k => caches.delete(k)));
    } catch (_) {}
    await self.clients.claim();
  })());
});

function dataCacheFirst(event) {
  const req = event.request;
  return caches.open(DATA_CACHE).then((cache) => cache.match(req).then((cached) => {
    const network = fetch(req).then((res) => {
      if (res && res.ok) { try { cache.put(req, res.clone()); } catch (_) {} }
      return res;
    });
    if (cached) {
      /* 돌아온 응답으로 캐시를 조용히 갱신 */
      event.waitUntil(network.catch(() => {}));
      return cached;
    }
    return network.catch(() => cached || Response.error());
  }));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (url.pathname.startsWith('/data/') && url.pathname.endsWith('.json')) {
    event.respondWith(dataCacheFirst(event));
    return;
  }
  /* 그 외에는 모두 네트워크 직행 — 캐시 저장 없음 */
  event.respondWith(fetch(req));
});
