import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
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

  afterEach(() => {
    vi.useRealTimers();
    delete window.JarvisSync;
  });

  it('tự lưu key provider 500ms sau khi ngừng gõ, hiện Đã lưu và gọi Gist sync', async () => {
    vi.useFakeTimers();
    const sync = vi.fn();
    window.JarvisSync = { scheduleAutoSync: sync };
    document.body.innerHTML = `
      <input id="sensenova-key-1" value="" />
      <input id="sensenova-key-name-1" value="" />
      <input id="sensenova-key-2" value="" />
      <input id="sensenova-key-3" value="" />
      <span data-autosave-status="sensenova" class="key-autosave-status" role="status"></span>
    `;
    const input = document.getElementById('sensenova-key-1');
    input.value = 'sn-auto-1';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await vi.advanceTimersByTimeAsync(400);
    expect(localStorage.getItem('jarvis_sensenova_keys_1')).toBeNull();
    await vi.advanceTimersByTimeAsync(150);
    expect(localStorage.getItem('jarvis_sensenova_keys_1')).toBe('sn-auto-1');
    expect(sync).toHaveBeenCalledWith(3000);
    const status = document.querySelector('[data-autosave-status="sensenova"]');
    expect(status.textContent).toBe('Đã lưu');
    expect(status.classList.contains('show')).toBe(true);
    await vi.advanceTimersByTimeAsync(2000);
    expect(status.textContent).toBe('');
    expect(status.classList.contains('show')).toBe(false);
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
