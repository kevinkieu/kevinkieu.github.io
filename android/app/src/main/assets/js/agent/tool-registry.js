/* ==========================================================================
   Jarvis AI - Tool Registry (Phase 3)
   Registry chuẩn cho agent: đăng ký tool (schema kiểu JSON Schema lỏng),
   validate tham số bắt buộc, chạy handler có bắt lỗi + timeout nhẹ.
   ========================================================================== */

export class ToolRegistry {
  constructor() {
    this.tools = new Map();
  }

  /**
   * @param {{name: string, description: string, parameters?: object,
   *          handler: (args: any) => any | Promise<any>}} tool
   */
  register(tool) {
    if (!tool || typeof tool.name !== 'string' || !tool.name) {
      throw new Error('Tool thiếu name');
    }
    if (typeof tool.handler !== 'function') {
      throw new Error(`Tool ${tool.name} thiếu handler`);
    }
    this.tools.set(tool.name, {
      name: tool.name,
      description: tool.description || '',
      parameters: tool.parameters || { type: 'object', properties: {} },
      handler: tool.handler,
    });
    return this;
  }

  unregister(name) {
    return this.tools.delete(name);
  }

  has(name) {
    return this.tools.has(name);
  }

  get(name) {
    return this.tools.get(name) || null;
  }

  /** Danh sách schema đưa cho LLM. */
  list() {
    return [...this.tools.values()].map(t => ({
      name: t.name,
      description: t.description,
      parameters: t.parameters,
    }));
  }

  /** Chạy tool; luôn trả {ok, result} thay vì throw ra loop. */
  async execute(name, args = {}, { timeoutMs = 15000 } = {}) {
    const tool = this.tools.get(name);
    if (!tool) return { ok: false, error: `Tool không tồn tại: ${name}` };
    const required = Array.isArray(tool.parameters?.required) ? tool.parameters.required : [];
    for (const key of required) {
      if (args == null || args[key] === undefined) {
        return { ok: false, error: `Tool ${name}: thiếu tham số bắt buộc '${key}'` };
      }
    }
    const run = Promise.resolve()
      .then(() => tool.handler(args))
      .then(result => ({ ok: true, result }))
      .catch(err => ({ ok: false, error: String(err?.message || err) }));
    if (!timeoutMs) return run;
    let timer;
    const timeout = new Promise(resolve => {
      timer = setTimeout(
        () => resolve({ ok: false, error: `Tool ${name}: timeout ${timeoutMs}ms` }),
        timeoutMs
      );
    });
    try {
      return await Promise.race([run, timeout]);
    } finally {
      clearTimeout(timer);
    }
  }
}

// --- MÁY TÍNH AN TOÀN (tokenizer + recursive descent, KHÔNG eval) ---
function tokenizeExpr(src) {
  const tokens = [];
  const re = /\s*([0-9.]+|\+|\-|\*|\/|%|\^|\(|\))/g;
  let m;
  while ((m = re.exec(src))) tokens.push(m[1]);
  if (tokens.join('').replace(/[\s.]/g, '').length !== src.replace(/\s/g, '').length) {
    throw new Error('Biểu thức không hợp lệ');
  }
  return tokens;
}

export function safeCalc(expr) {
  const tokens = tokenizeExpr(String(expr));
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = () => tokens[pos++];

  function parsePrimary() {
    const t = peek();
    if (t === '(') {
      eat();
      const v = parseExpr();
      if (eat() !== ')') throw new Error('Thiếu đóng ngoặc');
      return v;
    }
    if (t === undefined || !/^[0-9.]+$/.test(t)) throw new Error(`Token lạ: ${t}`);
    eat();
    const n = Number(t);
    if (!Number.isFinite(n)) throw new Error('Số không hợp lệ');
    return n;
  }
  // Dấu - một ngôi buộc LỎNG hơn ^ (quy ước toán học: -3^2 = -(3^2) = -9)
  function parseUnary() {
    if (peek() === '-') {
      eat();
      return -parseUnary();
    }
    if (peek() === '+') {
      eat();
      return parseUnary();
    }
    return parsePower();
  }
  function parsePower() {
    const base = parsePrimary();
    if (peek() === '^') {
      eat();
      return Math.pow(base, parseUnary());
    }
    return base;
  }
  function parseTerm() {
    let v = parseUnary();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = eat();
      const r = parseUnary();
      if (op === '*') v *= r;
      else if (op === '/') v /= r;
      else v %= r;
    }
    return v;
  }
  function parseExpr() {
    let v = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = eat();
      const r = parseTerm();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  const out = parseExpr();
  if (pos < tokens.length) throw new Error('Biểu thức còn dư');
  return out;
}

/**
 * Registry mặc định với các tool nội bộ.
 * @param {{ragSearch?: Function, mcp?: {list: Function, call: Function}}} deps
 */
export function createDefaultRegistry(deps = {}) {
  const reg = new ToolRegistry();

  reg.register({
    name: 'get_current_time',
    description: 'Lấy thời gian hiện tại (ISO + giờ Việt Nam).',
    parameters: { type: 'object', properties: {}, required: [] },
    handler: () => {
      const now = new Date();
      return {
        iso: now.toISOString(),
        vn: now.toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
        epochMs: now.getTime(),
      };
    },
  });

  reg.register({
    name: 'calculate',
    description:
      'Tính toán an toàn: + - * / % ^ và ngoặc. Ví dụ: "(12*8+5)/2". Không chạy code JS.',
    parameters: {
      type: 'object',
      properties: { expression: { type: 'string', description: 'Biểu thức số học' } },
      required: ['expression'],
    },
    handler: ({ expression }) => {
      const value = safeCalc(expression);
      return { expression, value };
    },
  });

  reg.register({
    name: 'search_knowledge',
    description: 'Tìm trong kho tri thức cá nhân (RAG) theo ngữ nghĩa + từ khóa.',
    parameters: {
      type: 'object',
      properties: { query: { type: 'string' }, topK: { type: 'number' } },
      required: ['query'],
    },
    handler: async ({ query, topK = 4 }) => {
      if (typeof deps.ragSearch !== 'function') {
        return { error: 'RAG search chưa sẵn sàng (module rag chưa nạp)' };
      }
      const matches = await deps.ragSearch(query, { topK });
      return (matches || []).map(m => ({
        text: m.item?.text || '',
        title: m.item?.title || m.item?.docName || '',
        similarity: m.similarity ?? m.finalScore,
      }));
    },
  });

  reg.register({
    name: 'mcp_list_tools',
    description: 'Liệt kê tool của các MCP server đã cấu hình.',
    parameters: { type: 'object', properties: {}, required: [] },
    handler: async () => {
      if (typeof deps.mcp?.list !== 'function') return { error: 'Chưa cấu hình MCP server' };
      return deps.mcp.list();
    },
  });

  reg.register({
    name: 'mcp_call_tool',
    description: 'Gọi một tool trên MCP server.',
    parameters: {
      type: 'object',
      properties: { name: { type: 'string' }, arguments: { type: 'object' } },
      required: ['name'],
    },
    handler: async ({ name: toolName, arguments: toolArgs = {} }) => {
      if (typeof deps.mcp?.call !== 'function') return { error: 'Chưa cấu hình MCP server' };
      return deps.mcp.call(toolName, toolArgs);
    },
  });

  return reg;
}

if (typeof window !== 'undefined') {
  window.JarvisToolRegistry = { ToolRegistry, createDefaultRegistry, safeCalc };
}

export default { ToolRegistry, createDefaultRegistry, safeCalc };
