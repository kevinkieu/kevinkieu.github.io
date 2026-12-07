/* ==========================================================================
   Jarvis AI - MCP Client (Phase 0, minimal)
   JSON-RPC 2.0 over HTTP (Streamable HTTP transport) cho browser.
   Bước đệm cho agent/tool framework (Phase 3).
   ========================================================================== */

export class McpClient {
  constructor({ url, headers = {} }) {
    this.url = url;
    this.headers = headers;
    this.id = 0;
    this.initialized = false;
  }

  async _rpc(method, params = {}) {
    const body = { jsonrpc: '2.0', id: ++this.id, method, params };
    const res = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...this.headers },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`MCP HTTP ${res.status}`);
    const json = await res.json();
    if (json.error) throw new Error(`MCP ${json.error.code}: ${json.error.message}`);
    return json.result;
  }

  async initialize() {
    const result = await this._rpc('initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'jarvis-ai', version: '1.1.156' },
    });
    this.initialized = true;
    // notifications/initialized (fire-and-forget)
    try {
      await fetch(this.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...this.headers },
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
