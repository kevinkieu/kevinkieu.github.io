import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi } from 'vitest';

// Parity test cho read-path Phase 1.3b (công việc còn lại của Phase 1):
// khi `jarvis_use_sqlite` bật/tắt, dữ liệu đọc ra từ SQLite phải trùng với
// dữ liệu IDB đã ghi (song song). Dùng fake adapter in-memory mô phỏng đúng API
// js/storage/sqlite.js mà session-store.js tiêu thụ.

function parseSqlStringList(valuesSql) {
  // Tách các giá trị ở cấp trên nhất, tôn trọng '' escaping ('' = dấu nháy đơn)
  const parts = [];
  let cur = '';
  let inStr = false;
  let started = false;
  const flush = () => {
    if (started) {
      parts.push(inStr ? cur : cur.trim());
      started = false;
      cur = '';
    }
  };
  for (let i = 0; i < valuesSql.length; i++) {
    const ch = valuesSql[i];
    if (inStr) {
      if (ch === "'") {
        if (valuesSql[i + 1] === "'") {
          cur += "'";
          i++;
        } else {
          inStr = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === "'") {
      inStr = true;
      started = true;
    } else if (ch === ',') {
      flush();
    } else {
      cur += ch;
      started = true;
    }
  }
  flush();
  return parts;
}

function makeFakeSqliteAdapter() {
  const state = { sessions: new Map() };
  const open = vi.fn(async () => ({ sqlite: null, db: 'fake-db', vfs: {} }));
  const exec = vi.fn(async (h, sql) => {
    const s = String(sql);
    let m = s.match(/^INSERT OR REPLACE INTO sessions\([^)]*\)VALUES\((.*)\);?$/i);
    // INSERT OR REPLACE INTO sessions(a,b,...) VALUES('...','...')
    m = m || s.match(/INSERT OR REPLACE INTO sessions\(([^)]*)\)\s*VALUES\(([\s\S]*)\);?$/i);
    if (m) {
      const cols = m[1].split(',').map(c => c.trim());
      const vals = parseSqlStringList(m[2]);
      const row = {};
      cols.forEach((c, i) => {
        const v = vals[i];
        row[c] = v === 'NULL' || v === undefined || (v === '' && /^NULL$/i.test(v)) ? null : v;
        if (v === 'NULL') row[c] = null;
      });
      if (row.id != null && row.data != null) {
        state.sessions.set(row.id, row);
      }
      return;
    }
    const del = s.match(/DELETE FROM sessions WHERE id=(.*?);?$/i);
    if (del) {
      const id = parseSqlStringList(del[1])[0];
      state.sessions.delete(id);
      return;
    }
  });
  const query = vi.fn(async (h, sql) => {
    const s = String(sql);
    if (/^SELECT data FROM sessions/i.test(s)) {
      return [...state.sessions.values()].map(r => ({ data: r.data }));
    }
    return [];
  });
  const close = vi.fn(async () => {});
  return {
    state,
    openOpfsDb: open,
    execSql: exec,
    querySql: query,
    closeSqlite: close,
    isSqliteSupported: () => true,
  };
}

// Ghi session thẳng vào fake-indexeddb (giả lập database.js IDB store)
function idbPutSessions(sessions) {
  return new Promise((resolve, reject) => {
    const rq = indexedDB.open('JavissUltimateOS_DB', 9);
    rq.onupgradeneeded = e => {
      const d = e.target.result;
      if (!d.objectStoreNames.contains('chat_sessions'))
        d.createObjectStore('chat_sessions', { keyPath: 'id' });
    };
    rq.onsuccess = async e => {
      const db = e.target.result;
      const tx = db.transaction('chat_sessions', 'readwrite');
      const store = tx.objectStore('chat_sessions');
      sessions.forEach(s => store.put(s));
      tx.oncomplete = () => resolve();
      tx.onerror = err => reject(err);
    };
    rq.onerror = err => reject(err);
  });
}

function idbGetAllSessions() {
  return new Promise((resolve, reject) => {
    const rq = indexedDB.open('JavissUltimateOS_DB', 9);
    rq.onsuccess = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('chat_sessions')) return resolve([]);
      const g = db.transaction('chat_sessions', 'readonly').objectStore('chat_sessions').getAll();
      g.onsuccess = () => resolve(g.result || []);
      g.onerror = err => reject(err);
    };
    rq.onerror = err => reject(err);
  });
}

const makeSessions = () => [
  {
    id: 's1',
    name: 'Phiên 1',
    his: [{ id: 'm1', role: 'user', text: 'Xin chào' }],
    createdAt: 1700000000000,
  },
  {
    id: 's2',
    name: 'Tiếng Việt \'có dấu\' & dấu "ngoặc kép"',
    his: [],
    createdAt: 1700000000001,
  },
  {
    id: 's3',
    name: "Nhiều dòng\nxuống hàng & emoji 🚀 'quote' '' double ''",
    his: [{ id: 'm2', role: 'model', text: 'OK' }],
    createdAt: 1700000000002,
  },
];

let store;
beforeEach(async () => {
  vi.resetModules();
  localStorage.setItem('jarvis_use_sqlite', 'true');
  store = await import('../js/storage/session-store.js');
});

describe('session-store parity (Phase 1)', () => {
  it('upsert + load: SQLite trả về đúng dữ liệu đã ghi (round-trip)', async () => {
    const adapter = makeFakeSqliteAdapter();
    window.sqliteAdapter = adapter;
    const sessions = makeSessions();
    for (const s of sessions) await store.upsertSessionToSqlite(s);
    const loaded = await store.loadSessionsFromSqlite();
    expect(loaded).not.toBeNull();
    expect(loaded).toHaveLength(3);
    const byId = Object.fromEntries(loaded.map(s => [s.id, s]));
    expect(byId.s1).toEqual(sessions[0]);
    expect(byId.s2.name).toBe(sessions[1].name);
    // ký tự đặc biệt: nháy đơn, nháy kép, xuống dòng, emoji
    expect(byId.s3.name).toBe(sessions[2].name);
    expect(byId.s2.name).toContain("'có dấu'");
  });

  it('parity với IndexedDB: nội dung load từ SQLite == nội dung IDB ghi song song', async () => {
    const adapter = makeFakeSqliteAdapter();
    window.sqliteAdapter = adapter;
    const sessions = makeSessions();
    await idbPutSessions(sessions);
    for (const s of sessions) await store.upsertSessionToSqlite(s);
    const fromSqlite = (await store.loadSessionsFromSqlite()).sort((a, b) =>
      a.id.localeCompare(b.id)
    );
    const fromIdb = (await idbGetAllSessions())
      .map(s => JSON.parse(JSON.stringify(s)))
      .sort((a, b) => a.id.localeCompare(b.id));
    expect(fromSqlite).toEqual(fromIdb);
  });

  it('flag TẮT: upsert/delete không đụng vào SQLite (read-path vẫn dùng IDB)', async () => {
    localStorage.setItem('jarvis_use_sqlite', 'false');
    const adapter = makeFakeSqliteAdapter();
    window.sqliteAdapter = adapter;
    const sessions = makeSessions();
    for (const s of sessions) await store.upsertSessionToSqlite(s);
    expect(adapter.execSql).not.toHaveBeenCalled();
    // delete cũng không chạm
    await store.deleteSessionFromSqlite('s1');
    expect(adapter.execSql).not.toHaveBeenCalled();
    expect(store.useSqliteSessions()).toBe(false);
  });

  it('delete: SQLite xoá cả sessions khỏi kho fake', async () => {
    const adapter = makeFakeSqliteAdapter();
    window.sqliteAdapter = adapter;
    const sessions = makeSessions();
    for (const s of sessions) await store.upsertSessionToSqlite(s);
    await store.deleteSessionFromSqlite('s2');
    const loaded = await store.loadSessionsFromSqlite();
    expect(loaded.map(s => s.id).sort()).toEqual(['s1', 's3']);
  });

  it('load thất bại adapter -> trả null (người gùng fallback IDB)', async () => {
    window.sqliteAdapter = {
      ...makeFakeSqliteAdapter(),
      openOpfsDb: vi.fn(async () => {
        throw new Error('OPFS unavailable');
      }),
    };
    const loaded = await store.loadSessionsFromSqlite();
    expect(loaded).toBeNull();
  });
});
