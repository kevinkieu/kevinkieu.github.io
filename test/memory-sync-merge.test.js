import { describe, it, expect, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

beforeAll(() => {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/sync-merge.js'), 'utf8');
  new Function(code)();
});

describe('SyncMerge.mergeMemoryRecords', () => {
  it('union of disjoint records', () => {
    const local = [{ id: 'a', x: 1, updatedAt: 1 }];
    const remote = [{ id: 'b', x: 2, updatedAt: 2 }];
    const r = window.SyncMerge.mergeMemoryRecords(local, remote);
    expect(r.records.map(x => x.id).sort()).toEqual(['a', 'b']);
    expect(r.changed).toBe(true);
  });

  it('same-id conflict resolved by timestamp (newer wins)', () => {
    const local = [{ id: 'a', x: 'local', updatedAt: 10 }];
    const remote = [{ id: 'a', x: 'remote', updatedAt: 20 }];
    const r = window.SyncMerge.mergeMemoryRecords(local, remote);
    expect(r.records).toHaveLength(1);
    expect(r.records[0].x).toBe('remote');
  });

  it('empty local does not wipe remote', () => {
    const remote = [{ id: 'a', x: 1, updatedAt: 1 }];
    const r = window.SyncMerge.mergeMemoryRecords([], remote);
    expect(r.records).toHaveLength(1);
    expect(r.records[0].id).toBe('a');
  });

  it('legacy/missing arrays accepted', () => {
    const r = window.SyncMerge.mergeMemoryRecords(undefined, undefined);
    expect(r.records).toEqual([]);
  });

  it('local-only record marks localAhead', () => {
    const local = [{ id: 'a', x: 1, updatedAt: 5 }];
    const remote = [];
    const r = window.SyncMerge.mergeMemoryRecords(local, remote);
    expect(r.localAhead).toBe(true);
    expect(r.records).toHaveLength(1);
  });
});
