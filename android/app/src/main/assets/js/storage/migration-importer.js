/* ==========================================================================
   Jarvis AI - Migration importer (IndexedDB -> SQLite) (Phase 1.2)
   One-shot, idempotent (meta flag 'migrated_from_idb').
   ========================================================================== */

import { openOpfsDb, applySchema, execSql, querySql, setMeta, getMeta } from './sqlite.js';

function openIDB(name, version) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(name, version);
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

async function getAllFromIDB(dbName, version, storeName) {
  try {
    const db = await openIDB(dbName, version);
    if (!db.objectStoreNames.contains(storeName)) {
      db.close();
      return [];
    }
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = e => resolve(e.target.result || []);
      req.onerror = e => reject(e.target.error);
    }).finally(() => db.close());
  } catch (e) {
    console.warn('[migration] read failed', dbName, storeName, e);
    return [];
  }
}

function esc(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
}

export async function runMigration() {
  if (!window.sqliteAdapter || !window.sqliteAdapter.isSqliteSupported()) {
    throw new Error('SQLite/OPFS not supported');
  }
  const handle = await openOpfsDb('jarvis.db');
  await applySchema(handle);

  const already = await getMeta(handle, 'migrated_from_idb');
  if (already === '1') {
    await window.sqliteAdapter.closeSqlite(handle);
    return { skipped: true };
  }

  let sessions = 0;
  let messages = 0;
  let memories = 0;
  let files = 0;

  // Sessions + messages
  const idbSessions = await getAllFromIDB('JavissUltimateOS_DB', 9, 'chat_sessions');
  for (const s of idbSessions) {
    const data = JSON.stringify(s);
    await execSql(
      handle,
      `INSERT OR REPLACE INTO sessions(id,title,model,folder,color,createdAt,updatedAt,data) VALUES(${esc(s.id)},${esc(s.title || s.name)},${esc(s.mod)},${esc(s.folder)},${esc(s.color)},${esc(s.createdAt || Date.now())},${esc(s.updatedAt || Date.now())},${esc(data)})`
    );
    sessions++;
    // Extract messages
    const his = Array.isArray(s.his) ? s.his : Array.isArray(s.messages) ? s.messages : [];
    for (const m of his) {
      const mid = m.id || `${s.id}_${messages}`;
      await execSql(
        handle,
        `INSERT OR REPLACE INTO messages(id,sessionId,role,content,createdAt) VALUES(${esc(mid)},${esc(s.id)},${esc(m.role)},${esc(m.content || m.text)},${esc(m.createdAt || Date.now())})`
      );
      messages++;
    }
  }

  // Knowledge vectors -> memories
  const vectors = await getAllFromIDB('Jarvis_Vector_DB', 1, 'knowledge_vectors');
  for (const v of vectors) {
    await execSql(
      handle,
      `INSERT OR REPLACE INTO memories(id,text,vector,type,createdAt) VALUES(${esc(v.id)},${esc(v.text)},${esc(JSON.stringify(v.vector || []))},${esc(v.type)},${esc(v.createdAt || Date.now())})`
    );
    memories++;
  }

  // Files
  const filesArr = await getAllFromIDB('JavissUltimateOS_DB', 9, 'file_library');
  for (const f of filesArr) {
    await execSql(
      handle,
      `INSERT OR REPLACE INTO files(id,name,mime,size,data,createdAt) VALUES(${esc(f.id)},${esc(f.name)},${esc(f.mime || f.mimeType)},${esc(f.size)},${esc(f.data || f.base64)},${esc(f.createdAt || Date.now())})`
    );
    files++;
  }

  // TTS library
  const ttsArr = await getAllFromIDB('JavissUltimateOS_DB', 9, 'tts_audio_library');
  for (const t of ttsArr) {
    await execSql(
      handle,
      `INSERT OR REPLACE INTO tts_library(id,text,voice,createdAt) VALUES(${esc(t.id)},${esc(t.text)},${esc(t.voice)},${esc(t.createdAt || Date.now())})`
    );
  }

  // Rebuild FTS index
  try {
    await execSql(handle, `INSERT INTO messages_fts(messages_fts) VALUES('rebuild')`);
  } catch (e) {
    console.warn('[migration] FTS rebuild failed:', e);
  }

  await setMeta(handle, 'migrated_from_idb', '1');
  await setMeta(handle, 'migrated_at', String(Date.now()));
  await setMeta(handle, 'counts', JSON.stringify({ sessions, messages, memories, files }));

  await window.sqliteAdapter.closeSqlite(handle);
  return { skipped: false, sessions, messages, memories, files };
}

if (typeof window !== 'undefined') {
  window.migrationImporter = { run: runMigration };
}
export default { run: runMigration };
