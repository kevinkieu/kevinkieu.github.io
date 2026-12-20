/* ==========================================================================
   Jarvis AI - MCP Tools bridge (Phase 3)
   Đọc cấu hình MCP server từ localStorage 'jarvis_mcp_servers'
   (mảng [{name, url, headers}]) và bọc chúng thành tool handlers cho registry.
   ========================================================================== */

const KEY = 'jarvis_mcp_servers';

export function loadMcpServers() {
  try {
    const raw = localStorage.getItem(KEY);
    const list = JSON.parse(raw || '[]');
    return Array.isArray(list) ? list.filter(s => s && s.url) : [];
  } catch {
    return [];
  }
}

export function saveMcpServers(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(Array.isArray(list) ? list : []));
    return true;
  } catch {
    return false;
  }
}

/**
 * Tạo {list, call} handlers từ cấu hình.
 * @param {{getClient?: (server: any) => any}} [opts]
 */
export function createMcpHandlers(opts = {}) {
  const { getClient } = opts;
  const servers = loadMcpServers();
  if (!servers.length) return null;

  let clientsPromise = null;
  const getClients = () => {
    if (!clientsPromise) {
      clientsPromise = (async () => {
        let McpClient = null;
        if (!getClient) {
          ({ McpClient } = await import('../mcp-client.js'));
        }
        return servers.map(s => {
          const c = getClient ? getClient(s) : new McpClient(s);
          return { name: s.name || s.url, client: c };
        });
      })();
    }
    return clientsPromise;
  };

  return {
    list: async () => {
      const out = [];
      for (const { name, client } of await getClients()) {
        try {
          const tools = await client.listTools();
          (tools || []).forEach(t => out.push({ server: name, ...t }));
        } catch (e) {
          out.push({ server: name, error: String(e?.message || e) });
        }
      }
      return out;
    },
    call: async (toolName, args) => {
      let lastErr;
      for (const { client } of await getClients()) {
        try {
          return await client.callTool(toolName, args);
        } catch (e) {
          lastErr = e;
        }
      }
      throw lastErr || new Error(`MCP: không gọi được tool ${toolName}`);
    },
  };
}

if (typeof window !== 'undefined') {
  window.JarvisMcpTools = { loadMcpServers, saveMcpServers, createMcpHandlers };
}

export default { loadMcpServers, saveMcpServers, createMcpHandlers };
