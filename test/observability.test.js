import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadBrowserScript(relPath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
  (0, eval)(code);
}

function loadObservability() {
  delete window.JarvisObservability;
  loadBrowserScript('js/observability.js');
  return window.JarvisObservability;
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('JarvisObservability (Wave 3A)', () => {
  it('recordTtft tổng hợp count/avg/min/max/last theo provider + model và lưu bền', () => {
    const O = loadObservability();
    O.recordTtft('google', 'gemini-4-flash', 1200);
    O.recordTtft('google', 'gemini-4-flash', 800);
    O.recordTtft('nvidia', 'nvidia/nemotron', 500);

    const s = O.getSummary();
    expect(s.ttft).toHaveLength(2);
    const google = s.ttft.find(r => r.provider === 'google' && r.model === 'gemini-4-flash');
    expect(google).toMatchObject({ count: 2, avg: 1000, min: 800, max: 1200, last: 800 });
    const nvidia = s.ttft.find(r => r.provider === 'nvidia');
    expect(nvidia).toMatchObject({ count: 1, avg: 500, min: 500, max: 500, last: 500 });

    O.flush();
    const raw = localStorage.getItem(O.STORAGE_KEY);
    expect(raw).toBeTruthy();
    const stored = JSON.parse(raw);
    expect(Object.keys(stored.ttft)).toHaveLength(2);

    // Reload mô phỏng: nạp lại script từ localStorage vẫn còn metrics
    const O2 = loadObservability();
    expect(O2.getSummary().ttft).toHaveLength(2);
    expect(O2.getSummary().ttft.find(r => r.provider === 'google').count).toBe(2);
  });

  it('recordError chỉ ghi 429/503 (bỏ 401/500), recordFailover ghi failover; cap 200 event', () => {
    const O = loadObservability();
    expect(O.recordError(429, 'google', 'gemini-4')).toBe(true);
    expect(O.recordError(503, 'nvidia', 'nvidia/x')).toBe(true);
    expect(O.recordError(500, 'google', 'gemini-4')).toBe(false);
    expect(O.recordError(401, 'google', 'gemini-4')).toBe(false);
    expect(O.recordFailover('nvidia', 'nvidia/x', 'google', 'gemini-3.5-flash-lite', 503)).toBe(
      true
    );

    let s = O.getSummary();
    expect(s.total).toMatchObject({ 429: 1, 503: 1, failover: 1 });
    expect(s.recent).toMatchObject({ 429: 1, 503: 1, failover: 1 });

    for (let i = 0; i < 210; i++) O.recordError(429, 'p', 'm' + i);
    s = O.getSummary();
    expect(O.getData().events).toHaveLength(200);
    expect(s.total['429']).toBe(200);
    expect(O.getData().events[199].model).toBe('m209');
  });

  it('privacy-safe: không lưu nội dung/khóa, che secret trong provider/model và clamp thời gian', () => {
    const O = loadObservability();
    const key = 'AIzaSyAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
    const sk = 'sk-1234567890abcdefghijklmnop';
    O.recordTtft(key, sk, 999999999);
    O.recordTtft('google', 'gemini-4', -5); // bỏ giá trị âm
    O.flush();
    const raw = localStorage.getItem(O.STORAGE_KEY);
    expect(raw).not.toContain(key);
    expect(raw).not.toContain(sk);
    expect(raw).not.toContain('nội dung tin nhắn');
    const data = O.getData();
    expect(Object.keys(data.ttft)).toHaveLength(1);
    const only = Object.values(data.ttft)[0];
    expect(only.provider).toBe('[redacted]');
    expect(only.model).toBe('[redacted]');
    expect(only.last).toBe(10 * 60 * 1000);
  });

  it('cold start lưu có cap 20, clear xóa sạch dữ liệu và localStorage', () => {
    const O = loadObservability();
    for (let i = 0; i < 25; i++) {
      O.recordColdStart({ at: 1000 + i, ms: 100 + i, appReadyMs: 80 + i, firstRenderMs: 90 + i });
    }
    const s = O.getSummary(50000);
    expect(s.coldStartsCount).toBe(20);
    expect(s.coldStart.ms).toBe(124);
    expect(s.coldStartAvgMs).toBeGreaterThan(100);
    O.flush();
    expect(localStorage.getItem(O.STORAGE_KEY)).toBeTruthy();

    expect(O.clear()).toBe(true);
    expect(localStorage.getItem(O.STORAGE_KEY)).toBeNull();
    const after = O.getSummary();
    expect(after.ttft).toHaveLength(0);
    expect(after.total).toEqual({ 429: 0, 503: 0, failover: 0 });
    expect(after.coldStartsCount).toBe(0);
  });

  it('dữ liệu localStorage hỏng/sai shape không làm vỡ khởi động', () => {
    localStorage.setItem('jarvis_observability_v1', '{not-json');
    const O = loadObservability();
    expect(O.getSummary().ttft).toHaveLength(0);
    expect(
      O._sanitizeLoaded({ coldStarts: [{ ms: 'x' }], ttft: { bad: {} }, events: [{}] })
    ).toEqual({
      version: 1,
      coldStarts: [],
      ttft: {},
      events: [],
    });
  });
});
