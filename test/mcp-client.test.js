import { describe, it, expect, vi, beforeEach } from 'vitest';
import { McpClient } from '../js/mcp-client.js';

describe('mcp-client.js', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('initializes and lists tools', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          jsonrpc: '2.0',
          id: 1,
          result: { protocolVersion: '2024-11-05', capabilities: {} },
        }),
      })
      .mockResolvedValueOnce({ ok: true, json: async () => ({}) }) // notification
      .mockResolvedValueOnce({
        ok: true,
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
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ jsonrpc: '2.0', id: 1, result: {} }),
      })
      .mockResolvedValueOnce({ ok: true, json: async () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ jsonrpc: '2.0', id: 3, result: { content: [{ text: 'pong' }] } }),
      });
    global.fetch = fetchMock;
    const client = new McpClient({ url: 'http://localhost:9999/mcp' });
    await client.initialize();
    const r = await client.callTool('echo', { msg: 'ping' });
    expect(r.content[0].text).toBe('pong');
  });

  it('throws on rpc error', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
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
});
