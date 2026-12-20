async function* d(t) {
  const e = t.getReader(), s = new TextDecoder("utf-8");
  let i = "", n;
  for (; ; ) {
    const { done: c, value: a } = await e.read();
    if (c) break;
    i += s.decode(a, { stream: !0 });
    const o = i.split(/\r?\n/);
    i = o.pop() || "";
    for (const r of o) r.startsWith("event:") ? n = r.slice(6).trim() : r.startsWith("data:") ? (yield {
      event: n,
      data: r.slice(5).trim()
    }, n = void 0) : (r === "" || r.startsWith(":")) && (n = void 0);
  }
  i && (i.startsWith("event:") ? n = i.slice(6).trim() : i.startsWith("data:") && (yield {
    event: n,
    data: i.slice(5).trim()
  }));
}
async function u(t) {
  const e = t.headers.get("content-type") || "";
  if (e.includes("text/event-stream")) {
    if (!t.body) throw new Error("SSE response has no body");
    const s = [];
    for await (const i of d(t.body)) if (i.data) try {
      s.push(JSON.parse(i.data));
    } catch (n) {
      s.push(i.data);
    }
    if (s.length === 1) return s[0];
    if (s.length === 0) throw new Error("SSE: no data");
    return s.length === 1 ? s[0] : s;
  }
  try {
    return await t.json();
  } catch (s) {
    const i = await t.text();
    try {
      return JSON.parse(i);
    } catch (n) {
      throw new Error(`Unexpected response format: ${e}`);
    }
  }
}
var l = class {
  constructor({ url: t, headers: e = {} }) {
    this.url = t, this.headers = e, this.id = 0, this.initialized = !1, this.sessionId = null;
  }
  async _rpc(t, e = {}, s = {}) {
    const { retryWithoutSSE: i = !0 } = s, n = {
      jsonrpc: "2.0",
      id: ++this.id,
      method: t,
      params: e
    }, c = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      ...this.headers
    };
    this.sessionId && (c["Mcp-Session-Id"] = this.sessionId);
    let a;
    try {
      a = await fetch(this.url, {
        method: "POST",
        headers: c,
        body: JSON.stringify(n)
      });
    } catch (h) {
      if (i) return this._rpc(t, e, { retryWithoutSSE: !1 });
      throw h;
    }
    const o = a.headers.get("Mcp-Session-Id");
    if (o && (this.sessionId = o), !a.ok) {
      if (i && a.status === 406) return this._rpc(t, e, { retryWithoutSSE: !1 });
      throw new Error(`MCP HTTP ${a.status}`);
    }
    let r;
    try {
      r = await u(a);
    } catch (h) {
      if (i) return this._rpc(t, e, { retryWithoutSSE: !1 });
      throw h;
    }
    if (r.error) throw new Error(`MCP ${r.error.code}: ${r.error.message}`);
    return r.result;
  }
  async initialize() {
    const t = await this._rpc("initialize", {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: {
        name: "jarvis-ai",
        version: "1.1.160"
      }
    });
    this.initialized = !0;
    try {
      const e = {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        ...this.headers
      };
      this.sessionId && (e["Mcp-Session-Id"] = this.sessionId), await fetch(this.url, {
        method: "POST",
        headers: e,
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "notifications/initialized"
        })
      });
    } catch (e) {
    }
    return t;
  }
  async listTools() {
    this.initialized || await this.initialize();
    const t = await this._rpc("tools/list");
    return t && t.tools || [];
  }
  async callTool(t, e = {}) {
    return this.initialized || await this.initialize(), this._rpc("tools/call", {
      name: t,
      arguments: e
    });
  }
  async listResources() {
    this.initialized || await this.initialize();
    const t = await this._rpc("resources/list");
    return t && t.resources || [];
  }
  async readResource(t) {
    return this.initialized || await this.initialize(), this._rpc("resources/read", { uri: t });
  }
};
typeof window != "undefined" && (window.McpClient = l, window.createMcpClient = (t, e) => new l({
  url: t,
  headers: e
}));
export {
  l as McpClient,
  l as default
};
