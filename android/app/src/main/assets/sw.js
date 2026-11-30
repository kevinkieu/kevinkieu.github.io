// Jarvis AI Service Worker for PWA
const CACHE_NAME = 'jarvis-ai-pwa-v105';
// Vỏ ứng dụng + CSS: tồn tại ở CẢ bản dev (root) lẫn bản prod (dist), nên đây là
// danh sách an toàn để dự phòng khi không đọc được index.html.
// KHÔNG liệt kê tên file JS ở đây: bản dist đổi tên thành *.min.js + app.bundle.min.js,
// liệt kê cứng sẽ khiến precache trỏ tới file không tồn tại.
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './css/style.css',
  './css/live.css',
  './css/tts.css',
  './css/translate.css',
  './css/rag.css',
  './css/debug-overlay.css',
];

// CHỈ những thư viện thật sự cần cho màn hình chat đầu tiên.
// katex / highlight.js / lamejs / pdf.js / html2pdf được cache theo nhu cầu
// (nhánh stale-while-revalidate bên dưới) thay vì tải sẵn ~1,5MB lúc cài.
const CDN_LIBS = [
  'https://cdn.jsdelivr.net/npm/marked/marked.min.js',
  'https://cdn.jsdelivr.net/npm/@google/genai@3.6.1/+esm',
];

// Nguồn sự thật duy nhất: asset mà chính index.html của BẢN ĐANG CHẠY tham chiếu.
// Root trỏ ./js/*.js thô, dist trỏ ./js/*.min.js + app.bundle.min.js — nhờ vậy
// precache không bao giờ lệch tên file và không cần suy đoán theo độ dài danh sách.
// Trả về null khi không đọc được index.html (lúc đó chỉ precache vỏ + CSS).
async function discoverAssets() {
  const urls = new Set(STATIC_ASSETS);
  let found = 0;
  try {
    const res = await fetch('./index.html', { cache: 'no-store' });
    if (res.ok) {
      const html = await res.text();
      const re = /(?:src|href)="(\.\/[^"?#]+\.(?:js|css|json|png|svg|webp))(?:\?[^"]*)?"/g;
      let m;
      while ((m = re.exec(html))) {
        urls.add(m[1]);
        found++;
      }
    }
  } catch (e) {
    console.warn('[SW] Không đọc được index.html, chỉ precache vỏ ứng dụng:', e);
  }
  if (!found) return null;
  // Worker render markdown không nằm trong index.html (tạo bằng new Worker()).
  // Các module lazy (tts, translate, rag-core, rag, sync, audio-worklet) KHÔNG
  // precache: chúng vào cache theo nhánh stale-while-revalidate khi thực sự dùng.
  ['./js/markdown.worker.js'].forEach(u => urls.add(u));
  return Array.from(urls);
}

self.addEventListener('install', event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      let assets = STATIC_ASSETS;
      try {
        const discovered = await discoverAssets();
        if (discovered) assets = discovered;
      } catch (_) {}
      // Precache từng file: một file lỗi không làm hỏng toàn bộ install.
      const results = await Promise.allSettled(assets.map(u => cache.add(u)));
      const failed = results.filter(r => r.status === 'rejected').length;
      if (failed) console.warn(`[SW] ${failed}/${assets.length} asset precache thất bại`);
      // CDN là best-effort (app vẫn chạy online nếu CDN lỗi lúc install).
      await Promise.allSettled(CDN_LIBS.map(u => cache.add(u)));
    })()
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Query ?v= chỉ để bust cache; precache lưu không query nên phải chuẩn hoá key.
function cacheKeyFor(url) {
  try {
    const u = new URL(url, self.location.href);
    u.searchParams.delete('v');
    return u.toString();
  } catch (_) {
    return url;
  }
}

self.addEventListener('fetch', event => {
  const url = event.request.url;

  // Bỏ qua mọi scheme không phải http(s) (chrome-extension, moz-extension, data, blob…)
  // để SW không cố cache tài nguyên của extension/trình duyệt (Phase 0)
  if (!/^https?:/i.test(url)) return;
  // Pass-through live API calls, search endpoints, and WebSockets directly
  if (
    url.includes('googleapis.com') ||
    url.includes('tavily.com') ||
    url.includes('jina.ai') ||
    url.includes('serper.dev') ||
    url.includes('brave.com') ||
    url.includes('api.github.com') ||
    url.includes('gist.githubusercontent.com') ||
    url.includes('integrate.api.nvidia.com') ||
    url.includes('freebuff.site')
  ) {
    return;
  }

  // Stale-while-revalidate for CDN libs (marked, katex, highlight, lamejs, @google/genai, pdf.js, html2pdf)
  if (
    url.includes('esm.run') ||
    url.includes('cdnjs.cloudflare.com') ||
    url.includes('cdn.jsdelivr.net')
  ) {
    event.respondWith(
      caches.match(cacheKeyFor(event.request.url)).then(cached => {
        const fetchPromise = fetch(event.request)
          .then(response => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })
    );
    return;
  }

  // Partial HTML của modal (js/modal-loader.js): network-first để bản mới lên
  // ngay, vẫn chạy offline nhờ bản đã cache.
  if (url.includes('/partials/')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(cacheKeyFor(event.request.url), clone));
          }
          return response;
        })
        .catch(() => caches.match(cacheKeyFor(event.request.url)))
    );
    return;
  }

  // Stale-while-revalidate for JS & CSS (instant load, background update)
  const isScriptOrStyle =
    url.includes('/js/') || url.includes('/css/') || url.endsWith('.js') || url.endsWith('.css');
  const isDocument = event.request.mode === 'navigate' || event.request.destination === 'document';

  if (isScriptOrStyle) {
    event.respondWith(
      caches.match(cacheKeyFor(event.request.url)).then(cached => {
        const fetchPromise = fetch(event.request)
          .then(response => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || fetchPromise; // stale-while-revalidate
      })
    );
    return;
  }

  // Network-First for HTML (documents) so updates on GitHub Pages take effect immediately!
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
        .catch(() => {
          return caches.match(cacheKeyFor(event.request.url)).then(cached => {
            if (cached) return cached;
            return caches.match('./index.html');
          });
        })
    );
    return;
  }

  // Cache-first for other static assets (icons, manifest)
  event.respondWith(
    caches.match(cacheKeyFor(event.request.url)).then(response => response || fetch(event.request))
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
});

// Notification click: focus existing tab or open app
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      if (clients && clients.length) {
        return clients[0].focus();
      }
      return self.clients.openWindow('./');
    })
  );
});

// Allow a waiting service worker to activate immediately when the user accepts an update
self.addEventListener('message', event => {
  if (event && event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
});

// Allow clients to trigger a notification via message
self.addEventListener('message', event => {
  const data = event.data || {};
  if (
    data.type === 'SHOW_NOTIFICATION' &&
    self.Notification &&
    Notification.permission === 'granted'
  ) {
    self.registration.showNotification(data.title || 'Jarvis AI', {
      body: data.body || '',
      icon: './icon-192.png',
      badge: './icon-192.png',
      tag: data.tag || 'jarvis',
      renotify: !!data.renotify,
    });
  }
});
