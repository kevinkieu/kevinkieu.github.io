import { describe, it, expect, vi, beforeEach } from 'vitest';
import { McpClient } from '../js/mcp-client.js';

describe('mcp-client.js', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes and lists tools', async () => {
    const headersMock = { get: vi.fn().mockReturnValue(null) };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: headersMock,
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({ ok: true, headers: headersMock, json: async () => ({}) }) // notification
      .mockResolvedValueOnce({
        ok: true,
        headers: headersMock,
        json: async () => ({ jsonrpc: '2.0', id: 2, result: { tools: [{ name: 'echo' }] } }),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    const init = await client.initialize();
    expect(init.protocolVersion).toBe('2024-11-05');
    const tools = await client.listTools();
    expect(tools).toEqual([{ name: 'echo' }]);
  });

  it('calls a tool', async () => {
    const headersMock = { get: vi.fn().mockReturnValue(null) };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: headersMock,
        json: async () => ({ jsonrpc: '2.0', id: 1, result: {} }),
      })
      .mockResolvedValueOnce({ ok: true, headers: headersMock, json: async () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        headers: headersMock,
        json: async () => ({ jsonrpc: '2.0', id: 3, result: { content: [{ text: 'pong' }] } }),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const r = await client.callTool('echo', { msg: 'ping' });
    expect(r.content[0].text).toBe('pong');
  });

  it('throws on rpc error', async () => {
    const headersMock = { get: vi.fn().mockReturnValue(null) };
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      headers: headersMock,
      json: async () => ({
        jsonrpc: '2.0',
        id: 1,
        error: { code: -32601, message: 'method not found' },
      }),
    });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await expect(client._rpc('foo')).rejects.toThrow('MCP -32601');
  });

  it('captures Mcp-Session-Id from initialize response', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue('sess-abc123') },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    expect(client.sessionId).toBe('sess-abc123');
  });

  it('echoes Mcp-Session-Id on subsequent calls', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue('sess-xyz') },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({ jsonrpc: '2.0', id: 2, result: { tools: [] } }),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    await client.listTools();

    // Check second call headers
    const secondCall = fetchMock.mock.calls[2];
    expect(secondCall[1].headers['Mcp-Session-Id']).toBe('sess-xyz');
  });

  it('parses SSE response with data: lines', async () => {
    const sseText = 'data: {"jsonrpc":"2.0","id":1,"result":{"tools":[{"name":"sse-tool"}]}}\n';
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(sseText));
        controller.close();
      },
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue('text/event-stream') },
        body: stream,
        json: async () => {
          throw new Error('Should not call json on SSE');
        },
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const tools = await client.listTools();
    expect(tools).toEqual([{ name: 'sse-tool' }]);
  });

  it('falls back to plain JSON when server returns 406', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 406,
        headers: { get: vi.fn().mockReturnValue(null) },
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({ jsonrpc: '2.0', id: 2, result: { tools: [{ name: 'fallback' }] } }),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const tools = await client.listTools();
    expect(tools).toEqual([{ name: 'fallback' }]);
    // Should have 4 calls: init, notification, 406, retry
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });

  it('handles SSE with event: prefix', async () => {
    const sseText =
      'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"content":[{"text":"event-msg"}]}}\n';
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(sseText));
        controller.close();
      },
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue('text/event-stream') },
        body: stream,
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const r = await client.callTool('test');
    expect(r.content[0].text).toBe('event-msg');
  });

  it('handles SSE with multiple data lines', async () => {
    const sseText =
      'data: {"jsonrpc":"2.0","id":1,"result":{}}\n' +
      'data: {"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"multi"}]}}\n';
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(sseText));
        controller.close();
      },
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue(null) },
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: vi.fn().mockReturnValue('text/event-stream') },
        body: stream,
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const tools = await client.listTools();
    // Multiple chunks returned as array
    expect(Array.isArray(tools)).toBe(true);
  });
});
