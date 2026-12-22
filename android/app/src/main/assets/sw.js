// Jarvis AI Service Worker for PWA - v2.0 with Workbox-style strategies
const CACHE_NAME = 'jarvis-ai-pwa-v203';
const CACHE_MAX_AGE_DAYS = 30;
const MAX_ENTRIES = {
  static: 50,
  cdn: 30,
  partials: 20,
  images: 100,
};

// Vỏ ứng dụng + CSS lõi + thư viện vendored cần cho chat đầu tiên: tồn tại ở CẢ bản dev (root) lẫn bản prod (dist)
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.webp',
  './icon-512.webp',
  './css/tokens.css',
  './css/style.css',
  './assets/vendor/marked.min.js',
  './assets/vendor/highlight.min.js',
];

// Các domain bypass SW (direct network)
const BYPASS_DOMAINS = [
  'googleapis.com',
  'tavily.com',
  'jina.ai',
  'serper.dev',
  'brave.com',
  'api.github.com',
  'gist.githubusercontent.com',
  'integrate.api.nvidia.com',
  'freebuff.site',
  'openrouter.ai',
  'generativelanguage.googleapis.com',
];

// Nguồn sự thật duy nhất: asset mà chính index.html của BẢN ĐANG CHẠY tham chiếu.
// Chấp nhận cả đường dẫn "./x" lẫn "x" (tương đối không dấu chấm), và loại bỏ
// URL tuyệt đối (http(s)://...) để không precache nhầm CDN.
async function discoverAssets() {
  const urls = new Set(STATIC_ASSETS);
  let found = 0;
  try {
    const res = await fetch('./index.html', { cache: 'no-store' });
    if (res.ok) {
      const html = await res.text();
      const re =
        /(?:src|href)="((?:\.\/)?[^"?#]+\.(?:js|css|json|png|svg|webp|woff2))(?:\?[^"]*)?"/g;
      let m;
      while ((m = re.exec(html))) {
        const clean = m[1].replace(/^\.\//, '');
        if (/^([a-z][a-z0-9+.-]*:)?\/\//i.test(clean)) continue; // bỏ URL tuyệt đối
        urls.add('./' + clean);
        found++;
      }
    }
  } catch (e) {
    console.warn('[SW] Không đọc được index.html, chỉ precache vỏ ứng dụng:', e);
  }
  if (!found) return null;
  ['./js/markdown.worker.js'].forEach(u => urls.add(u));
  return Array.from(urls);
}

function shouldBypass(url) {
  try {
    const hostname = new URL(url).hostname;
    return BYPASS_DOMAINS.some(d => hostname.includes(d));
  } catch {
    return false;
  }
}

function cacheKeyFor(url) {
  try {
    const u = new URL(url, self.location.href);
    // Giữ ?v= (cache buster) trong khóa cache: bản APK mới có ?v mới thì không bao
    // giờ trả JS cũ từ cache. Xóa ?v sẽ gây precache (không ?v) ghét với yêu cầu
    // có ?v -> phục vụ JS cũ trên điện thoại.
    return u.toString();
  } catch {
    return url;
  }
}

async function cachePutWithLimit(cacheName, request, response, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length >= maxEntries) {
    // Xóa entry cũ nhất (FIFO)
    await cache.delete(keys[0]);
  }
  await cache.put(request, response);
}

async function cleanupOldCaches() {
  const keys = await caches.keys();
  const now = Date.now();
  for (const key of keys) {
    if (key !== CACHE_NAME) {
      // Xóa cache cũ hơn 7 ngày hoặc không phải cache hiện tại
      const cache = await caches.open(key);
      const requests = await cache.keys();
      for (const req of requests) {
        const res = await cache.match(req);
        if (res) {
          const dateHeader = res.headers.get('date');
          const swDateHeader = res.headers.get('sw-cached-at');
          let cacheTime = now;
          if (dateHeader) cacheTime = new Date(dateHeader).getTime();
          if (swDateHeader) cacheTime = parseInt(swDateHeader, 10);
          const ageDays = (now - cacheTime) / (1000 * 60 * 60 * 24);
          if (ageDays > CACHE_MAX_AGE_DAYS) {
            await cache.delete(req);
          }
        }
      }
      // Xóa cache rỗng
      const remaining = await cache.keys();
      if (remaining.length === 0) {
        await caches.delete(key);
      }
    }
  }
}

// Dọn cache cũ theo cơ hội. SW bị trình duyệt kill khi rảnh nên setInterval 24h
// không bao giờ chạy đúng; thay bằng mốc thời gian + gọi ở activate/fetch.
// Mốc nằm trong biến toàn cục (mất khi SW khởi động lại) -> tối đa 1 lần quét/phiên.
const CLEANUP_MIN_INTERVAL_MS = 24 * 60 * 60 * 1000;
let lastCleanupAt = 0;
let cleanupRunning = false;

function maybeCleanupOldCaches() {
  if (cleanupRunning) return Promise.resolve();
  const now = Date.now();
  if (now - lastCleanupAt < CLEANUP_MIN_INTERVAL_MS) return Promise.resolve();
  lastCleanupAt = now;
  cleanupRunning = true;
  return cleanupOldCaches()
    .catch(() => {})
    .finally(() => {
      cleanupRunning = false;
    });
}

// Install: precache shell + discovered assets
self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      let assets = STATIC_ASSETS;
      try {
        const discovered = await discoverAssets();
        if (discovered) assets = discovered;
      } catch (_) {}
      const results = await Promise.allSettled(assets.map(u => cache.add(u)));
      const failed = results.filter(r => r.status === 'rejected').length;
      if (failed) console.warn(`[SW] ${failed}/${assets.length} asset precache thất bại`);
      await self.skipWaiting();
    })()
  );
});

// Activate: cleanup old caches + claim clients
self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => cleanupOldCaches())
      .catch(() => {})
      .then(() => {
        // Đánh dấu vừa dọn xong để fetch không quét lại ngay.
        lastCleanupAt = Date.now();
        return self.clients.claim();
      })
  );
});

self.addEventListener('message', event => {
  const data = event.data || {};

  // Skip waiting
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  // Show notification
  if (
    data.type === 'SHOW_NOTIFICATION' &&
    self.Notification &&
    Notification.permission === 'granted'
  ) {
    self.registration.showNotification(data.title || 'Jarvis AI', {
      body: data.body || '',
      icon: './icon-192.webp',
      badge: './icon-192.webp',
      tag: data.tag || 'jarvis',
      renotify: !!data.renotify,
      actions: data.actions || [],
      data: data.data || {},
    });
    return;
  }
});

// Fetch handler với các strategy khác nhau
self.addEventListener('fetch', event => {
  const url = event.request.url;

  // Bỏ qua scheme không phải http(s)
  if (!/^https?:/i.test(url)) return;

  // Dọn cache cũ theo cơ hội (thay cho setInterval 24h không bao giờ chạy)
  if (Date.now() - lastCleanupAt >= CLEANUP_MIN_INTERVAL_MS) {
    event.waitUntil(maybeCleanupOldCaches());
  }

  // Bypass API calls & WebSockets
  if (shouldBypass(url)) return;

  // CDN libs: stale-while-revalidate
  if (
    url.includes('esm.run') ||
    url.includes('esm.sh') ||
    url.includes('cdnjs.cloudflare.com') ||
    url.includes('cdn.jsdelivr.net')
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(cacheKeyFor(event.request.url)).then(cached => {
          const fetchPromise = fetch(event.request)
            .then(response => {
              if (response && response.status === 200) {
                const clone = response.clone();
                cache.put(event.request, clone);
              }
              return response;
            })
            .catch(() => cached);
          return cached || fetchPromise;
        })
      )
    );
    return;
  }

  // Partials HTML (modal): network-first
  if (url.includes('/partials/')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches
              .open(CACHE_NAME)
              .then(cache =>
                cachePutWithLimit(
                  CACHE_NAME,
                  cacheKeyFor(event.request.url),
                  clone,
                  MAX_ENTRIES.partials
                )
              );
          }
          return response;
        })
        .catch(() => caches.match(cacheKeyFor(event.request.url)))
    );
    return;
  }

  // JS & CSS: stale-while-revalidate
  const isScriptOrStyle =
    url.includes('/js/') || url.includes('/css/') || url.endsWith('.js') || url.endsWith('.css');
  const isDocument = event.request.mode === 'navigate' || event.request.destination === 'document';

  if (isScriptOrStyle) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(cacheKeyFor(event.request.url)).then(cached => {
          const fetchPromise = fetch(event.request)
            .then(response => {
              if (response && response.status === 200) {
                const clone = response.clone();
                cache.put(event.request, clone);
              }
              return response;
            })
            .catch(() => cached);
          return cached || fetchPromise;
        })
      )
    );
    return;
  }

  // HTML documents: network-first (để update GitHub Pages ngay lập tức)
  if (isDocument) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(cacheKeyFor(event.request.url)).then(cached => {
            if (cached) return cached;
            // Offline fallback: trả về index.html
            return caches.match('./index.html');
          })
        )
    );
    return;
  }

  // Images & other static: cache-first
  if (
    event.request.destination === 'image' ||
    url.includes('/assets/') ||
    url.endsWith('.png') ||
    url.endsWith('.webp') ||
    url.endsWith('.svg') ||
    url.endsWith('.woff2')
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache =>
        cache.match(cacheKeyFor(event.request.url)).then(
          response =>
            response ||
            fetch(event.request)
              .then(fetchRes => {
                if (fetchRes && fetchRes.status === 200) {
                  const clone = fetchRes.clone();
                  cachePutWithLimit(CACHE_NAME, event.request, clone, MAX_ENTRIES.images);
                  return fetchRes;
                }
                return fetchRes;
              })
              .catch(() => caches.match('./icon-192.webp'))
        )
      )
    );
    return;
  }

  // Default: network-first with cache fallback
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(cacheKeyFor(event.request.url)))
  );
});

// Background Sync: flush offline queue when connectivity returns
self.addEventListener('sync', event => {
  if (event.tag === 'flush-offline-queue') {
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
        clients.forEach(c => {
          try {
            c.postMessage({ type: 'FLUSH_OFFLINE_QUEUE' });
          } catch (_) {}
        });
      })
    );
  }

  // Periodic sync for briefing update
  if (event.tag === 'periodic-briefing-sync') {
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
        clients.forEach(c => {
          try {
            c.postMessage({ type: 'PERIODIC_BRIEFING_SYNC' });
          } catch (_) {}
        });
      })
    );
  }
});

// Notification click
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const action = event.action;
  let targetUrl = './';

  if (action === 'open-chat') targetUrl = './index.html?action=new-chat';
  else if (action === 'open-live') targetUrl = './index.html?action=live';
  else if (action === 'open-tts') targetUrl = './index.html?action=tts';
  else if (action === 'open-rag') targetUrl = './index.html?action=rag';
  else if (action === 'open-sync') targetUrl = './index.html?action=sync';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      // Nếu app đã mở, focus tab đó
      for (const client of clients) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.postMessage({ type: 'NOTIFICATION_ACTION', action, url: targetUrl });
          return client.focus();
        }
      }
      // Mở tab mới
      return self.clients.openWindow(targetUrl);
    })
  );
});

// Notification close
self.addEventListener('notificationclose', event => {
  // Analytics: notification dismissed
  console.log('[SW] Notification dismissed:', event.notification.tag);
});

// Push notification
self.addEventListener('push', event => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body || '',
    icon: './icon-192.webp',
    badge: './icon-192.webp',
    tag: data.tag || 'jarvis',
    renotify: !!data.renotify,
    actions: data.actions || [
      { action: 'open-chat', title: '💬 Mở Chat' },
      { action: 'dismiss', title: 'Đóng' },
    ],
    data: data.data || {},
    requireInteraction: !!data.requireInteraction,
    vibrate: data.vibrate || [100, 50, 100],
  };

  event.waitUntil(self.registration.showNotification(data.title || 'Jarvis AI', options));
});

// Push subscription change
self.addEventListener('pushsubscriptionchange', event => {
  console.log('[SW] Push subscription changed:', event.oldSubscription);
  // Re-subscribe logic would go here
});
