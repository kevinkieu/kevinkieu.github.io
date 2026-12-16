/* ==========================================================================
   Jarvis AI - Local Observability (Wave 3A)
   Thu thập metric nhẹ, cục bộ, không nội dung tin nhắn / không API key:
     - cold start (JarvisPerf + Navigation Timing)
     - time-to-first-token theo provider/model (tổng hợp count/avg/min/max/last)
     - số lần 429 / 503 / failover gần đây (rolling, tối đa 200 event)
     - dung lượng ước lượng IndexedDB / SQLite OPFS / HNSW (khi đo được)
   Dữ liệu lưu localStorage (cap cứng) và chỉ đọc khi mở dashboard.
   Không chạy vòng quét nặng lúc boot; ghi metric chỉ cập nhật RAM + hẹn giờ
   ghi localStorage (300ms) để không làm chậm luồng gửi.
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'jarvis_observability_v1';
  const MAX_COLD_STARTS = 20;
  const MAX_TTFT_KEYS = 40;
  const MAX_EVENTS = 200;
  const MAX_TTFT_MS = 10 * 60 * 1000;
  const RECENT_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
  const IDB_NAME = 'JavissUltimateOS_DB';
  const MAX_IDB_RECORDS_PER_STORE = 20000;
  // Chặn quét nặng trên máy yếu: dừng store khi đã đủ 20k bản ghi hoặc ~20MB ước lượng.
  const MAX_IDB_BYTES_PER_STORE = 20 * 1024 * 1024;

  const emptyState = () => ({ version: 1, coldStarts: [], ttft: {}, events: [] });
  let state = emptyState();
  let saveTimer = null;
  let coldAutoRecorded = false;
  let storageToken = 0;

  function storage() {
    try {
      return window.localStorage || localStorage;
    } catch (_) {
      return null;
    }
  }

  function escapeHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, ch => {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function sanitizeLabel(v, fallback) {
    let s = String(v == null ? '' : v)
      .replace(/[\r\n\t]+/g, ' ')
      .trim();
    // Phòng thủ chiều sâu: dù caller chỉ truyền tên provider/model, vẫn che các mẫu secret.
    s = s
      .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[redacted]')
      .replace(/sk-[A-Za-z0-9_-]{20,}/g, '[redacted]')
      .replace(/ghp_[A-Za-z0-9]{20,}/g, '[redacted]')
      .replace(/Bearer\s+[A-Za-z0-9._-]{20,}/gi, '[redacted]');
    s = s.slice(0, 120);
    return s || fallback || '';
  }

  function normalizeStatus(status) {
    if (status && typeof status === 'object') {
      if (Number.isFinite(status.status)) return normalizeStatus(status.status);
      return normalizeStatusFromText(status.message || '');
    }
    const n = Number(status);
    if (n === 429 || n === 503) return n;
    if (typeof status === 'string') return normalizeStatusFromText(status);
    return 0;
  }

  function normalizeStatusFromText(text) {
    const m = String(text || '').match(/\b(429|503)\b/);
    return m ? Number(m[1]) : 0;
  }

  function clampMs(v, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return Math.min(MAX_TTFT_MS, Math.round(n));
  }

  function sanitizeLoaded(raw) {
    const out = emptyState();
    if (!raw || typeof raw !== 'object') return out;
    if (Array.isArray(raw.coldStarts)) {
      out.coldStarts = raw.coldStarts
        .filter(x => x && typeof x === 'object' && Number.isFinite(Number(x.ms)))
        .map(x => ({
          at: Number(x.at) || 0,
          ms: clampMs(x.ms, 0),
          appReadyMs: Number.isFinite(Number(x.appReadyMs)) ? clampMs(x.appReadyMs, 0) : null,
          firstRenderMs: Number.isFinite(Number(x.firstRenderMs))
            ? clampMs(x.firstRenderMs, 0)
            : null,
          source: x.source === 'auto' ? 'auto' : 'manual',
        }))
        .sort((a, b) => a.at - b.at)
        .slice(-MAX_COLD_STARTS);
    }
    if (raw.ttft && typeof raw.ttft === 'object' && !Array.isArray(raw.ttft)) {
      /** @type {Array<[string, any]>} */
      const entries = [];
      Object.keys(raw.ttft).forEach(key => {
        const r = raw.ttft[key];
        if (!r || typeof r !== 'object') return;
        const count = Math.max(0, Math.floor(Number(r.count) || 0));
        if (!count) return;
        const sum = Math.max(0, Number(r.sum) || 0);
        entries.push([
          key,
          {
            provider: sanitizeLabel(r.provider, 'unknown'),
            model: sanitizeLabel(r.model, 'unknown'),
            count,
            sum,
            min: clampMs(r.min, 0),
            max: clampMs(r.max, 0),
            last: clampMs(r.last, 0),
            updatedAt: Number(r.updatedAt) || 0,
          },
        ]);
      });
      entries
        .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
        .slice(0, MAX_TTFT_KEYS)
        .forEach(pair => {
          out.ttft[pair[0]] = pair[1];
        });
    }
    if (Array.isArray(raw.events)) {
      out.events = raw.events
        .filter(
          e =>
            e &&
            typeof e === 'object' &&
            (e.type === '429' || e.type === '503' || e.type === 'failover')
        )
        .map(e => ({
          at: Number(e.at) || 0,
          type: e.type,
          status: normalizeStatus(e.status),
          provider: sanitizeLabel(e.provider, ''),
          model: sanitizeLabel(e.model, ''),
          fromProvider: sanitizeLabel(e.fromProvider, ''),
          fromModel: sanitizeLabel(e.fromModel, ''),
          toProvider: sanitizeLabel(e.toProvider, ''),
          toModel: sanitizeLabel(e.toModel, ''),
        }))
        .sort((a, b) => a.at - b.at)
        .slice(-MAX_EVENTS);
    }
    return out;
  }

  function loadState() {
    const ls = storage();
    if (!ls) return;
    try {
      const raw = ls.getItem(STORAGE_KEY);
      if (!raw) return;
      state = sanitizeLoaded(JSON.parse(raw));
    } catch (_) {
      state = emptyState();
    }
  }

  function persistNow() {
    const ls = storage();
    if (!ls) return;
    try {
      if (!state.coldStarts.length && !state.events.length && !Object.keys(state.ttft).length) {
        ls.removeItem(STORAGE_KEY);
        return;
      }
      ls.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      /* storage đầy/bị chặn: bỏ qua, không ảnh hưởng luồng chính */
    }
  }

  function schedulePersist() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      persistNow();
    }, 300);
  }

  function flush() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    persistNow();
  }

  function pruneTtftKeys() {
    const keys = Object.keys(state.ttft);
    if (keys.length <= MAX_TTFT_KEYS) return;
    keys
      .sort((a, b) => (state.ttft[a].updatedAt || 0) - (state.ttft[b].updatedAt || 0))
      .slice(0, keys.length - MAX_TTFT_KEYS)
      .forEach(key => delete state.ttft[key]);
  }

  function recordColdStart(input) {
    let rec;
    if (input && typeof input === 'object') {
      rec = {
        at: Number(input.at) || Date.now(),
        ms: clampMs(input.ms, 0),
        appReadyMs: Number.isFinite(Number(input.appReadyMs)) ? clampMs(input.appReadyMs, 0) : null,
        firstRenderMs: Number.isFinite(Number(input.firstRenderMs))
          ? clampMs(input.firstRenderMs, 0)
          : null,
        source: input.source === 'auto' ? 'auto' : 'manual',
      };
      if (input.source === 'auto') {
        if (coldAutoRecorded) return null;
        coldAutoRecorded = true;
      }
    } else {
      rec = {
        at: Date.now(),
        ms: clampMs(input, 0),
        appReadyMs: null,
        firstRenderMs: null,
        source: 'manual',
      };
    }
    state.coldStarts.push(rec);
    if (state.coldStarts.length > MAX_COLD_STARTS) {
      state.coldStarts = state.coldStarts.slice(-MAX_COLD_STARTS);
    }
    schedulePersist();
    return rec;
  }

  function recordTtft(provider, model, ms) {
    const p = sanitizeLabel(provider, 'unknown');
    const m = sanitizeLabel(model, 'unknown');
    const value = clampMs(ms, -1);
    if (value < 0) return null;
    const key = p + '\u0000' + m;
    const now = Date.now();
    const cur = state.ttft[key];
    if (!cur) {
      state.ttft[key] = {
        provider: p,
        model: m,
        count: 1,
        sum: value,
        min: value,
        max: value,
        last: value,
        updatedAt: now,
      };
      pruneTtftKeys();
    } else {
      cur.count += 1;
      cur.sum += value;
      cur.min = Math.min(cur.min, value);
      cur.max = Math.max(cur.max, value);
      cur.last = value;
      cur.updatedAt = now;
    }
    schedulePersist();
    return state.ttft[key];
  }

  function pushEvent(ev) {
    state.events.push(ev);
    if (state.events.length > MAX_EVENTS) {
      state.events = state.events.slice(-MAX_EVENTS);
    }
    schedulePersist();
  }

  function recordError(status, provider, model) {
    const code = normalizeStatus(status);
    if (!code) return false;
    pushEvent({
      at: Date.now(),
      type: String(code),
      status: code,
      provider: sanitizeLabel(provider, 'unknown'),
      model: sanitizeLabel(model, 'unknown'),
    });
    return true;
  }

  function recordFailover(fromProvider, fromModel, toProvider, toModel, status) {
    const code = normalizeStatus(status);
    pushEvent({
      at: Date.now(),
      type: 'failover',
      status: code,
      provider: sanitizeLabel(fromProvider, 'unknown'),
      model: sanitizeLabel(fromModel, 'unknown'),
      fromProvider: sanitizeLabel(fromProvider, 'unknown'),
      fromModel: sanitizeLabel(fromModel, 'unknown'),
      toProvider: sanitizeLabel(toProvider, 'unknown'),
      toModel: sanitizeLabel(toModel, 'unknown'),
    });
    return true;
  }

  function countEvents(events, type, since) {
    let n = 0;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      if (e.type !== type) continue;
      if (since && (e.at || 0) < since) continue;
      n++;
    }
    return n;
  }

  function getSummary(now) {
    const at = Number.isFinite(now) ? now : Date.now();
    const since = at - RECENT_WINDOW_MS;
    const ttft = Object.keys(state.ttft)
      .map(key => {
        const r = state.ttft[key];
        return {
          provider: r.provider,
          model: r.model,
          count: r.count,
          avg: r.count ? Math.round(r.sum / r.count) : 0,
          min: r.min,
          max: r.max,
          last: r.last,
          updatedAt: r.updatedAt,
        };
      })
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const coldStarts = state.coldStarts.slice();
    const latestCold = coldStarts.length ? coldStarts[coldStarts.length - 1] : null;
    const recentCold = coldStarts.slice(-10);
    const coldAvg = recentCold.length
      ? Math.round(recentCold.reduce((s, x) => s + (x.ms || 0), 0) / recentCold.length)
      : null;
    const events = state.events.slice();
    const recent = {
      windowMs: RECENT_WINDOW_MS,
      429: countEvents(events, '429', since),
      503: countEvents(events, '503', since),
      failover: countEvents(events, 'failover', since),
    };
    const total = {
      429: countEvents(events, '429'),
      503: countEvents(events, '503'),
      failover: countEvents(events, 'failover'),
    };
    return {
      coldStart: latestCold,
      coldStartAvgMs: coldAvg,
      coldStartsCount: coldStarts.length,
      ttft,
      recent,
      total,
      eventsCount: events.length,
      updatedAt: at,
    };
  }

  function captureColdStart() {
    if (coldAutoRecorded) return;
    try {
      const perf = window.JarvisPerf;
      let appReadyMs = null;
      let firstRenderMs = null;
      if (perf && typeof perf.duration === 'function') {
        appReadyMs = perf.duration('html', 'app-ready');
        firstRenderMs = perf.duration('html', 'first-render');
      }
      let navMs = 0;
      try {
        const navList = performance.getEntriesByType && performance.getEntriesByType('navigation');
        const nav = /** @type {any} */ (navList && navList[0]);
        if (nav) navMs = nav.domContentLoadedEventEnd || nav.loadEventEnd || 0;
      } catch (_) {}
      let ms = appReadyMs;
      if (ms == null || ms < 0) ms = navMs || Math.round(performance.now());
      recordColdStart({
        at: Date.now(),
        ms,
        appReadyMs,
        firstRenderMs,
        source: 'auto',
      });
      flush();
      renderDashboard();
    } catch (_) {}
  }

  // --- STORAGE MEASUREMENT (chỉ chạy khi mở dashboard) ---
  function measureIndexedDB() {
    return new Promise(resolve => {
      const result = { available: false, stores: [], totalRecords: 0, totalBytes: 0 };
      if (typeof indexedDB === 'undefined') return resolve(result);
      let req;
      try {
        // Không truyền version: nếu DB tồn tại sẽ mở đúng version hiện tại.
        req = indexedDB.open(IDB_NAME);
      } catch (_) {
        return resolve(result);
      }
      let settled = false;
      const done = db => {
        if (settled) return;
        settled = true;
        if (!db) return resolve(result);
        result.available = true;
        const names = Array.from(db.objectStoreNames || []);
        if (!names.length) {
          try {
            db.close();
          } catch (_) {}
          return resolve(result);
        }
        const next = idx => {
          if (idx >= names.length) {
            try {
              db.close();
            } catch (_) {}
            return resolve(result);
          }
          const name = names[idx];
          let count = 0;
          let bytes = 0;
          let capped = false;
          let tx;
          try {
            tx = db.transaction(name, 'readonly');
          } catch (_) {
            result.stores.push({ name, count: 0, bytes: 0, capped: false, error: true });
            return next(idx + 1);
          }
          const finish = () => {
            if (capped) {
              try {
                tx.abort();
              } catch (_) {}
            }
            result.stores.push({ name, count, bytes, capped, error: false });
            result.totalRecords += count;
            result.totalBytes += bytes;
            next(idx + 1);
          };
          let cursorReq;
          try {
            cursorReq = tx.objectStore(name).openCursor();
          } catch (_) {
            result.stores.push({ name, count: 0, bytes: 0, capped: false, error: true });
            return next(idx + 1);
          }
          cursorReq.onsuccess = e => {
            const cursor = e.target.result;
            if (!cursor) return finish();
            if (count >= MAX_IDB_RECORDS_PER_STORE) {
              capped = true;
              return finish();
            }
            count++;
            try {
              const s = JSON.stringify(cursor.value);
              bytes += s ? s.length * 2 : 0;
            } catch (_) {}
            if (bytes >= MAX_IDB_BYTES_PER_STORE) {
              capped = true;
              return finish();
            }
            cursor.continue();
          };
          cursorReq.onerror = () => {
            result.stores.push({ name, count, bytes, capped, error: true });
            result.totalRecords += count;
            result.totalBytes += bytes;
            next(idx + 1);
          };
        };
        next(0);
      };
      req.onupgradeneeded = () => {
        // DB chưa tồn tại: huỷ để không tạo DB rỗng chỉ vì mở dashboard.
        try {
          req.transaction.abort();
        } catch (_) {}
        done(null);
      };
      req.onsuccess = () => done(req.result);
      req.onerror = () => done(null);
      req.onblocked = () => done(null);
    });
  }

  async function measureOpfsFiles() {
    const out = { supported: false, files: {}, rootEntries: [] };
    try {
      if (
        typeof navigator === 'undefined' ||
        !navigator.storage ||
        typeof navigator.storage.getDirectory !== 'function'
      ) {
        return out;
      }
      out.supported = true;
      const root = await navigator.storage.getDirectory();
      const names = [
        'jarvis.db',
        'jarvis.db-wal',
        'jarvis.db-shm',
        'jarvis.db-journal',
        'jarvis_hnsw.idx',
      ];
      for (const name of names) {
        try {
          const handle = await root.getFileHandle(name, { create: false });
          const file = await handle.getFile();
          out.files[name] = Number(file.size) || 0;
        } catch (_) {}
      }
      try {
        const rootAny = /** @type {any} */ (root);
        if (typeof rootAny.entries === 'function') {
          const iter = rootAny.entries();
          let step = await iter.next();
          while (step && !step.done) {
            if (step.value && step.value[0] != null) out.rootEntries.push(String(step.value[0]));
            step = await iter.next();
          }
        }
      } catch (_) {}
    } catch (_) {}
    return out;
  }

  function measureLocalStorage() {
    const ls = storage();
    let bytes = 0;
    let keys = 0;
    if (!ls) return { bytes, keys };
    try {
      for (let i = 0; i < ls.length; i++) {
        const k = ls.key(i);
        if (k == null) continue;
        const v = ls.getItem(k) || '';
        bytes += (k.length + v.length) * 2;
        keys++;
      }
    } catch (_) {}
    return { bytes, keys };
  }

  async function measureStorage() {
    const out = {
      origin: { supported: false, usage: null, quota: null },
      indexedDB: { available: false, stores: [], totalRecords: 0, totalBytes: 0 },
      sqlite: { supported: false, active: false, bytes: 0, files: {}, available: false },
      hnsw: { bytes: 0, metaEntries: 0, idxBytes: 0, available: false },
      localStorage: measureLocalStorage(),
      measuredAt: Date.now(),
    };
    try {
      if (navigator.storage && typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        out.origin = {
          supported: true,
          usage: Number(est.usage) || 0,
          quota: Number(est.quota) || 0,
        };
      }
    } catch (_) {}
    try {
      out.indexedDB = await measureIndexedDB();
    } catch (_) {}
    try {
      const opfs = await measureOpfsFiles();
      out.sqlite.supported = !!opfs.supported;
      let sqliteBytes = 0;
      Object.keys(opfs.files).forEach(name => {
        if (name.indexOf('jarvis.db') === 0) sqliteBytes += opfs.files[name] || 0;
      });
      out.sqlite.bytes = sqliteBytes;
      out.sqlite.files = {};
      Object.keys(opfs.files).forEach(name => {
        if (name.indexOf('jarvis.db') === 0) out.sqlite.files[name] = opfs.files[name];
      });
      out.sqlite.available = sqliteBytes > 0 || Object.keys(out.sqlite.files).length > 0;
      try {
        out.sqlite.active = localStorage.getItem('jarvis_use_sqlite') === 'true';
      } catch (_) {}
      const hnswIdx = opfs.files['jarvis_hnsw.idx'] || 0;
      out.hnsw.idxBytes = hnswIdx;
    } catch (_) {}
    let metaBytes = 0;
    let metaEntries = 0;
    const ls = storage();
    if (ls) {
      try {
        for (let i = 0; i < ls.length; i++) {
          const k = ls.key(i);
          if (!k || k.indexOf('jarvis_hnsw_meta_') !== 0) continue;
          const v = ls.getItem(k) || '';
          metaBytes += (k.length + v.length) * 2;
          metaEntries++;
        }
      } catch (_) {}
    }
    out.hnsw.metaEntries = metaEntries;
    out.hnsw.bytes = metaBytes + (out.hnsw.idxBytes || 0);
    out.hnsw.available = metaEntries > 0 || out.hnsw.idxBytes > 0;
    return out;
  }

  function formatBytes(bytes) {
    const n = Number(bytes);
    if (!Number.isFinite(n) || n < 0) return '—';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + ' MB';
    return (n / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
  }

  function formatMs(ms) {
    if (ms == null || !Number.isFinite(Number(ms))) return '—';
    const n = Math.round(Number(ms));
    if (n < 1000) return n + ' ms';
    return (n / 1000).toFixed(2) + ' s';
  }

  function renderStorageHtml(st) {
    if (!st) return '<div class="obs-storage-loading">Đang đo dung lượng…</div>';
    const origin = st.origin;
    const originHtml = origin.supported
      ? `${formatBytes(origin.usage)} / ${formatBytes(origin.quota)}`
      : 'Không hỗ trợ đo';
    const idbStores = (st.indexedDB.stores || [])
      .slice()
      .sort((a, b) => (b.bytes || 0) - (a.bytes || 0))
      .map(s => {
        const cap = s.capped ? ' (quét tối đa)' : '';
        return `<li><span>${escapeHtml(s.name)}</span><span>${s.count || 0} bản ghi · ≈ ${escapeHtml(formatBytes(s.bytes || 0))}${cap}</span></li>`;
      })
      .join('');
    const sqliteStatus = !st.sqlite.supported
      ? 'Không hỗ trợ OPFS'
      : st.sqlite.available
        ? `≈ ${formatBytes(st.sqlite.bytes)}${st.sqlite.active ? ' · đang bật đọc/ghi' : ' · chưa bật làm nguồn chính'}`
        : `Chưa có file (${st.sqlite.active ? 'flag đang bật' : 'flag đang tắt'})`;
    const hnswStatus = st.hnsw.available
      ? `≈ ${formatBytes(st.hnsw.bytes)} (meta: ${st.hnsw.metaEntries} mục, index: ${escapeHtml(formatBytes(st.hnsw.idxBytes || 0))})`
      : 'Chưa có index đã lưu (chỉ đo khi HNSW được tạo/save)';
    return `
      <div class="obs-storage-grid">
        <div class="obs-storage-item"><span class="obs-label">Origin</span><strong>${escapeHtml(originHtml)}</strong></div>
        <div class="obs-storage-item"><span class="obs-label">IndexedDB</span><strong>${st.indexedDB.available ? `${escapeHtml(formatBytes(st.indexedDB.totalBytes))} · ${st.indexedDB.totalRecords} bản ghi` : 'Không đo được'}</strong>
          ${idbStores ? `<ul class="obs-store-list">${idbStores}</ul>` : ''}
        </div>
        <div class="obs-storage-item"><span class="obs-label">SQLite / OPFS</span><strong>${escapeHtml(sqliteStatus)}</strong></div>
        <div class="obs-storage-item"><span class="obs-label">HNSW vector index</span><strong>${escapeHtml(hnswStatus)}</strong></div>
        <div class="obs-storage-item"><span class="obs-label">localStorage</span><strong>≈ ${escapeHtml(formatBytes(st.localStorage.bytes))} · ${st.localStorage.keys} khóa</strong></div>
      </div>
    `;
  }

  function renderDashboard(storageStats) {
    const root = document.getElementById('observability-dashboard');
    if (!root) return;
    const s = getSummary();
    const cold = s.coldStart
      ? `${formatMs(s.coldStart.ms)} <small>(app-ready ${formatMs(s.coldStart.appReadyMs)} · first-render ${formatMs(s.coldStart.firstRenderMs)})</small>`
      : 'Chưa có số liệu';
    const ttftRows = s.ttft.length
      ? s.ttft
          .slice(0, 12)
          .map(
            r =>
              `<tr><td>${escapeHtml(r.provider)}</td><td><code>${escapeHtml(r.model)}</code></td><td>${r.count}</td><td>${formatMs(r.avg)}</td><td>${formatMs(r.min)}</td><td>${formatMs(r.max)}</td><td>${formatMs(r.last)}</td></tr>`
          )
          .join('')
      : '<tr><td colspan="7" class="obs-empty">Chưa có dữ liệu TTFT — gửi một tin nhắn để bắt đầu đo.</td></tr>';
    const ev = s.recent;
    const storageHtml = storageStats
      ? renderStorageHtml(storageStats)
      : '<div class="obs-storage-loading">Đang đo dung lượng…</div>';
    root.innerHTML = `
      <div class="obs-toolbar">
        <button type="button" id="obs-refresh" class="btn">🔄 Làm mới</button>
        <button type="button" id="obs-clear" class="btn danger">🗑️ Xoá số liệu</button>
        <span id="obs-status" role="status" aria-live="polite" class="obs-meta">Cập nhật: ${new Date(s.updatedAt).toLocaleTimeString('vi-VN')}</span>
      </div>
      <div class="obs-grid">
        <div class="obs-card">
          <div class="obs-label">Khởi động lạnh gần nhất (${s.coldStartsCount} lần đã lưu)</div>
          <div class="obs-value">${cold}</div>
          <div class="obs-hint">Trung bình ${s.coldStartsCount ? escapeHtml(formatMs(s.coldStartAvgMs)) : '—'} · chỉ lưu thời gian, không lưu nội dung.</div>
        </div>
        <div class="obs-card">
          <div class="obs-label">Lỗi tạm thời 7 ngày gần nhất</div>
          <div class="obs-value obs-errors">
            <span class="obs-pill obs-pill-429">429 · ${ev['429']}</span>
            <span class="obs-pill obs-pill-503">503 · ${ev['503']}</span>
            <span class="obs-pill obs-pill-failover">Failover · ${ev.failover}</span>
          </div>
          <div class="obs-hint">Tổng đã lưu (tối đa ${MAX_EVENTS} event): 429 ${s.total['429']} · 503 ${s.total['503']} · failover ${s.total.failover}.</div>
        </div>
      </div>
      <div class="obs-section">
        <div class="obs-section-title">Time-to-first-token theo provider / model</div>
        <div class="obs-table-wrap">
          <table class="obs-table">
            <thead><tr><th>Provider</th><th>Model</th><th>Lượt</th><th>TB</th><th>Min</th><th>Max</th><th>Gần nhất</th></tr></thead>
            <tbody>${ttftRows}</tbody>
          </table>
        </div>
      </div>
      <div class="obs-section">
        <div class="obs-section-title">Dung lượng lưu trữ (ước lượng, đo khi mở bảng)</div>
        <div id="obs-storage">${storageHtml}</div>
      </div>
    `;
  }

  async function refreshDashboardStorage() {
    const token = ++storageToken;
    try {
      const st = await measureStorage();
      if (token !== storageToken) return;
      const storeEl = document.getElementById('obs-storage');
      if (storeEl) storeEl.innerHTML = renderStorageHtml(st);
    } catch (_) {
      const storeEl = document.getElementById('obs-storage');
      if (storeEl)
        storeEl.innerHTML = '<div class="obs-hint">Không đo được dung lượng lưu trữ.</div>';
    }
  }

  function refreshDashboard() {
    renderDashboard();
    refreshDashboardStorage();
  }

  function clearMetrics() {
    state = emptyState();
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    const ls = storage();
    if (ls) {
      try {
        ls.removeItem(STORAGE_KEY);
      } catch (_) {}
    }
    coldAutoRecorded = false;
    renderDashboard();
    refreshDashboardStorage();
    return true;
  }

  // --- WIRING UI (event delegation; partial settings được nạp lười) ---
  function bindDashboardEvents() {
    if (window.__jarvisObservabilityUiBound) return;
    window.__jarvisObservabilityUiBound = true;
    document.addEventListener('click', e => {
      const target = e.target && e.target.closest ? e.target : null;
      if (!target) return;
      if (target.closest('#obs-refresh')) {
        e.preventDefault();
        refreshDashboard();
        return;
      }
      if (target.closest('#obs-clear')) {
        e.preventDefault();
        clearMetrics();
        return;
      }
      const openSettings = target.closest('#btn-open-settings');
      if (openSettings) setTimeout(refreshDashboard, 120);
    });
    // ModalLoader phát sự kiện trên document (bubbles: false) nên phải bắt ở document.
    document.addEventListener('jarvis:partial-injected', e => {
      if (e && e.detail && e.detail.name === 'settings') setTimeout(refreshDashboard, 0);
    });
  }

  // --- AUTO COLD-START CAPTURE ---
  function scheduleColdCapture() {
    if (document.readyState === 'complete') {
      setTimeout(captureColdStart, 800);
    } else {
      window.addEventListener(
        'load',
        () => {
          setTimeout(captureColdStart, 800);
        },
        { once: true }
      );
    }
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    loadState();
    scheduleColdCapture();
    bindDashboardEvents();
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flush();
    });
  }

  const api = {
    STORAGE_KEY,
    MAX_COLD_STARTS,
    MAX_TTFT_KEYS,
    MAX_EVENTS,
    recordColdStart,
    recordTtft,
    recordError,
    recordFailover,
    getSummary,
    getData() {
      return {
        version: 1,
        coldStarts: state.coldStarts.slice(),
        ttft: JSON.parse(JSON.stringify(state.ttft)),
        events: state.events.slice(),
      };
    },
    captureColdStart,
    flush,
    clear: clearMetrics,
    renderDashboard,
    refreshDashboard,
    refreshDashboardStorage,
    measureStorage,
    formatBytes,
    formatMs,
    _sanitizeLoaded: sanitizeLoaded,
  };
  if (typeof window !== 'undefined') window.JarvisObservability = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
