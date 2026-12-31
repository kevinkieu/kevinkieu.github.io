import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadApiKeysModule() {
  const poolUi = fs.readFileSync(path.resolve(process.cwd(), 'js/api-key-pool-ui.js'), 'utf8');
  eval(poolUi);
  const checks = fs.readFileSync(path.resolve(process.cwd(), 'js/api-key-checks.js'), 'utf8');
  eval(checks);
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/api-keys.js'), 'utf8');
  eval(code);
}

describe('api-keys.js - validateGoogleKeyFormat', () => {
  beforeAll(() => {
    loadApiKeysModule();
  });
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
  });

  it('chấp nhận key chuẩn AIza…', () => {
    const res = window.validateGoogleKeyFormat('AIzaSyD-1234567890abcdefghijklmnopqrstu');
    expect(res.valid).toBe(true);
    expect(res.empty).toBe(false);
  });

  it('chấp nhận key định dạng mới AQ.…', () => {
    expect(window.validateGoogleKeyFormat('AQ.Ab8RN6J-abcdefghijk').valid).toBe(true);
  });

  it('đánh dấu rỗng nhưng không phải lỗi định dạng', () => {
    const res = window.validateGoogleKeyFormat('   ');
    expect(res.empty).toBe(true);
    expect(res.valid).toBe(false);
    expect(res.message).toBe('');
  });

  it('cảnh báo khi dán key của nhà cung cấp khác', () => {
    const res = window.validateGoogleKeyFormat('sk-or-v1-abc');
    expect(res.valid).toBe(false);
    expect(res.message).toMatch(/nhà cung cấp khác/);
  });

  it('cảnh báo key quá ngắn / sai tiền tố', () => {
    const res = window.validateGoogleKeyFormat('AIza123');
    expect(res.valid).toBe(false);
    expect(res.message).toMatch(/AIza/);
  });

  it('lưu riêng key từng provider không cần nút Lưu Google', async () => {
    document.body.innerHTML = `
      <input id="sensenova-key-1" value="sn-test-1" />
      <input id="sensenova-key-name-1" value="SN chính" />
      <input id="sensenova-key-2" value="" />
      <input id="sensenova-key-3" value="" />
    `;
    await window.saveProviderKeys('sensenova');
    expect(localStorage.getItem('jarvis_sensenova_keys_1')).toBe('sn-test-1');
    expect(localStorage.getItem('jarvis_sensenova_keys_name_1')).toBe('SN chính');
    expect(window.sensenovaKeys).toEqual(['sn-test-1']);

    document.body.innerHTML = `<input id="openrouter-key-1" value="sk-or-test" />`;
    await window.saveProviderKeys('openrouter');
    expect(localStorage.getItem('jarvis_openrouter_keys_1')).toBe('sk-or-test');
    expect(window.openRouterKeys).toEqual(['sk-or-test']);
  });
});
