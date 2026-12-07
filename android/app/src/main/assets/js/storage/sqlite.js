/* ==========================================================================
   Jarvis AI - SQLite adapter (wa-sqlite + OPFS) (Phase 1.2)
   Lazy-loaded; only in browsers with OPFS + WASM.
   ========================================================================== */

const VENDOR = '/assets/vendor/wa-sqlite';

export async function openOpfsDb(name = 'jarvis.db') {
  const factoryMod = await import(/* @vite-ignore */ `${VENDOR}/wa-sqlite-async.mjs`);
  const module = await factoryMod.default();

  const apiMod = await import(/* @vite-ignore */ `${VENDOR}/src/sqlite-api.js`);
  const sqlite = apiMod.Factory(module);

  const vfsMod = await import(
    /* @vite-ignore */ `${VENDOR}/src/examples/OriginPrivateFileSystemVFS.js`
  );
  class Wrapper extends vfsMod.OriginPrivateFileSystemVFS {
    handleAsync(f) {
      return f();
    }
  }
  const vfs = new Wrapper();
  sqlite.vfs_register(vfs, false);

  const db = await sqlite.open_v2(name, 0x06, vfs.name);
  return { sqlite, db, vfs };
}

export async function execSql(handle, sql) {
  const { sqlite, db } = handle;
  await sqlite.exec(db, sql);
}

export async function querySql(handle, sql, cb) {
  const { sqlite, db } = handle;
  const rows = [];
  await sqlite.exec(db, sql, (row, columns) => {
    const obj = {};
    columns.forEach((c, i) => {
      obj[c] = row[i];
    });
    if (typeof cb === 'function') cb(obj);
    rows.push(obj);
  });
  return rows;
}

export async function closeSqlite(handle) {
  const { sqlite, db, vfs } = handle;
  await sqlite.close(db);
  if (vfs && typeof vfs.close === 'function') await vfs.close();
}

export function isSqliteSupported() {
  return (
    typeof WebAssembly !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    !!navigator.storage &&
    typeof navigator.storage.getDirectory === 'function'
  );
}

export const SCHEMA_V1 = `
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  title TEXT,
  model TEXT,
  folder TEXT,
  color TEXT,
  createdAt INTEGER,
  updatedAt INTEGER,
  data TEXT
);
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  sessionId TEXT,
  role TEXT,
  content TEXT,
  createdAt INTEGER,
  FOREIGN KEY(sessionId) REFERENCES sessions(id)
);
CREATE INDEX IF NOT EXISTS idx_messages_session ON messages(sessionId);
CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(content, content='messages', content_rowid='rowid');
CREATE TABLE IF NOT EXISTS memories (
  id TEXT PRIMARY KEY,
  text TEXT,
  vector TEXT,
  type TEXT,
  createdAt INTEGER
);
CREATE TABLE IF NOT EXISTS files (
  id TEXT PRIMARY KEY,
  name TEXT,
  mime TEXT,
  size INTEGER,
  data TEXT,
  createdAt INTEGER
);
CREATE TABLE IF NOT EXISTS tts_library (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT,
  voice TEXT,
  createdAt INTEGER
);
CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT
);
`;

export async function applySchema(handle) {
  await execSql(handle, SCHEMA_V1);
}

export async function getMeta(handle, key) {
  const rows = await querySql(handle, `SELECT value FROM meta WHERE key='${key}'`);
  return rows.length ? rows[0].value : null;
}

export async function setMeta(handle, key, value) {
  await execSql(
    handle,
    `INSERT OR REPLACE INTO meta(key,value) VALUES('${key}','${String(value).replace(/'/g, "''")}')`
  );
}

if (typeof window !== 'undefined') {
  window.sqliteAdapter = {
    openOpfsDb,
    execSql,
    querySql,
    closeSqlite,
    isSqliteSupported,
    applySchema,
    SCHEMA_V1,
    getMeta,
    setMeta,
  };
}
export default {
  openOpfsDb,
  execSql,
  querySql,
  closeSqlite,
  isSqliteSupported,
  applySchema,
  SCHEMA_V1,
  getMeta,
  setMeta,
};
