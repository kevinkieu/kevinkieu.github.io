/* ==========================================================================
   Jarvis AI - Agent Loop (Phase 3)
   Vòng lặp planner -> executor -> critic (tối giản):
   - LLM (cloud, được TIÊM vào qua llm()) mỗi bước trả JSON:
       {"action":"tool","name":"calculate","arguments":{"expression":"2+2"}}
       hoặc {"action":"final","answer":"..."}
   - Executor chạy tool qua ToolRegistry; kết quả nối vào ngữ cảnh.
   - Dừng khi: final / số bước tối đa / lỗi liên tiếp.
   Không tự gọi mạng — mọi provider là tùy chọn truyền vào (strangler).
   ========================================================================== */

/** Prompt hệ thống mô tả tool cho LLM. */
export function buildSystemPrompt(tools = []) {
  const lines = tools.map(
    t =>
      `- ${t.name}: ${t.description || '(không mô tả)'} Tham số: ${JSON.stringify(t.parameters || {})}`
  );
  return [
    'Bạn là Jarvis agent chỉ được trả lời ĐÚNG một JSON mỗi lượt, không thêm chữ nào khác.',
    'Có 2 dạng JSON:',
    '1) Điều phối công cụ: {"action":"tool","name":"<tên tool>","arguments":{...}}',
    '2) Kết luận: {"action":"final","answer":"<câu trả lời cuối cùng>"}',
    '',
    'Công cụ hiện có:',
    ...(lines.length ? lines : ['(chưa đăng ký tool nào)']),
    '',
    'Sau khi nhận kết quả công cụ, hãy đánh giá: đủ thì final, thiếu thì gọi tiếp tool.',
  ].join('\n');
}

/**
 * Bóc JSON hành động từ phản hồi LLM (chấp nhận cả khi LLM thêm ```json ... ```).
 * @returns {{action?: string, name?: string, tool?: string, arguments?: any, answer?: string}|null}
 */
export function extractJsonAction(text) {
  if (!text) return null;
  let raw = String(text).trim();
  const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) raw = fence[1].trim();
  // Nếu không parse được cả khối, thử bóc {...} đầu tiên
  const tryParse = s => {
    try {
      return JSON.parse(s);
    } catch {
      return null;
    }
  };
  let obj = tryParse(raw);
  if (!obj) {
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start >= 0 && end > start) obj = tryParse(raw.slice(start, end + 1));
  }
  if (!obj || typeof obj !== 'object') return null;
  const action = obj.action === 'final' || obj.action === 'tool' ? obj.action : undefined;
  const toolName = obj.name || obj.tool;
  if (!action && !toolName && !obj.answer) return null;
  return {
    action,
    name: toolName,
    arguments: obj.arguments || obj.args || obj.input || {},
    answer: obj.answer ?? obj.response,
  };
}

/**
 * Chạy agent loop.
 * @param {{goal?: string, llm?: Function, registry?: any, maxSteps?: number,
 *          onStep?: Function, systemPrompt?: string, history?: string[]}} opts
 * @returns {Promise<{done: boolean, answer: string, steps: Array<any>, rawReply?: string}>}
 */
export async function runAgent(opts = {}) {
  const { goal, llm, registry, maxSteps = 50, onStep, systemPrompt, history = [] } = opts;

  if (!goal || typeof goal !== 'string') return { done: false, answer: 'Thiếu goal', steps: [] };
  if (typeof llm !== 'function') {
    return { done: false, answer: 'Thiếu hàm llm (chưa tiêm provider)', steps: [] };
  }
  if (!registry || typeof registry.execute !== 'function') {
    return { done: false, answer: 'Thiếu tool registry', steps: [] };
  }

  const tools = typeof registry.list === 'function' ? registry.list() : [];
  const sys = systemPrompt || buildSystemPrompt(tools);
  const steps = [];
  let context = [
    ...history,
    `Nhiệm vụ: ${goal}`,
    'Nếu là câu hỏi có thể trả lời bằng tool nào dưới đây (kiểm tra TRƯỚC khi trả lời trực tiếp):',
  ].join('\n');
  let consecutiveErrors = 0;

  for (let step = 1; step <= Math.max(1, maxSteps); step++) {
    const prompt = `${sys}\n\n${context}`;
    let reply;
    try {
      reply = await llm(prompt);
    } catch (err) {
      steps.push({
        step,
        tool: null,
        ok: false,
        result: `LLM lỗi: ${err?.message || err}`,
      });
      onStep?.(steps[steps.length - 1], { goal });
      return { done: false, answer: 'LLM lỗi', steps };
    }

    const action = extractJsonAction(reply);
    if (!action) {
      // Không parse được: 1 lần nhắc nhẹ, sau đó dừng
      consecutiveErrors++;
      context += `\n(Cố vấn) Phản hồi trước không phải JSON hợp lệ. Hãy trả JSON thuần.`;
      if (consecutiveErrors >= 2) {
        return {
          done: false,
          answer: 'LLM không trả JSON hợp lệ sau khi nhắc nhở',
          steps,
          rawReply: reply,
        };
      }
      continue;
    }

    const isFinal = action.action === 'final' || (action.action !== 'tool' && action.answer);
    if (isFinal) {
      const answer = action.answer ?? '';
      steps.push({ step, tool: null, ok: true, result: answer, final: true });
      onStep?.(steps[steps.length - 1], { goal });
      return { done: true, answer, steps };
    }

    const toolName = action.name;
    if (!toolName) {
      return { done: false, answer: 'JSON không có tên tool', steps };
    }
    const res = await registry.execute(toolName, action.arguments || {});
    consecutiveErrors = res.ok ? 0 : consecutiveErrors + 1;
    const entry = {
      step,
      tool: toolName,
      args: action.arguments || {},
      ok: !!res.ok,
      result: res.ok ? res.result : res.error,
    };
    steps.push(entry);
    onStep?.(entry, { goal });

    context += `\nKết quả công cụ [${toolName}]: ${JSON.stringify(res).slice(0, 4000)}`;

    if (consecutiveErrors >= 3) {
      return { done: false, answer: '3 công cụ lỗi liên tiếp, dừng sớm', steps };
    }
  }

  return { done: false, answer: `Vượt quá ${maxSteps} bước mà chưa kết luận`, steps };
}

if (typeof window !== 'undefined') {
  // Không ghi đè API giàu hơn do Svelte island (src/svelte-island/main.ts) đã cung cấp
  // (`listTools`, `runTool`, `mcpServers`…). agent-loop.js cũng được nạp lần hai như một
  // module graph riêng (qua agent-chat.js/send-pipeline) — nếu gán đè vô điều kiện thì
  // `window.JarvisAgent.listTools` biến mất (tab Agent báo "Chưa tải được registry").
  window.JarvisAgent = {
    buildSystemPrompt,
    extractJsonAction,
    runAgent,
    ...(window.JarvisAgent || {}),
  };
}

export default { buildSystemPrompt, extractJsonAction, runAgent };
