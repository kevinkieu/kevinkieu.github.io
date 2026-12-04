import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadLocalLLM() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/local-llm.js'), 'utf8');
  eval(code);
}

describe('local-llm.js - cấu hình LLM offline', () => {
  beforeEach(() => {
    loadLocalLLM();
  });

  it('mặc định tắt và chưa có model sẵn sàng', () => {
    expect(window.LocalLLM.isEnabled()).toBe(false);
    expect(window.LocalLLM.isReady()).toBe(false);
    expect(window.LocalLLM.getCurrentModel()).toBeNull();
  });

  it('bật/tắt được lưu vào localStorage', () => {
    window.LocalLLM.setEnabled(true);
    expect(localStorage.getItem('jarvis_local_llm_enabled')).toBe('true');
    expect(window.LocalLLM.isEnabled()).toBe(true);

    window.LocalLLM.setEnabled(false);
    expect(localStorage.getItem('jarvis_local_llm_enabled')).toBe('false');
    expect(window.LocalLLM.isEnabled()).toBe(false);
  });

  it('model mặc định là Qwen 2.5 3B và lưu được lựa chọn khác', () => {
    expect(window.LocalLLM.getSelectedModel()).toBe('Qwen2.5-3B-Instruct-q4f16_1-MLC');

    window.LocalLLM.setSelectedModel('Qwen2.5-1.5B-Instruct-q4f16_1-MLC');
    expect(window.LocalLLM.getSelectedModel()).toBe('Qwen2.5-1.5B-Instruct-q4f16_1-MLC');
  });

  it('mọi model trong MODEL_LABELS đều là model MLC có nhãn', () => {
    const labels = window.LocalLLM.MODEL_LABELS;
    const ids = Object.keys(labels);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      expect(id).toMatch(/-MLC$/);
      expect(labels[id]).toBeTruthy();
    }
  });

  it('báo không hỗ trợ WebGPU khi navigator không có gpu', async () => {
    await expect(window.LocalLLM.isWebGPUSupported()).resolves.toBe(false);
  });

  it('không tải model khi thiết bị không có WebGPU', async () => {
    await expect(window.LocalLLM.downloadModel('Qwen2.5-3B-Instruct-q4f16_1-MLC')).rejects.toThrow(
      /WebGPU/
    );
  });

  it('chat báo lỗi rõ ràng khi model chưa được tải', async () => {
    await expect(window.LocalLLM.chat([{ role: 'user', content: 'xin chào' }])).rejects.toThrow(
      /chưa được tải/
    );
  });

  it('dispose() và deleteCache() không ném lỗi khi chưa có engine', async () => {
    expect(() => window.LocalLLM.dispose()).not.toThrow();
    await expect(window.LocalLLM.deleteCache()).resolves.toBeUndefined();
    expect(window.LocalLLM.isReady()).toBe(false);
  });
});
