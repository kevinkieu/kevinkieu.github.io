/* ==========================================================================
   Jarvis AI - IndexedDB Engine (js/database.js)
   Quản lý Database IndexedDB cho sessions, files và TTS audio library.
   Tự contained, ít dependency ngoài app.js.
   ========================================================================== */

(function () {
  'use strict';

  const ls = window.ls || localStorage;
  const DB_NAME = 'JavissUltimateOS_DB';
  const STORE_NAME = 'chat_sessions';
  const FILE_STORE = 'file_library';
  const TTS_STORE = 'tts_audio_library';
  // Bản sao lưu hội thoại (mirror) để phục hồi khi store chính hỏng/trống.
  const BACKUP_STORE = 'session_backup';
  // Store ghi log lỗi JS (uncaught exception + unhandled rejection)
  const ERROR_LOG_STORE = 'error_log';
  // Phase 3: Memory tiers + Knowledge graph stores
  const MEMORY_EPISODES_STORE = 'memory_episodes';
  const MEMORY_FACTS_STORE = 'memory_facts';
  const KG_ENTITIES_STORE = 'kg_entities';
  const KG_EDGES_STORE = 'kg_edges';
  let db;

  // Wave 3B: session objects may be Svelte $state proxies; IndexedDB structured clone
  // rejects proxies, so convert to plain snapshot at storage boundaries only.
  function snapshotForStorage(value) {
    try {
      const bridge = window.__jarvisSessionStore;
      if (value && typeof value === 'object' && bridge && typeof bridge.snapshot === 'function') {
        return bridge.snapshot(value);
      }
    } catch (_) {}
    return value;
  }

  // --- INITIALIZE DATABASE ---
  function initDB() {
    if (typeof indexedDB === 'undefined' || indexedDB === null) {
      return Promise.reject(new Error('IndexedDB unavailable'));
    }
    return new Promise((res, rej) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        rej(new Error('initDB timeout (IndexedDB hang)'));
      }, 4000);
      const finish = (ok, val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (ok) res(val);
        else rej(val);
      };
      let rq;
      try {
        rq = indexedDB.open(DB_NAME, 10);
      } catch (err) {
        finish(false, err);
        return;
      }
      rq.onupgradeneeded = e => {
        let d = e.target.result;
        if (!d.objectStoreNames.contains(STORE_NAME))
          d.createObjectStore(STORE_NAME, { keyPath: 'id' });
        try {
          const tx = e.target.transaction;
          const store = tx ? tx.objectStore(STORE_NAME) : null;
          if (store) {
            if (!store.indexNames.contains('updatedAt'))
              store.createIndex('updatedAt', 'updatedAt', { unique: false });
            if (!store.indexNames.contains('orderIndex'))
              store.createIndex('orderIndex', 'orderIndex', { unique: false });
          }
        } catch (err) {}
        if (!d.objectStoreNames.contains(FILE_STORE))
          d.createObjectStore(FILE_STORE, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(TTS_STORE))
          d.createObjectStore(TTS_STORE, { keyPath: 'id', autoIncrement: true });
        if (!d.objectStoreNames.contains(BACKUP_STORE))
          d.createObjectStore(BACKUP_STORE, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(ERROR_LOG_STORE))
          d.createObjectStore(ERROR_LOG_STORE, { keyPath: 'id', autoIncrement: true });
        // Phase 3: Memory tiers + Knowledge graph stores (additive, preserve existing)
        if (!d.objectStoreNames.contains(MEMORY_EPISODES_STORE))
          d.createObjectStore(MEMORY_EPISODES_STORE, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(MEMORY_FACTS_STORE))
          d.createObjectStore(MEMORY_FACTS_STORE, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(KG_ENTITIES_STORE))
          d.createObjectStore(KG_ENTITIES_STORE, { keyPath: 'id' });
        if (!d.objectStoreNames.contains(KG_EDGES_STORE))
          d.createObjectStore(KG_EDGES_STORE, { keyPath: 'id' });
      };
      rq.onblocked = () =>
        console.warn(
          '[DB] Nâng cấp IndexedDB bị chặn bởi một tab khác đang mở. Hãy đóng các tab Jarvis cũ.'
        );
      rq.onsuccess = async e => {
        db = e.target.result;
        window.db = db;
        window.getDB = () => db;
        // Cross-DB migration: HuanMU_DB -> JavissUltimateOS_DB (chỉ lần đầu)
        const HUANMU_FLAG = 'jarvis_huanmu_checked_v1';
        if (!ls.getItem(HUANMU_FLAG)) {
          try {
            const checkHuan = indexedDB.open('HuanMU_DB', 6);
            checkHuan.onsuccess = () => {
              try {
                const hDb = checkHuan.result;
                if (hDb && hDb.objectStoreNames.contains(STORE_NAME)) {
                  const getItems = hDb
                    .transaction(STORE_NAME, 'readonly')
                    .objectStore(STORE_NAME)
                    .getAll();
                  getItems.onsuccess = () => {
                    const hSessions = getItems.result || [];
                    if (hSessions.length) {
                      const wrTrans = db.transaction(STORE_NAME, 'readwrite');
                      hSessions.forEach(hs => {
                        if (hs.his && hs.his.length > 0) wrTrans.objectStore(STORE_NAME).put(hs);
                      });
                    }
                    try {
                      ls.setItem(HUANMU_FLAG, '1');
                    } catch (_) {}
                  };
                  getItems.onerror = () => {
                    try {
                      ls.setItem(HUANMU_FLAG, '1');
                    } catch (_) {}
                  };
                } else {
                  try {
                    ls.setItem(HUANMU_FLAG, '1');
                  } catch (_) {}
                }
              } catch (_) {
                try {
                  ls.setItem(HUANMU_FLAG, '1');
                } catch (__) {}
              }
            };
            checkHuan.onerror = () => {
              try {
                ls.setItem(HUANMU_FLAG, '1');
              } catch (_) {}
            };
          } catch (_) {
            try {
              ls.setItem(HUANMU_FLAG, '1');
            } catch (__) {}
          }
        }
        // Defer mirror sync to idle to avoid I/O contention at boot
        const __deferSync = () => {
          try {
            syncBackupFromMain();
          } catch (_) {}
        };
        if (typeof requestIdleCallback === 'function') {
          requestIdleCallback(__deferSync, { timeout: 10000 });
        } else {
          setTimeout(__deferSync, 1000);
        }
        finish(true);
      };
      rq.onerror = e => finish(false, e);
    });
  }

  // --- MIRROR EXISTING SESSIONS INTO BACKUP ---
  // Phiên được tạo trước khi có store sao lưu (hoặc từ bản migrate cũ) sẽ được
  // chép sang backup một lần lúc mở app, để nút "Phục hồi" luôn có dữ liệu.
  // Chỉ THÊM vào backup, không bao giờ xoá — store chính vẫn là nguồn chuẩn.
  function syncBackupFromMain() {
    try {
      if (!db || !db.objectStoreNames.contains(BACKUP_STORE)) return;
      const t = db.transaction([STORE_NAME, BACKUP_STORE], 'readwrite');
      const backup = t.objectStore(BACKUP_STORE);
      const rq = t.objectStore(STORE_NAME).getAll();
      rq.onsuccess = () => {
        (rq.result || []).forEach(s => {
          if (s && s.id) backup.put(s);
        });
      };
    } catch (e) {
      console.warn('[DB] Không đồng bộ được bản sao lưu:', e);
    }
  }

  // --- SAVE SESSION TO DB ---
  function saveToDB(s) {
    // Fast-boot snapshot for instant initial render of active session
    try {
      if (s && s.id === window.activeId) {
        const snap = {
          id: s.id,
          name: s.name,
          mod: s.mod,
          modProvider: s.modProvider,
          engine: s.engine,
          keySel: s.keySel,
          thk: s.thk,
          thkMap: s.thkMap,
          useGlob: s.useGlob,
          sch: s.sch,
          schEngine: s.schEngine,
          mem: s.mem,
          rag: s.rag,
          color: s.color,
          sys: s.sys,
          his: (s.his || []).slice(-15).map(function (m) {
            if (!m || !m.image) return m;
            const img = m.image;
            const hasData = typeof img.dataUrl === 'string' && img.dataUrl.length > 0;
            const refs = Array.isArray(img.referenceImages) ? img.referenceImages : [];
            const hasRefData = refs.some(function (r) {
              return r && typeof r.dataUrl === 'string' && r.dataUrl.length > 0;
            });
            if (!hasData && !hasRefData) return m;
            const imgCopy = Object.assign({}, img, { dataUrl: '' });
            if (hasRefData) {
              imgCopy.referenceImages = refs.map(function (r) {
                if (!r || !r.dataUrl) return r;
                return Object.assign({}, r, { dataUrl: '' });
              });
            }
            return Object.assign({}, m, {
              image: imgCopy,
              imagePending: hasData || !!m.imagePending,
            });
          }),
        };
        ls.setItem('jarvis_fast_boot_session', JSON.stringify(snap));
      }
    } catch (e) {
      // ignore QuotaExceededError
    }
    return new Promise((resolve, reject) => {
      try {
        if (s && typeof s === 'object') {
          s.updatedAt = Date.now();
        }
        const storedSession = snapshotForStorage(s);
        const t = db.transaction([STORE_NAME, BACKUP_STORE], 'readwrite');
        t.objectStore(STORE_NAME).put(storedSession);
        t.objectStore(BACKUP_STORE).put(storedSession);
        t.oncomplete = () => {
          if (window.useSqliteSessions && window.useSqliteSessions()) {
            if (typeof window.upsertSessionToSqlite === 'function')
              window.upsertSessionToSqlite(storedSession);
          }
          // Sync to native bridge if available
          if (typeof window.syncSessionsToNative === 'function') {
            window.syncSessionsToNative();
          }
          if (typeof window.scheduleAutoSync === 'function') {
            window.scheduleAutoSync(10000);
          }
          resolve();
        };
        t.onerror = err => reject(err);
      } catch (err) {
        reject(err);
      }
    });
  }

  // --- GET ALL SESSIONS FROM DB ---
  function getAllFromDB() {
    // Phase 1.3b: nếu flag SQLite bật, đọc từ SQLite (IDB vẫn ghi song song)
    if (window.useSqliteSessions && window.useSqliteSessions()) {
      if (typeof window.loadSessionsFromSqlite === 'function') {
        return window.loadSessionsFromSqlite().then(r => r || []);
      }
    }
    return new Promise((resolve, reject) => {
      if (!db) {
        resolve([]);
        return;
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        resolve([]);
      }, 4000);
      const finish = (ok, val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (ok) resolve(val);
        else reject(val);
      };
      try {
        const rq = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll();
        rq.onsuccess = () => finish(true, rq.result || []);
        rq.onerror = err => finish(false, err);
      } catch (err) {
        finish(false, err);
      }
    });
  }

  // --- CLEAR ALL DB ---
  function clearAllDB() {
    return new Promise((resolve, reject) => {
      try {
        const t = db.transaction([STORE_NAME, BACKUP_STORE], 'readwrite');
        t.objectStore(STORE_NAME).clear();
        t.objectStore(BACKUP_STORE).clear();
        t.oncomplete = () => {
          if (window.JarvisNativeBridge) {
            window.saveToNativeBridge('jarvis_sessions_backup', '[]');
          }
          resolve();
        };
        t.onerror = err => reject(err);
      } catch (err) {
        reject(err);
      }
    });
  }

  // --- SAVE FILE TO LIBRARY ---
  function saveFileToLib(f) {
    return new Promise(r => {
      try {
        const t = db.transaction(FILE_STORE, 'readwrite');
        t.objectStore(FILE_STORE).put(f);
        t.oncomplete = () => r();
      } catch {
        r();
      }
    });
  }

  // --- GET ALL FILES FROM LIBRARY ---
  function getAllFilesFromLib() {
    return new Promise(r => {
      try {
        const rq = db.transaction(FILE_STORE, 'readonly').objectStore(FILE_STORE).getAll();
        rq.onsuccess = () => r(rq.result);
      } catch {
        r([]);
      }
    });
  }

  // --- DELETE FROM DB ---
  function deleteFromDB(i) {
    return new Promise((resolve, reject) => {
      try {
        const t = db.transaction([STORE_NAME, BACKUP_STORE], 'readwrite');
        t.objectStore(STORE_NAME).delete(i);
        t.objectStore(BACKUP_STORE).delete(i);
        t.oncomplete = () => {
          if (window.useSqliteSessions && window.useSqliteSessions()) {
            if (typeof window.deleteSessionFromSqlite === 'function')
              window.deleteSessionFromSqlite(i);
          }
          // Record deleted ID
          try {
            const list = JSON.parse(ls.getItem('jarvis_deleted_session_ids') || '[]');
            if (!list.includes(i)) {
              list.push(i);
              if (list.length > 200) list.shift();
              ls.setItem('jarvis_deleted_session_ids', JSON.stringify(list));
            }
          } catch {}
          if (typeof window.syncSessionsToNative === 'function') {
            window.syncSessionsToNative();
          }
          if (typeof window.scheduleAutoSync === 'function') {
            window.scheduleAutoSync(6000);
          }
          resolve();
        };
        t.onerror = err => reject(err);
      } catch (err) {
        reject(err);
      }
    });
  }

  // --- RECORD DELETED SESSION ID ---
  function recordDeletedSessionId(id) {
    if (!id) return;
    try {
      const list = JSON.parse(ls.getItem('jarvis_deleted_session_ids') || '[]');
      if (!list.includes(id)) {
        list.push(id);
        if (list.length > 200) list.shift();
        ls.setItem('jarvis_deleted_session_ids', JSON.stringify(list));
      }
    } catch (e) {}
  }

  // --- RESTORE SESSIONS FROM MIRROR BACKUP ---
  // Đọc toàn bộ bản sao lưu rồi ghi trả về store chính. Chỉ chạy khi người dùng bấm
  // "Phục hồi" trong Cài đặt, không tự động chạy lúc mở app.
  function restoreSessionsFromBackup() {
    return new Promise((resolve, reject) => {
      try {
        const rq = db.transaction(BACKUP_STORE, 'readonly').objectStore(BACKUP_STORE).getAll();
        rq.onsuccess = () => {
          const items = (rq.result || []).filter(s => s && s.id);
          if (!items.length) return resolve({ restored: 0, sessions: [] });
          try {
            const t = db.transaction([STORE_NAME, BACKUP_STORE], 'readwrite');
            items.forEach(s => t.objectStore(STORE_NAME).put(s));
            t.oncomplete = () => resolve({ restored: items.length, sessions: items });
            t.onerror = err => reject(err);
          } catch (err) {
            reject(err);
          }
        };
        rq.onerror = err => reject(err);
      } catch (err) {
        reject(err);
      }
    });
  }

  // --- ERROR LOG HELPERS ---
  function saveErrorLog(err) {
    return new Promise((resolve, reject) => {
      try {
        const entry = {
          timestamp: Date.now(),
          message: err?.message || String(err),
          stack: err?.stack || '',
          name: err?.name || 'Error',
          url: window.location.href,
          clientPlatform: navigator.userAgentData?.platform || 'unknown',
        };
        const t = db.transaction(ERROR_LOG_STORE, 'readwrite');
        t.objectStore(ERROR_LOG_STORE).put(entry);
        // Giới hạn 500 entries mới nhất
        const countRq = t.objectStore(ERROR_LOG_STORE).count();
        countRq.onsuccess = () => {
          if (countRq.result > 500) {
            const cursorRq = t.objectStore(ERROR_LOG_STORE).openCursor();
            cursorRq.onsuccess = e => {
              const cursor = e.target.result;
              if (cursor) {
                cursor.delete();
                cursor.continue();
              }
            };
          }
          resolve();
        };
        t.onerror = err => reject(err);
      } catch (e) {
        reject(e);
      }
    });
  }

  function getErrorLogs(limit = 100) {
    return new Promise((resolve, reject) => {
      try {
        const t = db.transaction(ERROR_LOG_STORE, 'readonly');
        const store = t.objectStore(ERROR_LOG_STORE);
        const rq = store.getAll();
        rq.onsuccess = () => {
          const logs = (rq.result || [])
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
            .slice(0, limit);
          resolve(logs);
        };
        rq.onerror = err => reject(err);
      } catch (e) {
        reject(e);
      }
    });
  }

  function clearErrorLogs() {
    return new Promise((resolve, reject) => {
      try {
        const t = db.transaction(ERROR_LOG_STORE, 'readwrite');
        t.objectStore(ERROR_LOG_STORE).clear();
        t.oncomplete = () => resolve();
        t.onerror = err => reject(err);
      } catch (e) {
        reject(e);
      }
    });
  }

  // --- PHASE 3: MEMORY TIERS / KNOWLEDGE GRAPH HELPERS ---
  function _store(name) {
    return db ? db.objectStoreNames.contains(name) : false;
  }
  function _txStores(names) {
    return db.transaction(names, 'readwrite');
  }

  function _saveItem(storeName, item) {
    return new Promise((resolve, reject) => {
      try {
        if (!_store(storeName)) return resolve(item);
        const t = db.transaction(storeName, 'readwrite');
        t.objectStore(storeName).put(item);
        t.oncomplete = () => resolve(item);
        t.onerror = e => reject(e);
      } catch (e) {
        reject(e);
      }
    });
  }
  function _getAll(storeName) {
    return new Promise((resolve, reject) => {
      try {
        if (!_store(storeName)) return resolve([]);
        const rq = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
        rq.onsuccess = () => resolve(rq.result || []);
        rq.onerror = e => reject(e);
      } catch (e) {
        reject(e);
      }
    });
  }
  function _deleteItem(storeName, id) {
    return new Promise((resolve, reject) => {
      try {
        if (!_store(storeName)) return resolve(true);
        const t = db.transaction(storeName, 'readwrite');
        t.objectStore(storeName).delete(id);
        t.oncomplete = () => resolve(true);
        t.onerror = e => reject(e);
      } catch (e) {
        reject(e);
      }
    });
  }
  function _clear(storeName) {
    return new Promise((resolve, reject) => {
      try {
        if (!_store(storeName)) return resolve(true);
        const t = db.transaction(storeName, 'readwrite');
        t.objectStore(storeName).clear();
        t.oncomplete = () => resolve(true);
        t.onerror = e => reject(e);
      } catch (e) {
        reject(e);
      }
    });
  }

  window.saveMemoryEpisode = item => _saveItem(MEMORY_EPISODES_STORE, item);
  window.getAllMemoryEpisodes = () => _getAll(MEMORY_EPISODES_STORE);
  window.deleteMemoryEpisode = id => _deleteItem(MEMORY_EPISODES_STORE, id);
  window.clearMemoryEpisodes = () => _clear(MEMORY_EPISODES_STORE);

  window.saveMemoryFact = item => _saveItem(MEMORY_FACTS_STORE, item);
  window.getAllMemoryFacts = () => _getAll(MEMORY_FACTS_STORE);
  window.deleteMemoryFact = id => _deleteItem(MEMORY_FACTS_STORE, id);
  window.clearMemoryFacts = () => _clear(MEMORY_FACTS_STORE);

  window.saveKgEntity = item => _saveItem(KG_ENTITIES_STORE, item);
  window.getAllKgEntities = () => _getAll(KG_ENTITIES_STORE);
  window.deleteKgEntity = id => _deleteItem(KG_ENTITIES_STORE, id);
  window.clearKgEntities = () => _clear(KG_ENTITIES_STORE);

  window.saveKgEdge = item => _saveItem(KG_EDGES_STORE, item);
  window.getAllKgEdges = () => _getAll(KG_EDGES_STORE);
  window.deleteKgEdge = id => _deleteItem(KG_EDGES_STORE, id);
  window.clearKgEdges = () => _clear(KG_EDGES_STORE);

  window.MEMORY_EPISODES_STORE = MEMORY_EPISODES_STORE;
  window.MEMORY_FACTS_STORE = MEMORY_FACTS_STORE;
  window.KG_ENTITIES_STORE = KG_ENTITIES_STORE;
  window.KG_EDGES_STORE = KG_EDGES_STORE;

  // --- PUBLIC API ---
  window.initDB = initDB;
  window.saveErrorLog = saveErrorLog;
  window.getErrorLogs = getErrorLogs;
  window.clearErrorLogs = clearErrorLogs;
  window.ERROR_LOG_STORE = ERROR_LOG_STORE;
  window.saveToDB = saveToDB;
  window.getAllFromDB = getAllFromDB;
  window.clearAllDB = clearAllDB;
  window.saveFileToLib = saveFileToLib;
  window.getAllFilesFromLib = getAllFilesFromLib;
  window.deleteFromDB = deleteFromDB;
  window.recordDeletedSessionId = recordDeletedSessionId;
  window.DB_NAME = DB_NAME;
  window.STORE_NAME = STORE_NAME;
  window.FILE_STORE = FILE_STORE;
  window.TTS_STORE = TTS_STORE;
  window.BACKUP_STORE = BACKUP_STORE;
  window.restoreSessionsFromBackup = restoreSessionsFromBackup;
})();
