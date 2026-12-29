/* FateLens service worker — minimal pass-through.
   Purpose: make the app installable to the home screen.
   Rule: no precache, no offline cache, never store API / payment / report data. */
const SW_VERSION = 'fatelens-sw-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Only same-origin GET navigations/assets go straight to the network.
  // Everything else (API, payment, POST, cross-origin) is left untouched to the browser.
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  // Pass-through: always network, no Cache Storage reads or writes.
  event.respondWith(fetch(req));
});
