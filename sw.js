const CACHE_NAME = 'fontgenerate-v3';
const PNG_1X1 = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='), c => c.charCodeAt(0));

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname === '/icon-192.png' || url.pathname === '/icon-512.png') {
    e.respondWith(new Response(PNG_1X1, { headers: { 'Content-Type': 'image/png' } }));
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
