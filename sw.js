/* =========================================================
   WAIT-10 Service Worker (PWA Offline + Font UNBOUND + Tự cập nhật)
   - Giao diện, Google Fonts (Anton, Be Vietnam Pro), tài liệu, WAIT-10, Mini Game chạy được khi offline.
   - Các API AI (/api/*, /health) luôn đi mạng trực tiếp, không cache.
   ========================================================= */
const CACHE_NAME = 'wait10-miniapp-v10';
const PRECACHE_URLS = [
  '/',
  '/manifest.webmanifest',
  '/static/icons/favicon.svg?v=2',
  '/static/icons/icon-192.png?v=2',
  '/static/icons/icon-512.png?v=2',
  '/static/icons/icon-maskable-512.png?v=2',
  '/static/icons/apple-touch-icon.png?v=2',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache Google Fonts (Anton & Be Vietnam Pro) để giao diện UNBOUND giữ đúng font khi Offline
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then(cached => {
        const net = fetch(req).then(res => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // Chỉ xử lý request cùng nguồn; bỏ qua hoàn toàn API AI và /health
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname === '/health') return;

  // Trang HTML chính: Network-First bỏ qua HTTP cache cũ để luôn nhận bản cập nhật mới nhất
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html') {
    event.respondWith(
      fetch(new Request(req, { cache: 'no-store' }))
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('/', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('/').then(cached => cached || caches.match(req)))
    );
    return;
  }

  // Tài nguyên tĩnh (icons, manifest): Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then(cached => {
      const networkFetch = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
