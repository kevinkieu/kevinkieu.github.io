import { describe, it, expect, beforeEach } from 'vitest';
import mod from '../js/agent/agent-trace-store.js';

const {
  STORAGE_KEY,
  MAX_AGENT_TRACES,
  MAX_TRACE_AGE_MS,
  loadAgentTraces,
  saveAgentTraces,
  pushAgentTrace,
  clearAgentTraces,
  sanitizeTrace,
  containsSecret,
  filterSecrets,
} = mod;

describe('agent-trace-store.js', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('save/restore roundtrip', () => {
    pushAgentTrace({
      step: 'tool:calculate',
      tool: 'calculate',
      args: { expression: '2+2' },
      result: '4',
      ok: true,
    });
    const loaded = loadAgentTraces();
    expect(loaded.length).toBe(1);
    expect(loaded[0].step).toBe('tool:calculate');
    expect(loaded[0].tool).toBe('calculate');
    expect(loaded[0].result).toBe('4');
  });

  it('retention cap trims oldest', () => {
    for (let i = 0; i < MAX_AGENT_TRACES + 25; i++) {
      pushAgentTrace({ step: `step ${i}` });
    }
    const loaded = loadAgentTraces();
    expect(loaded.length).toBe(MAX_AGENT_TRACES);
    expect(loaded[0].step).toBe('step 25');
    expect(loaded[loaded.length - 1].step).toBe(`step ${MAX_AGENT_TRACES + 24}`);
  });

  it('corrupt data fallback to empty', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadAgentTraces()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, '{"foo":1}');
    expect(loadAgentTraces()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, 'null');
    expect(loadAgentTraces()).toEqual([]);
  });

  it('old-format entries do not break startup', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['legacy-string', 42, null]));
    expect(loadAgentTraces()).toEqual([]);
  });

  it('redacts secrets in strings and omits sensitive fields', () => {
    const secret = 'sk-' + 'a'.repeat(30);
    pushAgentTrace({
      step: 'tool:http',
      args: {
        url: 'https://x',
        apiKey: secret,
        headers: { Authorization: 'Bearer ' + 'b'.repeat(30) },
      },
      result: 'token ' + secret,
    });
    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toContain(secret);
    const loaded = loadAgentTraces();
    expect(JSON.stringify(loaded)).not.toContain(secret);
    expect(loaded[0].args).not.toHaveProperty('apiKey');
    expect(loaded[0].args).not.toHaveProperty('headers');
    expect(loaded[0].result).toContain('[REDACTED]');
  });

  it('containsSecret/filterSecrets helpers work', () => {
    const s = 'key AIza' + 'A'.repeat(30);
    expect(containsSecret(s)).toBe(true);
    expect(filterSecrets(s)).toContain('[REDACTED]');
  });

  it('clear removes traces', () => {
    pushAgentTrace({ step: 'x' });
    clearAgentTraces();
    expect(loadAgentTraces()).toEqual([]);
  });

  it('age retention drops stale entries', () => {
    const old = Date.now() - MAX_TRACE_AGE_MS - 1000;
    saveAgentTraces([
      { step: 'old', ts: old },
      { step: 'new', ts: Date.now() },
    ]);
    const loaded = loadAgentTraces();
    expect(loaded.map(t => t.step)).toEqual(['new']);
  });
});
