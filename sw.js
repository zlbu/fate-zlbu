/* FateLens service worker — v12 (PWA installable · fast repeat loads)
   Rule:
   · 정적 자산(/styles.css · /app.js · /data/*.json · /assets/* · 매니페스트·아이콘):
     cache-first + background refresh (stale-while-revalidate) — 한 번 받으면 다시는 기다리지 않는다.
   · HTML 문서(내비게이션): 캐시가 있으면 즉시 그 캐시로 열고(stale-while-revalidate),
     뒤에서 새 HTML 을 받아 캐시를 갱신한다. 다음 열기부터 새 버전이 적용된다.
     캐시가 없으면 네트워크에서 받아 캐시에 넣는다. ?owner=… 주소는 캐시하지 않는다.
   · /api/*, payments, POST, cross-origin: never touched or cached. */
const SW_VERSION = 'fatelens-sw-v12';
const STATIC_CACHE = 'fatelens-static-v12';
const HTML_CACHE = 'fatelens-html-v12';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== STATIC_CACHE && k !== HTML_CACHE).map(k => caches.delete(k)));
    } catch (_) {}
    await self.clients.claim();
  })());
});

/* cache-first + background refresh */
function staleWhileRevalidate(event, cacheName) {
  const req = event.request;
  return caches.open(cacheName).then((cache) => cache.match(req).then((cached) => {
    const network = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok && res.status === 200) { try { cache.put(req, res.clone()); } catch (_) {} }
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

/* navigation: cached HTML first, refresh in background; network first when nothing cached
   (내비게이션 Request 는 fetch() 에 그대로 넘길 수 없어 같은 URL 의 일반 GET Request 를 새로 만든다) */
function htmlStaleWhileRevalidate(event) {
  const req = event.request;
  const netReq = new Request(req.url, {
    method: 'GET',
    credentials: 'same-origin',
    headers: { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }
  });
  return caches.open(HTML_CACHE).then((cache) => cache.match(req).then((cached) => {
    const network = fetch(netReq).then((res) => {
      if (res && res.ok && res.status === 200) { try { cache.put(req, res.clone()); } catch (_) {} }
      return res;
    });
    if (cached) {
      event.waitUntil(network.catch(() => {}));
      return cached;
    }
    return network.catch(() => new Response(
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FateLens</title><p style="font-family:sans-serif;padding:24px;text-align:center">FateLens — 오프라인 상태입니다. 연결 후 다시 열어 주세요.</p>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    ));
  }));
}

function isCachedAsset(pathname) {
  if (pathname === '/styles.css' || pathname === '/app.js' || pathname === '/app-tabs.js') return true;
  if (pathname.startsWith('/data/') && pathname.endsWith('.json')) return true;
  if (pathname.startsWith('/assets/cards/') && /\.(webp|json|svg|png)$/i.test(pathname)) return true;
  if (pathname.startsWith('/assets/coins/') && /\.(svg|webp|png)$/i.test(pathname)) return true;
  if (pathname === '/manifest.json' || pathname === '/icon-192.png' || pathname === '/icon-512.png') return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (isCachedAsset(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event, STATIC_CACHE));
    return;
  }
  /* HTML 문서(내비게이션) — 오너 코드 주소는 캐시하지 않고 그대로 네트워크로 보낸다 */
  const isNav = req.mode === 'navigate' || req.destination === 'document';
  if (isNav || (req.headers.get('accept') || '').indexOf('text/html') >= 0) {
    if (url.searchParams.has('owner')) { event.respondWith(fetch(req)); return; }
    event.respondWith(htmlStaleWhileRevalidate(event));
    return;
  }
  /* 그 외에는 모두 네트워크 직행 — 캐시 저장 없음 */
  event.respondWith(fetch(req));
});
