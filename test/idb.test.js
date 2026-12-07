import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { openDB, get, put, getAll, del, count } from '../js/storage/idb.js';

describe('idb.js', () => {
  it('CRUD roundtrip', async () => {
    const db = await openDB('testdb_' + Math.random(), 1, d => {
      if (!d.objectStoreNames.contains('items')) d.createObjectStore('items', { keyPath: 'id' });
    });
    await put(db, 'items', { id: 'a', v: 1 });
    await put(db, 'items', { id: 'b', v: 2 });
    expect(await count(db, 'items')).toBe(2);
    expect(await get(db, 'items', 'a')).toEqual({ id: 'a', v: 1 });
    const all = await getAll(db, 'items');
    expect(all.length).toBe(2);
    await del(db, 'items', 'a');
    expect(await count(db, 'items')).toBe(1);
  });
});
