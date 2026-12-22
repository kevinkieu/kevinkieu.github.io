import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

// Nạp đúng các file production (không chép lại logic) để test bắt được hồi quy thật:
// cipher.js giữ format JVENC_, key-config-sync.js / export.js / sync.js là 3 đường
// đưa key lên Gist + backup JSON và khôi phục về máy mới.
function load(relativePath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relativePath), 'utf8');
  eval(code);
}

// sync.js giữ tham chiếu DOM ngay lúc nạp (nút mở modal, ô PAT...) nên cần một DOM giả.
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

const SECRET_CONFIG_RE =
  /(^jarvis_api_\d+$)|(_keys?_\d+$)|(_api_\d+$)|(_api_key$)|(^brave_worker_url$)/;

const KEYS = {
  jarvis_api_1: 'AIzaSyGoogleKey-1',
  jarvis_openrouter_keys_1: 'sk-or-v1-openrouter-1',
  jarvis_nvidia_keys_1: 'nvapi-nvidia-1',
  jarvis_cohere_keys_1: 'cohere-key-1',
  jarvis_explabs_api_1: 'explabs-key-1',
  tavily_api_key: 'tvly-secret-1',
  jarvis_kilo_api_1: 'kilo-secret-1',
};

function blobText(blob) {
  if (blob && Array.isArray(blob.parts)) return String(blob.parts[0]);
  if (blob && typeof blob.text === 'function') return blob.text();
  return '';
}

describe('JVENC_ - vòng obfuscate giữa cipher / key-config-sync / export / sync', () => {
  beforeAll(() => {
    load('js/cipher.js');
    load('js/provider-registry.js');
    load('js/key-config-sync.js');
    load('js/export.js');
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
    const restoreIds = stubDocumentIds();
    try {
      load('js/sync.js');
    } finally {
      restoreIds();
    }
  });

  beforeEach(() => {
    Object.entries(KEYS).forEach(([k, v]) => localStorage.setItem(k, v));
  });

  it('cipher.js: obfuscate rồi deobfuscate trả lại đúng key gốc', () => {
    const enc = window.obfuscateKey('AIzaSy-abc-123');
    expect(enc.startsWith('JVENC_')).toBe(true);
    expect(window.deobfuscateKey(enc)).toBe('AIzaSy-abc-123');
  });

  it('cipher.js: key có tiếng Việt/emoji vẫn khôi phục đúng (UTF-8)', () => {
    const raw = 'khoá-bí-mật-🔑-của-tôi';
    expect(window.deobfuscateKey(window.obfuscateKey(raw))).toBe(raw);
  });

  it('cipher.js: đọc được format cũ ENC_ và giữ nguyên chuỗi chưa mã hoá', () => {
    const legacy = 'ENC_' + btoa([...'my-legacy-key'].reverse().join(''));
    expect(window.deobfuscateKey(legacy)).toBe('my-legacy-key');
    expect(window.deobfuscateKey('sk-plain-key')).toBe('sk-plain-key');
    expect(window.deobfuscateKey('')).toBe('');
  });

  it('key-config-sync.js: getGoogleKeysList(true) không trả plaintext, set thì khôi phục', () => {
    const obfuscated = window.getGoogleKeysList(true);
    expect(obfuscated).toHaveLength(10);
    expect(obfuscated[0].startsWith('JVENC_')).toBe(true);

    window.setGoogleKeysList(obfuscated);
    expect(localStorage.getItem('jarvis_api_1')).toBe(KEYS['jarvis_api_1']);
    // Bản mirror cũ (huanmu_api_*) cũng phải được ghi lại
    expect(localStorage.getItem('huanmu_api_1')).toBe(KEYS['jarvis_api_1']);
  });

  it('key-config-sync.js: getExternalConfigsObj(true) chỉ trả bản JVENC_ giải mã lại được', () => {
    // getExternalConfigsObj(true) mã hoá TOÀN BỘ cfgMap (kể cả global context), nên điều
    // kiện bắt buộc là mọi giá trị vẫn giải mã về đúng bản gốc — nếu không, đẩy lên Gist sẽ mất dữ liệu.
    localStorage.setItem('jarvis_global_context', 'ngữ cảnh dùng chung');
    localStorage.setItem('auto_search_default_engine', 'tavily');
    const cfg = window.getExternalConfigsObj(true);
    expect(cfg['tavily_api_key'].startsWith('JVENC_')).toBe(true);
    expect(window.deobfuscateKey(cfg['tavily_api_key'])).toBe(KEYS['tavily_api_key']);
    expect(window.deobfuscateKey(cfg['jarvis_global_context'])).toBe('ngữ cảnh dùng chung');
    expect(window.deobfuscateKey(cfg['auto_search_default_engine'])).toBe('tavily');
  });

  it('export.js: backup JSON mã hoá mọi key, kể cả provider động', async () => {
    localStorage.setItem(
      'jarvis_dynamic_providers',
      JSON.stringify({
        kilo: { keyPrefix: 'jarvis_kilo_api', keyNamePrefix: 'jarvis_kilo_name', keyCount: 2 },
      })
    );
    window.getAllFromDB = async () => [];

    let captured = null;
    const createSpy = vi
      .spyOn(URL, 'createObjectURL')
      .mockImplementation(blob => ((captured = blob), 'blob:mock-backup'));
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    try {
      await window.exportAllSessions();
    } finally {
      createSpy.mockRestore();
      clickSpy.mockRestore();
    }

    const text = await blobText(captured);
    const backup = JSON.parse(text);
    const cfgs = backup.configs;

    // Mọi field giống key/bí mật phải là rỗng hoặc JVENC_
    const leaked = Object.entries(cfgs)
      .filter(([k]) => SECRET_CONFIG_RE.test(k))
      .filter(([, v]) => typeof v === 'string' && v !== '' && !v.startsWith('JVENC_'))
      .map(([k]) => k);
    expect(leaked).toEqual([]);

    expect(cfgs['jarvis_openrouter_keys_1'].startsWith('JVENC_')).toBe(true);
    expect(cfgs['jarvis_nvidia_keys_1'].startsWith('JVENC_')).toBe(true);
    expect(cfgs['jarvis_cohere_keys_1'].startsWith('JVENC_')).toBe(true);
    expect(cfgs['jarvis_explabs_api_1'].startsWith('JVENC_')).toBe(true);
    expect(cfgs['jarvis_kilo_api_1'].startsWith('JVENC_')).toBe(true);

    // Tên gợi nhớ của key không phải bí mật nên được giữ plaintext
    localStorage.setItem('jarvis_openrouter_keys_name_1', 'Key chính');
    const again = await (async () => {
      let b = null;
      const s1 = vi.spyOn(URL, 'createObjectURL').mockImplementation(x => ((b = x), 'blob:m'));
      const s2 = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
      await window.exportAllSessions();
      s1.mockRestore();
      s2.mockRestore();
      return JSON.parse(await blobText(b));
    })();
    expect(again.configs['jarvis_openrouter_keys_name_1']).toBe('Key chính');
  });

  it('khôi phục từ backup JSON: mọi key trở lại plaintext đúng như ban đầu', async () => {
    localStorage.setItem(
      'jarvis_dynamic_providers',
      JSON.stringify({
        kilo: { keyPrefix: 'jarvis_kilo_api', keyNamePrefix: 'jarvis_kilo_name', keyCount: 2 },
      })
    );
    window.getAllFromDB = async () => [];

    let captured = null;
    const createSpy = vi
      .spyOn(URL, 'createObjectURL')
      .mockImplementation(blob => ((captured = blob), 'blob:mock-backup'));
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    try {
      await window.exportAllSessions();
    } finally {
      createSpy.mockRestore();
      clickSpy.mockRestore();
    }
    const cfgs = JSON.parse(await blobText(captured)).configs;

    // Mô phỏng máy mới: xoá sạch rồi khôi phục đúng như luồng "Ghi đè Máy"/import backup
    localStorage.clear();
    window.setGoogleKeysList(
      Array.from({ length: 10 }, (_, i) => cfgs[`jarvis_api_${i + 1}`] || '')
    );
    window.setExternalConfigsObj(cfgs);

    expect(localStorage.getItem('jarvis_api_1')).toBe(KEYS['jarvis_api_1']);
    expect(localStorage.getItem('jarvis_openrouter_keys_1')).toBe(KEYS['jarvis_openrouter_keys_1']);
    expect(localStorage.getItem('jarvis_nvidia_keys_1')).toBe(KEYS['jarvis_nvidia_keys_1']);
    expect(localStorage.getItem('tavily_api_key')).toBe(KEYS['tavily_api_key']);
    expect(localStorage.getItem('jarvis_kilo_api_1')).toBe(KEYS['jarvis_kilo_api_1']);
  });

  describe('sync.js - bể key provider', () => {
    it('getSlotKeysList(null) trả plaintext, (true) trả JVENC_', () => {
      const sync = window.JarvisSync;
      expect(sync.getSlotKeysList('openrouter', false)[0]).toBe(KEYS['jarvis_openrouter_keys_1']);
      expect(sync.getSlotKeysList('openrouter', true)[0].startsWith('JVENC_')).toBe(true);
      expect(sync.getSlotKeysList('openrouter', false)).toHaveLength(5);
    });

    it('setSlotKeysList giải mã key JVENC_ từ Cloud rồi lưu plaintext', () => {
      const enc = window.obfuscateKey('sk-or-restored');
      window.JarvisSync.setSlotKeysList('openrouter', 'openrouter-key', [enc]);
      expect(localStorage.getItem('jarvis_openrouter_keys_1')).toBe('sk-or-restored');
    });

    it('mergeRemoteSlotKeys chỉ điền ô trống và giải mã key từ Cloud', () => {
      const sync = window.JarvisSync;
      localStorage.removeItem('jarvis_openrouter_keys_1');
      const applied = [];
      const changed = sync.mergeRemoteSlotKeys(
        'openrouter',
        [window.obfuscateKey('sk-or-from-cloud'), ''],
        merged => applied.push(merged)
      );
      expect(changed).toBe(true);
      expect(applied[0][0]).toBe('sk-or-from-cloud');

      // Ô đã có key thì giữ key của máy này
      localStorage.setItem('jarvis_openrouter_keys_1', 'sk-or-existing');
      const applied2 = [];
      const changed2 = sync.mergeRemoteSlotKeys(
        'openrouter',
        [window.obfuscateKey('sk-or-other')],
        merged => applied2.push(merged)
      );
      expect(changed2).toBe(false);
      expect(applied2).toEqual([]);
      expect(localStorage.getItem('jarvis_openrouter_keys_1')).toBe('sk-or-existing');
    });

    it('slotSettingsChanged không báo "lệch" khi Cloud chỉ là bản JVENC_ của key máy này', () => {
      const sync = window.JarvisSync;
      const sameRemote = [window.obfuscateKey(KEYS['jarvis_openrouter_keys_1'])];
      expect(sync.slotSettingsChanged('openrouter', sameRemote, [])).toBe(false);

      const otherRemote = [window.obfuscateKey('sk-or-different')];
      expect(sync.slotSettingsChanged('openrouter', otherRemote, [])).toBe(true);
    });

    it('decVal chuẩn hoá giá trị Cloud (giải mã JVENC_, trim)', () => {
      const sync = window.JarvisSync;
      expect(sync.decVal(window.obfuscateKey('  sk-or-x  '))).toBe('sk-or-x');
      expect(sync.decVal(undefined)).toBe('');
      expect(sync.decVal('plain')).toBe('plain');
    });
  });
});
