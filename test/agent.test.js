import { describe, it, expect, vi } from 'vitest';
import { ToolRegistry, createDefaultRegistry, safeCalc } from '../js/agent/tool-registry.js';
import { buildSystemPrompt, extractJsonAction, runAgent } from '../js/agent/agent-loop.js';
import { loadMcpServers, saveMcpServers, createMcpHandlers } from '../js/agent/mcp-tools.js';

describe('tool-registry.js (Phase 3)', () => {
  it('register/list/execute cơ bản', async () => {
    const reg = new ToolRegistry();
    reg.register({
      name: 'echo',
      description: 'echo',
      parameters: { type: 'object', properties: { msg: { type: 'string' } }, required: ['msg'] },
      handler: ({ msg }) => `echo:${msg}`,
    });
    expect(reg.has('echo')).toBe(true);
    expect(reg.list()[0].name).toBe('echo');
    const r = await reg.execute('echo', { msg: 'hi' });
    expect(r).toEqual({ ok: true, result: 'echo:hi' });
  });

  it('tool không tồn tại -> ok:false (không throw)', async () => {
    const reg = new ToolRegistry();
    const r = await reg.execute('nope', {});
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/không tồn tại/i);
  });

  it('thiếu tham số bắt buộc -> ok:false', async () => {
    const reg = new ToolRegistry();
    reg.register({
      name: 'need',
      parameters: { type: 'object', properties: { x: {} }, required: ['x'] },
      handler: ({ x }) => x,
    });
    const r = await reg.execute('need', {});
    expect(r.ok).toBe(false);
    expect(r.error).toMatch(/thiếu tham số/i);
  });

  it('handler throw -> ok:false có message', async () => {
    const reg = new ToolRegistry();
    reg.register({
      name: 'boom',
      handler: () => {
        throw new Error('nổ');
      },
    });
    const r = await reg.execute('boom');
    expect(r).toEqual({ ok: false, error: 'nổ' });
  });

  it('default registry: get_current_time + calculate', async () => {
    const reg = createDefaultRegistry();
    const t = await reg.execute('get_current_time');
    expect(t.ok).toBe(true);
    expect(t.result.iso).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    const c = await reg.execute('calculate', { expression: '(12*8+5)/2' });
    expect(c.ok).toBe(true);
    expect(c.result.value).toBeCloseTo(50.5);
  });

  it('calculate chặn biểu thức độc hại (không eval)', async () => {
    const reg = createDefaultRegistry();
    const r = await reg.execute('calculate', { expression: 'process.exit(1)' });
    expect(r.ok).toBe(false);
    expect(safeCalc('1+1')).toBe(2);
    expect(safeCalc('-3^2')).toBeCloseTo(-9);
    expect(() => safeCalc('2+')).toThrow();
    expect(() => safeCalc('1/0 +')).toThrow();
  });

  it('search_knowledge chưa sẵn sàng RAG -> ok:true với error field', async () => {
    const reg = createDefaultRegistry();
    const r = await reg.execute('search_knowledge', { query: 'x' });
    expect(r.ok).toBe(true);
    expect(r.result.error).toMatch(/chưa sẵn sàng/);
  });

  it('search_knowledge khi có ragSearch trả về text/title/similarity', async () => {
    const ragSearch = vi.fn(async () => [
      {
        item: { text: 'Max uống thuốc 8h', title: 'Thuốc Max' },
        similarity: 0.8,
      },
    ]);
    const reg = createDefaultRegistry({ ragSearch });
    const r = await reg.execute('search_knowledge', { query: 'thuốc max', topK: 2 });
    expect(r.ok).toBe(true);
    expect(r.result[0]).toMatchObject({ text: 'Max uống thuốc 8h', title: 'Thuốc Max' });
    expect(ragSearch).toHaveBeenCalledWith('thuốc max', { topK: 2 });
  });

  it('handler trả promise reject -> ok:false', async () => {
    const reg = new ToolRegistry();
    reg.register({ name: 'rej', handler: async () => Promise.reject(new Error('fail')) });
    const r = await reg.execute('rej');
    expect(r).toEqual({ ok: false, error: 'fail' });
  });
});

describe('agent-loop.js (Phase 3)', () => {
  const reg = () => createDefaultRegistry();

  it('buildSystemPrompt liệt kê tool', () => {
    const p = buildSystemPrompt([{ name: 'calculate', description: 'tính', parameters: {} }]);
    expect(p).toContain('calculate');
    expect(p).toContain('action":"final"');
  });

  it('extractJsonAction bóc được JSON thuần, trong ```json, trong chữ thừa', () => {
    expect(extractJsonAction('{"action":"final","answer":"ok"}')).toEqual({
      action: 'final',
      name: undefined,
      arguments: {},
      answer: 'ok',
    });
    expect(
      extractJsonAction('```json\n{"name":"calculate","arguments":{"expression":"1+1"}}\n```')
    ).toMatchObject({ name: 'calculate', arguments: { expression: '1+1' } });
    expect(extractJsonAction('Đây: {"name":"calculate","arguments":{}} thêm chữ')).toMatchObject({
      name: 'calculate',
    });
    expect(extractJsonAction('không json')).toBeNull();
    expect(extractJsonAction('')).toBeNull();
  });

  it('loop: tool -> final', async () => {
    const replies = [
      '{"action":"tool","name":"calculate","arguments":{"expression":"2+3"}}',
      '{"action":"final","answer":"Kết quả là 5"}',
    ];
    let i = 0;
    const llm = vi.fn(async () => replies[i++]);
    const trace = [];
    const res = await runAgent({
      goal: '2+3 bằng mấy?',
      llm,
      registry: reg(),
      onStep: e => trace.push(e),
    });
    expect(res.done).toBe(true);
    expect(res.answer).toBe('Kết quả là 5');
    expect(res.steps).toHaveLength(2);
    expect(res.steps[0]).toMatchObject({ tool: 'calculate', ok: true });
    expect(trace).toHaveLength(2);
  });

  it('loop: nhắc nhở khi LLM không trả JSON, lần 2 dừng', async () => {
    const llm = vi.fn(async () => 'xin chào!');
    const res = await runAgent({ goal: 'test', llm, registry: reg(), maxSteps: 3 });
    expect(res.done).toBe(false);
    expect(res.answer).toMatch(/JSON hợp lệ/);
    expect(llm).toHaveBeenCalledTimes(2);
  });

  it('loop: hết maxSteps -> done:false kèm steps', async () => {
    const llm = vi.fn(
      async () => '{"action":"tool","name":"calculate","arguments":{"expression":"1+1"}}'
    );
    const res = await runAgent({ goal: 'test', llm, registry: reg(), maxSteps: 3 });
    expect(res.done).toBe(false);
    expect(res.answer).toMatch(/Vượt quá 3 bước/);
    expect(res.steps).toHaveLength(3);
  });

  it('loop: 3 tool lỗi liên tiếp -> dừng sớm', async () => {
    const llm = vi.fn(async () => '{"action":"tool","name":"khong_co","arguments":{}}');
    const res = await runAgent({ goal: 'test', llm, registry: reg(), maxSteps: 10 });
    expect(res.done).toBe(false);
    expect(res.answer).toMatch(/3 công cụ lỗi/);
    expect(res.steps).toHaveLength(3);
  });

  it('thiếu llm/registry/goal -> trả kết quả dừng, không throw', async () => {
    const r1 = await runAgent({ goal: 'x', registry: reg() });
    expect(r1.done).toBe(false);
    expect(r1.answer).toMatch(/llm/);
    const r2 = await runAgent({ goal: 'x', llm: async () => '' });
    expect(r2.answer).toMatch(/registry/);
    const r3 = await runAgent({ llm: async () => '', registry: reg() });
    expect(r3.answer).toMatch(/Thiếu goal/);
  });
});

describe('mcp-tools.js (Phase 3)', () => {
  it('save/load round-trip', () => {
    saveMcpServers([{ name: 'fs', url: 'https://x/mcp' }]);
    expect(loadMcpServers()).toEqual([{ name: 'fs', url: 'https://x/mcp' }]);
  });

  it('json hỏng -> mảng rỗng', () => {
    localStorage.setItem('jarvis_mcp_servers', '{oops');
    expect(loadMcpServers()).toEqual([]);
  });

  it('không có server -> handlers null', () => {
    saveMcpServers([]);
    expect(createMcpHandlers()).toBeNull();
  });

  it('có server -> list/call qua client injected', async () => {
    saveMcpServers([{ name: 'fs', url: 'https://x/mcp' }]);
    const list = vi.fn(async () => [{ name: 'read_file' }]);
    const call = vi.fn(async () => ({ content: 'ok' }));
    const handlers = createMcpHandlers({
      getClient: () => ({ listTools: list, callTool: call }),
    });
    expect(await handlers.list()).toEqual([{ server: 'fs', name: 'read_file' }]);
    expect(await handlers.call('read_file', { path: 'a.txt' })).toEqual({ content: 'ok' });
    expect(call).toHaveBeenCalledWith('read_file', { path: 'a.txt' });
  });
});
