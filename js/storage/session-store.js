/* ==========================================================================
   Jarvis AI - Session store strangler shim (Phase 1.3b)
   Khi `jarvis_use_sqlite === 'true'`: đọc/ghi sessions từ SQLite (OPFS).
   IDB vẫn được ghi song song (fallback/rollback).
   ========================================================================= */

export function useSqliteSessions() {
  try {
    return localStorage.getItem('jarvis_use_sqlite') === 'true';
  } catch {
    return false;
  }
}

export function setUseSqliteSessions(on) {
  try {
    localStorage.setItem('jarvis_use_sqlite', on ? 'true' : 'false');
  } catch {}
}

async function getAdapter() {
  if (window.sqliteAdapter) return window.sqliteAdapter;
  try {
    const mod = await import('./sqlite.js');
    return mod;
  } catch {
    return null;
  }
}

export async function loadSessionsFromSqlite() {
  const adapter = await getAdapter();
  if (!adapter || !adapter.isSqliteSupported()) return null;
  try {
    const h = await adapter.openOpfsDb('jarvis.db');
    const rows = await adapter.querySql(h, 'SELECT data FROM sessions');
    await adapter.closeSqlite(h);
    return rows
      .map(r => {
        try {
          return JSON.parse(r.data);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch (e) {
    console.warn('[session-store] load fail:', e);
    return null;
  }
}

export async function upsertSessionToSqlite(s) {
  if (!useSqliteSessions()) return;
  const adapter = await getAdapter();
  if (!adapter || !adapter.isSqliteSupported()) return;
  try {
    const h = await adapter.openOpfsDb('jarvis.db');
    const data = JSON.stringify(s);
    const esc = v =>
      v === null || v === undefined ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`;
    await adapter.execSql(
      h,
      `INSERT OR REPLACE INTO sessions(id,title,model,folder,color,createdAt,updatedAt,data) VALUES(${esc(s.id)},${esc(s.title || s.name)},${esc(s.mod)},${esc(s.folder)},${esc(s.color)},${esc(s.createdAt || Date.now())},${esc(Date.now())},${esc(data)})`
    );
    await adapter.closeSqlite(h);
  } catch (e) {
    console.warn('[session-store] upsert fail:', e);
  }
}

export async function deleteSessionFromSqlite(id) {
  if (!useSqliteSessions()) return;
  const adapter = await getAdapter();
  if (!adapter || !adapter.isSqliteSupported()) return;
  try {
    const h = await adapter.openOpfsDb('jarvis.db');
    const esc = v =>
      v === null || v === undefined ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`;
    await adapter.execSql(h, `DELETE FROM sessions WHERE id=${esc(id)}`);
    await adapter.execSql(h, `DELETE FROM messages WHERE sessionId=${esc(id)}`);
    await adapter.closeSqlite(h);
  } catch (e) {
    console.warn('[session-store] delete fail:', e);
  }
}

if (typeof window !== 'undefined') {
  window.useSqliteSessions = useSqliteSessions;
  window.setUseSqliteSessions = setUseSqliteSessions;
  window.loadSessionsFromSqlite = loadSessionsFromSqlite;
  window.upsertSessionToSqlite = upsertSessionToSqlite;
  window.deleteSessionFromSqlite = deleteSessionFromSqlite;
}

export default {
  useSqliteSessions,
  setUseSqliteSessions,
  loadSessionsFromSqlite,
  upsertSessionToSqlite,
  deleteSessionFromSqlite,
};
