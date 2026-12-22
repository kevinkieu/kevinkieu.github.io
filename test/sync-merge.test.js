beforeAll(() => {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/sync-merge.js'), 'utf8');
  new Function(code)();
});

const msg = (id, text, role = 'user') => ({ id, role, text });
const session = (id, his, extra = {}) => ({ id, his, name: id, ...extra });

describe('SyncMerge.mergeMessages', () => {
  it('hợp nhất tin của hai máy, không bên nào mất tin', () => {
    const local = [msg('a', '1'), msg('c', '3')];
    const remote = [msg('a', '1'), msg('b', '2'), msg('d', '4')];
    const r = window.SyncMerge.mergeMessages(local, remote);
    expect(r.his.map(m => m.id)).toEqual(['a', 'c', 'b', 'd']);
    expect(r.changed).toBe(true);
    expect(r.localAhead).toBe(true); // 'c' chưa có trên Cloud
  });

  it('không nhân đôi tin không có id (cùng nội dung)', () => {
    const local = [{ role: 'user', text: 'hello' }];
    const remote = [{ role: 'user', text: 'hello' }];
    const r = window.SyncMerge.mergeMessages(local, remote);
    expect(r.his).toHaveLength(1);
    expect(r.changed).toBe(false);
  });

  it('prune (tombstone) loại tin đã xóa ở cả hai phía', () => {
    const local = [msg('a', '1'), msg('x', 'deleted')];
    const remote = [msg('a', '1'), msg('x', 'deleted'), msg('b', '2')];
    const r = window.SyncMerge.mergeMessages(local, remote, his => his.filter(m => m.id !== 'x'));
    expect(r.his.map(m => m.id)).toEqual(['a', 'b']);
  });
});

describe('SyncMerge.mergeSessions', () => {
  it('giữ tin mới của cả hai máy trong cùng một phiên', () => {
    const local = [session('s1', [msg('a', '1'), msg('b', '2')], { updatedAt: 100 })];
    const remote = [session('s1', [msg('a', '1'), msg('c', '3')], { updatedAt: 200 })];
    const r = window.SyncMerge.mergeSessions(local, remote);
    expect(r.sessions).toHaveLength(1);
    expect(r.sessions[0].his.map(m => m.id)).toEqual(['a', 'b', 'c']);
    expect(r.sessions[0].updatedAt).toBe(200);
    expect(r.localAhead).toBe(true);
  });

  it('bỏ phiên đã xóa (tombstone) ở cả local và cloud', () => {
    const local = [session('s1', []), session('gone', [])];
    const remote = [session('s1', []), session('gone', [])];
    const r = window.SyncMerge.mergeSessions(local, remote, {
      deletedSessionIds: ['gone'],
    });
    expect(r.sessions.map(s => s.id)).toEqual(['s1']);
  });

  it('phiên chỉ có ở máy này được đánh dấu cần đẩy lên', () => {
    const r = window.SyncMerge.mergeSessions([session('new', [msg('a', '1')])], []);
    expect(r.localAhead).toBe(true);
    expect(r.sessions).toHaveLength(1);
  });
});

describe('SyncMerge.mergeMessages factCheck persistence', () => {
  const fc = (verdict, checkedAt) => ({
    claims: ['c'],
    verdicts: [{ claim: 'c', verdict, sources: [] }],
    agg: { total: 1 },
    checkedAt,
  });

  it('local có factCheck, Cloud chưa có -> giữ factCheck và báo localAhead để đẩy lên', () => {
    const local = [{ ...msg('m1', 'trả lời', 'model'), factCheck: fc('supported', 200) }];
    const remote = [msg('m1', 'trả lời', 'model')];
    const r = window.SyncMerge.mergeMessages(local, remote);
    expect(r.his[0].factCheck.verdicts[0].verdict).toBe('supported');
    expect(r.localAhead).toBe(true);
  });

  it('Cloud có factCheck, local chưa có -> khôi phục vào bản merge', () => {
    const local = [msg('m1', 'trả lời', 'model')];
    const remote = [{ ...msg('m1', 'trả lời', 'model'), factCheck: fc('contradicted', 100) }];
    const r = window.SyncMerge.mergeMessages(local, remote);
    expect(r.his[0].factCheck.verdicts[0].verdict).toBe('contradicted');
    expect(r.changed).toBe(true);
  });

  it('cùng tin, checkedAt mới hơn thắng factCheck', () => {
    const local = [{ ...msg('m1', 'trả lời', 'model'), factCheck: fc('supported', 100) }];
    const remote = [{ ...msg('m1', 'trả lời', 'model'), factCheck: fc('contradicted', 300) }];
    const r = window.SyncMerge.mergeMessages(local, remote);
    expect(r.his[0].factCheck.verdicts[0].verdict).toBe('contradicted');
    expect(r.changed).toBe(true);
  });

  it('tin cũ không có factCheck vẫn merge bình thường (không thêm trường)', () => {
    const r = window.SyncMerge.mergeMessages([msg('a', '1')], [msg('a', '1')]);
    expect(r.his[0]).not.toHaveProperty('factCheck');
    expect(r.changed).toBe(false);
  });
});

describe('SyncMerge.mergeMedications', () => {
  it('bản updatedAt mới hơn thắng, không xóa thuốc chỉ vì thiếu ở bản kia', () => {
    const local = [
      { id: 'm1', name: 'A', updatedAt: 100 },
      { id: 'm2', name: 'B', updatedAt: 50 },
    ];
    const remote = [{ id: 'm1', name: 'A-mới', updatedAt: 200 }];
    const r = window.SyncMerge.mergeMedications(local, remote);
    const byId = Object.fromEntries(r.medications.map(m => [m.id, m]));
    expect(byId.m1.name).toBe('A-mới');
    expect(byId.m2.name).toBe('B');
    expect(r.changed).toBe(true);
  });

  it('tombstone chặn thuốc hồi sinh từ Cloud', () => {
    const r = window.SyncMerge.mergeMedications(
      [{ id: 'm1', name: 'A', updatedAt: 100 }],
      [{ id: 'm1', name: 'A', updatedAt: 100 }],
      { deletedMedIds: ['m1'] }
    );
    expect(r.medications).toHaveLength(0);
  });

  it('sửa thuốc ở máy này (updatedAt mới hơn) được đẩy lên Cloud', () => {
    const r = window.SyncMerge.mergeMedications(
      [{ id: 'm1', name: 'Mới', updatedAt: 300 }],
      [{ id: 'm1', name: 'Cũ', updatedAt: 100 }]
    );
    expect(r.medications[0].name).toBe('Mới');
    expect(r.localAhead).toBe(true);
  });
});

describe('SyncMerge.mergeMedHistory', () => {
  it('hợp nhất lịch sử, không mất cữ đã uống của máy kia', () => {
    const local = [{ id: 'h1', medId: 'm1', timeStr: '08:00', date: '2026-01-01', timestamp: 1 }];
    const remote = [{ id: 'h2', medId: 'm1', timeStr: '20:00', date: '2026-01-01', timestamp: 2 }];
    const r = window.SyncMerge.mergeMedHistory(local, remote);
    expect(r.history.map(h => h.id).sort()).toEqual(['h1', 'h2']);
  });
});
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function load(relativePath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relativePath), 'utf8');
  eval(code);
}

function stubDocumentIds() {
  const original = document.getElementById.bind(document);
  const cache = new Map();
  const makeEl = id => ({
    id,
    onclick: null,
    onchange: null,
    value: '',
    checked: false,
    disabled: false,
    textContent: '',
    innerText: '',
    innerHTML: '',
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener() {},
    removeEventListener() {},
    appendChild() {},
    querySelector: () => makeEl(`${id}-child`),
    querySelectorAll: () => [],
  });
  document.getElementById = id => {
    if (!cache.has(id)) cache.set(id, makeEl(id));
    return cache.get(id);
  };
  return () => {
    document.getElementById = original;
  };
}

describe('sync mergeDynamicProviders', () => {
  beforeAll(() => {
    load('js/cipher.js');
    load('js/provider-registry.js');
    load('js/model-registry.js');
    load('js/dynamic-providers-crud.js');
    load('js/dynamic-providers-config-sync.js');
    load('js/dynamic-providers-runtime.js');
    load('js/dynamic-providers.js');
    load('js/sync-settings-merge.js');
    load('js/sync-merge-core.js');
    load('js/sync-gist-transport.js');
    load('js/sync-cloud-restore.js');
    load('js/sync-gist-push.js');
    load('js/sync-cloud-modal.js');
    load('js/sync-cloud-controller.js');
    load('js/sync-local-ahead.js');
    load('js/sync-cloud-merge.js');
    load('js/sync-cloud-merge.js');
    const restore = stubDocumentIds();
    try {
      load('js/sync.js');
    } finally {
      restore();
    }
  });
  beforeEach(() => {
    localStorage.clear();
    // reload dynamic providers defaults
    window.DynamicProviders.init();
  });

  it('local newer keeps deleted model deleted', () => {
    // add a model then delete it
    window.DynamicProviders.addProvider({
      id: 'kilo',
      label: 'Kilo',
      type: 'openai_compat',
      baseUrl: 'https://x',
      keyCount: 1,
      keyPrefix: 'jarvis_provider_kilo_api',
      keyNamePrefix: 'jarvis_provider_kilo_api_name',
    });
    window.DynamicProviders.addModel({ id: 'm1', provider: 'kilo', label: 'M1' });
    const modelKey = 'kilo/m1';
    // delete model
    window.DynamicProviders.deleteModel(modelKey);
    expect(window.DynamicProviders.findModelById('m1')).toBeNull();
    // bump timestamp already by deleteModel
    const localTs = window.DynamicProviders.getUpdatedAt();
    // cloud still contains deleted model, older timestamp
    const cloudDP = {
      providers: {
        kilo: window.DynamicProviders.getProvider('kilo') || {
          id: 'kilo',
          label: 'Kilo',
          type: 'openai_compat',
          baseUrl: 'https://x',
          keyCount: 1,
          keyPrefix: 'jarvis_provider_kilo_api',
          keyNamePrefix: 'jarvis_provider_kilo_api_name',
        },
      },
      models: { 'kilo/m1': { id: 'm1', provider: 'kilo', label: 'M1' } },
      updatedAt: localTs - 1000,
    };
    const changed = window.JarvisSync.mergeDynamicProviders(cloudDP);
    expect(changed).toBe(false);
    expect(window.DynamicProviders.findModelById('m1')).toBeNull();
  });

  it('both timestamps 0 adds missing models', () => {
    // reset timestamp to 0
    localStorage.setItem('jarvis_dynamic_providers_updated_at', '0');
    // ensure no kilo
    const cloudDP = {
      providers: {
        kilo: {
          id: 'kilo',
          label: 'Kilo',
          type: 'openai_compat',
          baseUrl: 'https://x',
          keyCount: 1,
          keyPrefix: 'jarvis_provider_kilo_api',
          keyNamePrefix: 'jarvis_provider_kilo_api_name',
        },
      },
      models: { 'kilo/m1': { id: 'm1', provider: 'kilo', label: 'M1' } },
      updatedAt: 0,
    };
    const changed = window.JarvisSync.mergeDynamicProviders(cloudDP);
    expect(changed).toBe(true);
    expect(window.DynamicProviders.findModelById('m1')).toBeTruthy();
  });

  it('cloud newer propagates deletions via replace', () => {
    window.DynamicProviders.addProvider({
      id: 'kilo',
      label: 'Kilo',
      type: 'openai_compat',
      baseUrl: 'https://x',
      keyCount: 1,
      keyPrefix: 'jarvis_provider_kilo_api',
      keyNamePrefix: 'jarvis_provider_kilo_api_name',
    });
    window.DynamicProviders.addModel({ id: 'm1', provider: 'kilo', label: 'M1' });
    const localTs = window.DynamicProviders.getUpdatedAt();
    // cloud has no kilo model, newer timestamp
    const cloudDP = {
      providers: {
        kilo: {
          id: 'kilo',
          label: 'Kilo',
          type: 'openai_compat',
          baseUrl: 'https://x',
          keyCount: 1,
          keyPrefix: 'jarvis_provider_kilo_api',
          keyNamePrefix: 'jarvis_provider_kilo_api_name',
        },
      },
      models: {},
      updatedAt: localTs + 1000,
    };
    const changed = window.JarvisSync.mergeDynamicProviders(cloudDP);
    expect(changed).toBe(true);
    expect(window.DynamicProviders.findModelById('m1')).toBeNull();
  });
});
