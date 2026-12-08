import { describe, it, expect, beforeEach } from 'vitest';
import {
  parseAgentCommand,
  isEnabled,
  setEnabled,
  resolveAgentTarget,
  makeLLM,
  runTurn,
  formatStepsHtml,
  AGENT_ENABLED_KEY,
} from '../js/agent/agent-chat.js';
import { createDefaultRegistry } from '../js/agent/tool-registry.js';

// Registry "thật" (default tools) — agent-chat dùng registry do island cung cấp;
// trong test ta giả lập đúng bridge window.JarvisAgent.
const reg = createDefaultRegistry();
window.JarvisAgent = {
  listTools: () => reg.list(),
  runTool: (name, args) => reg.execute(name, args),
};

describe('agent-chat.js (Phase 3 — nối agent vào chat)', () => {
  beforeEach(() => {
    localStorage.clear();
    delete window.__jarvisAgentLLM;
    delete window.resolveCompatProvider;
    delete window.getSessionApiKey;
  });

  it('parseAgentCommand nhận /agent và bóc mục tiêu', () => {
    expect(parseAgentCommand('xin chào')).toEqual({ isAgentCmd: false, goal: '' });
    expect(parseAgentCommand('/agent')).toEqual({ isAgentCmd: true, goal: '' });
    expect(parseAgentCommand('/AGENT  tính 2+2 ')).toEqual({ isAgentCmd: true, goal: 'tính 2+2' });
    expect(parseAgentCommand('/agents nope')).toEqual({ isAgentCmd: false, goal: '' });
  });

  it('Agent mode bật/tắt qua localStorage', () => {
    expect(isEnabled()).toBe(false);
    setEnabled(true);
    expect(isEnabled()).toBe(true);
    expect(localStorage.getItem(AGENT_ENABLED_KEY)).toBe('1');
    setEnabled(false);
    expect(isEnabled()).toBe(false);
    expect(localStorage.getItem(AGENT_ENABLED_KEY)).toBeNull();
  });

  it('resolveAgentTarget chọn gateway khi provider có key', () => {
    localStorage.setItem('jarvis_fake_api_1', 'sk-fake-key');
    window.resolveCompatProvider = model => ({
      model,
      provider: {
        id: 'fake',
        label: 'Fake Gateway',
        keyStorage: 'jarvis_fake_api_1',
        keyStorageMultiple: () => ['jarvis_fake_api_1'],
        getBaseUrl: () => 'https://fake.example/v1',
      },
    });
    const t = resolveAgentTarget({ model: 'fake-model', session: {} });
    expect(t.kind).toBe('compat');
    expect(t.key).toBe('sk-fake-key');
    expect(t.label).toContain('Fake Gateway');
  });

  it('resolveAgentTarget fallback Google aux khi provider thiếu key', () => {
    window.resolveCompatProvider = model => ({
      model,
      provider: { id: 'fake', keyStorageMultiple: () => ['jarvis_fake_api_1'] },
    });
    window.getSessionApiKey = () => 'AIza-google';
    window.AUX_FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
    const t = resolveAgentTarget({ model: 'fake-model', session: {} });
    expect(t.kind).toBe('google');
    expect(t.key).toBe('AIza-google');
    expect(t.fallbackFrom).toBe('fake-model');
  });

  it('runTurn chạy tool rồi final qua LLM tiêm (hook test)', async () => {
    const replies = [
      '{"action":"tool","name":"calculate","arguments":{"expression":"2+2"}}',
      '{"action":"final","answer":"Kết quả là 4."}',
    ];
    let i = 0;
    window.__jarvisAgentLLM = async () => replies[Math.min(i++, replies.length - 1)];

    const seen = [];
    const res = await runTurn({
      goal: 'tính 2+2',
      onStep: s => seen.push(s),
    });
    expect(res.done).toBe(true);
    expect(res.answer).toBe('Kết quả là 4.');
    expect(res.steps).toHaveLength(2);
    expect(res.steps[0]).toMatchObject({ tool: 'calculate', ok: true });
    expect(res.steps[0].result.value).toBe(4);
    expect(seen).toHaveLength(2);
    expect(res.model).toBe('test-hook');
  });

  it('makeLLM (gateway) luôn đặt system message getDynamicSI đầu payload', async () => {
    localStorage.setItem('jarvis_fake_api_1', 'sk-fake-key');
    window.resolveCompatProvider = model => ({
      model,
      provider: {
        id: 'fake',
        label: 'Fake Gateway',
        keyStorage: 'jarvis_fake_api_1',
        keyStorageMultiple: () => ['jarvis_fake_api_1'],
        getBaseUrl: () => 'https://fake.example/v1',
      },
    });
    window.getDynamicSI = () => '[CHỈ THỊ HỆ THỐNG]: SI-KIỂM-THỬ';
    const origFetch = globalThis.fetch;
    let captured = null;
    globalThis.fetch = async (url, init) => {
      captured = { url: String(url), body: JSON.parse(init.body) };
      return { ok: true, json: async () => ({ choices: [{ message: { content: 'xong' } }] }) };
    };
    try {
      const llm = await makeLLM({ model: 'fake-model', session: {} });
      expect(await llm.fn('chào')).toBe('xong');
    } finally {
      globalThis.fetch = origFetch;
      delete window.getDynamicSI;
    }
    expect(captured.url).toBe('https://fake.example/v1/chat/completions');
    expect(captured.body.messages[0]).toEqual({
      role: 'system',
      content: '[CHỈ THỊ HỆ THỐNG]: SI-KIỂM-THỬ',
    });
    expect(captured.body.messages[1]).toEqual({ role: 'user', content: 'chào' });
  });

  it('makeLLM (gateway) vẫn có system message mặc định khi chưa có getDynamicSI', async () => {
    localStorage.setItem('jarvis_fake_api_1', 'sk-fake-key');
    window.resolveCompatProvider = model => ({
      model,
      provider: {
        id: 'fake',
        label: 'Fake Gateway',
        keyStorage: 'jarvis_fake_api_1',
        keyStorageMultiple: () => ['jarvis_fake_api_1'],
        getBaseUrl: () => 'https://fake.example/v1',
      },
    });
    const origFetch = globalThis.fetch;
    let captured = null;
    globalThis.fetch = async (url, init) => {
      captured = { body: JSON.parse(init.body) };
      return { ok: true, json: async () => ({ choices: [{ message: { content: 'ok' } }] }) };
    };
    try {
      const llm = await makeLLM({ model: 'fake-model', session: {} });
      await llm.fn('chào');
    } finally {
      globalThis.fetch = origFetch;
    }
    expect(captured.body.messages[0]).toEqual({
      role: 'system',
      content: 'Bạn là Jarvis AI - trợ lý thông minh và chuẩn xác.',
    });
  });

  it('runTurn trả lỗi thiếu goal', async () => {
    const res = await runTurn({});
    expect(res.done).toBe(false);
    expect(res.answer).toMatch(/Thiếu mục tiêu/);
  });

  it('formatStepsHtml escape HTML và hiện n bước', () => {
    const html = formatStepsHtml(
      [{ step: 1, tool: 'calculate', args: { expression: '<b>' }, ok: true, result: '<script>' }],
      { model: 'Google · gemini-3.5-flash-lite', done: true }
    );
    expect(html).toContain('Agent · 1 bước');
    expect(html).toContain('tool:calculate');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});
