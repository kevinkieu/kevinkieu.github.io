/* ==========================================================================
   Jarvis AI - MCP Client (Phase 0, minimal)
   JSON-RPC 2.0 over HTTP (Streamable HTTP transport) cho browser.
   Bước đệm cho agent/tool framework (Phase 3).
   ========================================================================== */

/**
 * Parse SSE stream: yield { event?, data } objects from "data: " lines.
 * @param {ReadableStream<Uint8Array>} stream
 * @returns {AsyncGenerator<{event?: string, data: string}>}
 */
async function* parseSSE(stream) {
  const reader = stream.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let currentEvent = undefined;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.startsWith('event:')) {
        currentEvent = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        yield { event: currentEvent, data: line.slice(5).trim() };
        currentEvent = undefined;
      } else if (line === '' || line.startsWith(':')) {
        // comment or empty line, reset event
        currentEvent = undefined;
      }
    }
  }

  // flush remaining buffer if no trailing newline
  if (buffer) {
    if (buffer.startsWith('event:')) {
      currentEvent = buffer.slice(6).trim();
    } else if (buffer.startsWith('data:')) {
      yield { event: currentEvent, data: buffer.slice(5).trim() };
    }
  }
}

/**
 * Parse a single SSE message body (data: line) as JSON-RPC response.
 * Falls back to raw JSON if not SSE.
 * @param {Response} res
 * @returns {Promise<any>}
 */
async function parseResponse(res) {
  const contentType = res.headers.get('content-type') || '';

  // SSE stream: text/event-stream
  if (contentType.includes('text/event-stream')) {
    if (!res.body) throw new Error('SSE response has no body');
    const chunks = [];
    for await (const msg of parseSSE(res.body)) {
      if (msg.data) {
        try {
          chunks.push(JSON.parse(msg.data));
        } catch {
          // non-JSON data line, keep raw
          chunks.push(msg.data);
        }
      }
    }
    // Single JSON-RPC response expected
    if (chunks.length === 1) return chunks[0];
    if (chunks.length === 0) throw new Error('SSE: no data');
    // Multiple chunks: merge if possible, else return array
    return chunks.length === 1 ? chunks[0] : chunks;
  }

  // Plain JSON fallback (backward compatibility)
  try {
    return await res.json();
  } catch {
    // If JSON parse fails, try to read as text (edge case)
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      throw new Error(`Unexpected response format: ${contentType}`);
    }
  }
}

export class McpClient {
  constructor({ url, headers = {} }) {
    this.url = url;
    this.headers = headers;
    this.id = 0;
    this.initialized = false;
    this.sessionId = null;
  }

  async _rpc(method, params = {}, opts = {}) {
    const { retryWithoutSSE = true } = opts;
    const body = { jsonrpc: '2.0', id: ++this.id, method, params };
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      ...this.headers,
    };
    if (this.sessionId) {
      headers['Mcp-Session-Id'] = this.sessionId;
    }

    let res;
    try {
      res = await fetch(this.url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
    } catch (e) {
      // Network error: retry without SSE if enabled
      if (retryWithoutSSE) {
        return this._rpc(method, params, { retryWithoutSSE: false });
      }
      throw e;
    }

    // Capture session ID from response headers (Streamable HTTP spec)
    const newSessionId = res.headers.get('Mcp-Session-Id');
    if (newSessionId) {
      this.sessionId = newSessionId;
    }

    if (!res.ok) {
      // 406 Not Acceptable: server doesn't support SSE, retry plain JSON
      if (retryWithoutSSE && res.status === 406) {
        return this._rpc(method, params, { retryWithoutSSE: false });
      }
      throw new Error(`MCP HTTP ${res.status}`);
    }

    let json;
    try {
      json = await parseResponse(res);
    } catch (e) {
      // Parse error: retry without SSE if enabled
      if (retryWithoutSSE) {
        return this._rpc(method, params, { retryWithoutSSE: false });
      }
      throw e;
    }

    if (json.error) throw new Error(`MCP ${json.error.code}: ${json.error.message}`);
    return json.result;
  }

  async initialize() {
    const result = await this._rpc('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'jarvis-ai', version: '1.1.160' },
    });
    this.initialized = true;
    // notifications/initialized (fire-and-forget)
    try {
      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        ...this.headers,
      };
      if (this.sessionId) {
        headers['Mcp-Session-Id'] = this.sessionId;
      }
      await fetch(this.url, {
        method: 'POST',
        headers,
        body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
      });
    } catch (e) {
      // notification is fire-and-forget
      void e;
    }
    return result;
  }

  async listTools() {
    if (!this.initialized) await this.initialize();
    const r = await this._rpc('tools/list');
    return (r && r.tools) || [];
  }

  async callTool(name, args = {}) {
    if (!this.initialized) await this.initialize();
    return this._rpc('tools/call', { name, arguments: args });
  }

  async listResources() {
    if (!this.initialized) await this.initialize();
    const r = await this._rpc('resources/list');
    return (r && r.resources) || [];
  }

  async readResource(uri) {
    if (!this.initialized) await this.initialize();
    return this._rpc('resources/read', { uri });
  }
}

if (typeof window !== 'undefined') {
  window.McpClient = McpClient;
  window.createMcpClient = (url, headers) => new McpClient({ url, headers });
}

export default McpClient;
