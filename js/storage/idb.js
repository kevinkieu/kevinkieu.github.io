/* ==========================================================================
   Jarvis AI - IndexedDB facade (Phase 1)
   Thin async wrapper; sau này swap sang SQLite bằng cùng interface.
   ========================================================================== */

export function openDB(name, version, upgrade) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(name, version);
    req.onupgradeneeded = e => {
      try {
        if (upgrade) upgrade(e.target.result, e);
      } catch (err) {
        console.warn(err);
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
    req.onblocked = () => console.warn('[IDB] blocked');
  });
}

export function tx(db, stores, mode = 'readonly') {
  return db.transaction(stores, mode);
}

export function reqToPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

export async function get(db, store, key) {
  const t = db.transaction(store, 'readonly');
  return reqToPromise(t.objectStore(store).get(key));
}

export async function put(db, store, value) {
  const t = db.transaction(store, 'readwrite');
  t.objectStore(store).put(value);
  return new Promise((resolve, reject) => {
    t.oncomplete = () => resolve(value);
    t.onerror = e => reject(e.target.error);
  });
}

export async function del(db, store, key) {
  const t = db.transaction(store, 'readwrite');
  t.objectStore(store).delete(key);
  return new Promise((resolve, reject) => {
    t.oncomplete = () => resolve(true);
    t.onerror = e => reject(e.target.error);
  });
}

export async function getAll(db, store) {
  const t = db.transaction(store, 'readonly');
  return reqToPromise(t.objectStore(store).getAll());
}

export async function count(db, store) {
  const t = db.transaction(store, 'readonly');
  return reqToPromise(t.objectStore(store).count());
}

export async function clearStore(db, store) {
  const t = db.transaction(store, 'readwrite');
  t.objectStore(store).clear();
  return new Promise((resolve, reject) => {
    t.oncomplete = () => resolve(true);
    t.onerror = e => reject(e.target.error);
  });
}

if (typeof window !== 'undefined') {
  window.idb = { openDB, tx, reqToPromise, get, put, del, getAll, count, clearStore };
}
export default { openDB, tx, reqToPromise, get, put, del, getAll, count, clearStore };
