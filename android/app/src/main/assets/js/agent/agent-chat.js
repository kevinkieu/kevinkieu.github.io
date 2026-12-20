/* ==========================================================================
   Jarvis AI - Agent Chat Integration (Phase 3)
   Nối agent loop vào luồng chat thật:
   - parseAgentCommand(): nhận lệnh `/agent <mục tiêu>` ngay trong ô chat.
   - isEnabled()/setEnabled(): bật "Agent mode" cho mọi tin nhắn thường
     (cờ localStorage `jarvis_agent_mode`, UI ở tab Agent của side panel).
   - resolveAgentTarget(): chọn provider/key cho vòng lặp (Google hoặc
     gateway OpenAI-compatible), fallback sang Google aux (Flash Lite) khi
     provider đang chọn không có key.
   - runTurn(): chạy runAgent() của agent-loop.js với LLM cloud + tool
     registry dùng chung (ưu tiên registry do island cung cấp).
   Không tự gọi mạng lúc nạp module; mọi thứ diễn ra khi có lượt chat.
   ========================================================================== */

import { runAgent } from './agent-loop.js';
import { createDefaultRegistry } from './tool-registry.js';

export const AGENT_ENABLED_KEY = 'jarvis_agent_mode';
export const AGENT_MAX_STEPS = 50;
const STEP_TIMEOUT_MS = 60000;
const MAX_TOKENS = 1200;

const ls = typeof localStorage !== 'undefined' ? localStorage : null;

/**
 * @typedef {{kind: 'google'|'compat', key: string, model: string, models?: string[],
 *            provider?: any, label: string, fallbackFrom?: string}} AgentTarget
 */

function escapeHtml(s) {
  if (typeof window !== 'undefined' && typeof window.escapeHtml === 'function') {
    return window.escapeHtml(String(s ?? ''));
  }
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function deobfuscate(v) {
  const raw = String(v || '').trim();
  if (!raw) return '';
  if (
    (raw.startsWith('JVENC_') || raw.startsWith('ENC_')) &&
    typeof window?.deobfuscateKey === 'function'
  ) {
    try {
      return String(window.deobfuscateKey(raw) || '').trim();
    } catch {
      return '';
    }
  }
  return raw;
}

/* ----------------------------- AGENT MODE ----------------------------- */

export function isEnabled() {
  try {
    return ls?.getItem(AGENT_ENABLED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setEnabled(on) {
  try {
    if (on) ls?.setItem(AGENT_ENABLED_KEY, '1');
    else ls?.removeItem(AGENT_ENABLED_KEY);
  } catch {
    /* storage disabled */
  }
  // Đồng bộ UI (toggle ở tab Agent / Command Palette).
  try {
    window?.dispatchEvent?.(new CustomEvent('jarvis:agent-mode', { detail: { enabled: !!on } }));
  } catch {
    /* không có window (test thuần) */
  }
  return isEnabled();
}

/**
 * Nhận diện lệnh `/agent <mục tiêu>` trong ô chat.
 * @returns {{isAgentCmd: boolean, goal: string}}
 */
export function parseAgentCommand(text) {
  const s = String(text || '').trim();
  const m = s.match(/^\/agent(?:\s+([\s\S]*))?$/i);
  if (!m) return { isAgentCmd: false, goal: '' };
  return { isAgentCmd: true, goal: (m[1] || '').trim() };
}

/* ------------------------- PROVIDER / KEY PICK ------------------------ */

function getGoogleKey(session) {
  try {
    const k =
      typeof window?.getSessionApiKey === 'function' ? window.getSessionApiKey(session) : '';
    if (k) return deobfuscate(k);
  } catch {
    /* ignore */
  }
  try {
    const list =
      typeof window?.getGoogleKeysList === 'function' ? window.getGoogleKeysList(false) || [] : [];
    for (const v of list) {
      const k = deobfuscate(v);
      if (k) return k;
    }
  } catch {
    /* ignore */
  }
  return '';
}

function getCompatKey(provider) {
  try {
    const names =
      typeof provider?.keyStorageMultiple === 'function'
        ? provider.keyStorageMultiple() || []
        : [provider?.keyStorage || `jarvis_${provider?.id || ''}_api`];
    for (const name of names) {
      const k = deobfuscate(ls?.getItem(name));
      if (k) return k;
    }
  } catch {
    /* ignore */
  }
  return '';
}

/**
 * @param {string} model
 * @param {any} session
 * @returns {AgentTarget|null}
 */
function googleTarget(model, session) {
  const key = getGoogleKey(session);
  if (!key) return null;
  const mid = String(model || '').trim();
  const aux = Array.isArray(window?.AUX_FALLBACK_MODELS)
    ? window.AUX_FALLBACK_MODELS.filter(Boolean)
    : ['gemini-3.5-flash-lite'];
  const isGoogleModel = /^gemini-/i.test(mid);
  const primary = isGoogleModel ? mid : aux[0];
  const models = isGoogleModel ? [primary, ...aux.filter(m => m !== primary)] : aux.slice();
  return {
    kind: 'google',
    key,
    model: primary,
    models,
    label: `Google · ${primary}${isGoogleModel ? '' : ' (aux)'}`,
  };
}

/**
 * Chọn "đích" cho LLM của agent: gateway OpenAI-compatible nếu model đang
 * chọn thuộc provider có key, ngược lại Google (aux Flash Lite).
 * @param {{model?: string, session?: any}} [opts]
 * @returns {AgentTarget|null}
 */
export function resolveAgentTarget(opts = {}) {
  const { model, session } = opts;
  const mid = String(model || '').trim();
  const explabs = Array.isArray(window?.EXPLABS_MODELS) ? window.EXPLABS_MODELS : [];
  const isExplabs = explabs.includes(mid);

  if (mid && !isExplabs && typeof window?.resolveCompatProvider === 'function') {
    let cp = null;
    try {
      cp = window.resolveCompatProvider(mid);
    } catch {
      cp = null;
    }
    const provider = cp?.provider || null;
    if (provider) {
      const key = getCompatKey(provider);
      if (key) {
        const labelName = provider.label || provider.keyLabel || provider.id || 'Gateway';
        return { kind: 'compat', key, model: mid, provider, label: `${labelName} · ${mid}` };
      }
      const g = googleTarget(mid, session);
      if (g) return { ...g, fallbackFrom: mid };
      return null;
    }
  }

  const g = googleTarget(mid, session);
  if (g && isExplabs) return { ...g, fallbackFrom: mid };
  return g;
}

/* ----------------------------- LLM ADAPTER --------------------------- */

function composeAbort(signal) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(new Error('Agent step timeout')), STEP_TIMEOUT_MS);
  const onAbort = () => ctrl.abort(signal?.reason || new Error('Aborted'));
  if (signal) {
    if (signal.aborted) ctrl.abort(signal.reason || new Error('Aborted'));
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  return {
    signal: ctrl.signal,
    cleanup: () => {
      clearTimeout(timer);
      signal?.removeEventListener?.('abort', onAbort);
    },
  };
}

async function callGoogle(target, prompt, signal) {
  if (typeof window?.ensureGoogleGenAI === 'function') await window.ensureGoogleGenAI();
  const Ctor = window?.GoogleGenAI;
  if (!Ctor) throw new Error('GoogleGenAI chưa tải được từ CDN');
  const ai = new Ctor({ apiKey: target.key });
  const models = target.models && target.models.length ? target.models : [target.model];
  let lastErr = null;
  for (const m of models) {
    if (signal?.aborted) throw signal.reason || new Error('Aborted');
    const thinkLevel =
      typeof window?.resolveThinkingLevel === 'function'
        ? window.resolveThinkingLevel(m, 'minimal')
        : null;
    try {
      const systemInstruction = getSessionSystemInstruction();
      const res = await ai.models.generateContent({
        model: m,
        contents: prompt,
        config: {
          safetySettings: window?.SAFETY || [],
          temperature: 0.2,
          maxOutputTokens: MAX_TOKENS,
          abortSignal: signal,
          ...(thinkLevel ? { thinkingConfig: { thinkingLevel: thinkLevel } } : {}),
          // System instruction của phiên cho model Gemini (agent aux) — luôn có.
          systemInstruction: { parts: [{ text: systemInstruction }] },
        },
      });
      const text = typeof res?.text === 'string' ? res.text : '';
      if (text.trim()) return text;
      lastErr = new Error('Phản hồi rỗng từ ' + m);
    } catch (err) {
      lastErr = err;
      if (signal?.aborted) throw err;
    }
  }
  throw lastErr || new Error('Không nhận được phản hồi từ Google');
}

/**
 * Lấy system instruction của phiên (getDynamicSI từ js/app.js).
 * getDynamicSI luôn trả về chuỗi không rỗng (có fallback mặc định); dự phòng thêm câu mặc định
 * để model không Gemini KHÔNG BAO GIỜ nhận lượt gọi thiếu system message (agent có thể chạy
 * trước khi app.js kịp gán window.getDynamicSI).
 */
const DEFAULT_SI = 'Bạn là Jarvis AI - trợ lý thông minh và chuẩn xác.';

function getSessionSystemInstruction() {
  try {
    if (typeof window.getDynamicSI === 'function') {
      const si = window.getDynamicSI();
      if (si && String(si).trim()) return String(si);
    }
  } catch {
    /* getDynamicSI lỗi (DOM chưa sẵn sàng) → dùng câu mặc định bên dưới */
  }
  return DEFAULT_SI;
}

function contentToText(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map(p => (typeof p === 'string' ? p : p?.text || ''))
      .join('')
      .trim();
  }
  return '';
}

async function callCompat(target, prompt, signal) {
  const provider = target.provider || {};
  const base = typeof provider.getBaseUrl === 'function' ? provider.getBaseUrl() : provider.baseUrl;
  if (!base) throw new Error('Provider thiếu base URL');
  const url = `${String(base).replace(/\/+$/, '')}/chat/completions`;
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${target.key}` };
  if (typeof provider.extraHeaders === 'function' && /^https?:$/.test(location.protocol)) {
    Object.assign(headers, provider.extraHeaders() || {});
  }
  // System instruction của phiên luôn đứng đầu payload (OpenAI-compatible: {role: 'system'}).
  const messages = [
    { role: 'system', content: getSessionSystemInstruction() },
    { role: 'user', content: prompt },
  ];
  // Không gửi tham số sinh (temperature/top_p/top_k): nhiều model gateway không nhận
  // và trả HTTP 400 (xem js/send-pipeline.js).
  const body = {
    model: target.model,
    messages,
    stream: false,
    max_tokens: MAX_TOKENS,
  };
  if (Array.isArray(provider.unsupportedParams)) {
    for (const p of provider.unsupportedParams) delete body[p];
  }
  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    let detail = '';
    try {
      const data = await res.json();
      detail = data?.error?.message || data?.message || '';
    } catch {
      /* body không phải JSON */
    }
    throw new Error(`HTTP ${res.status}${detail ? ': ' + String(detail).slice(0, 200) : ''}`);
  }
  const data = await res.json();
  const msg = data?.choices?.[0]?.message || {};
  const text =
    contentToText(msg.content) ||
    contentToText(msg.reasoning_content) ||
    contentToText(msg.reasoning) ||
    contentToText(data?.choices?.[0]?.text);
  if (!text.trim()) throw new Error('Phản hồi rỗng từ gateway');
  return text;
}

/**
 * Tạo hàm llm(prompt) cho agent loop từ model đang chọn.
 * @param {{model?: string, session?: any, signal?: AbortSignal}} [opts]
 * @throws khi không có key nào dùng được
 */
export async function makeLLM(opts = {}) {
  const { model, session, signal } = opts;
  const target = resolveAgentTarget({ model, session });
  if (!target) {
    throw new Error(
      'Chưa có API key cho Agent (Google hoặc provider đang chọn). Hãy nhập key trong Cài đặt ⚙️.'
    );
  }
  const label = target.fallbackFrom ? `${target.label} ← ${target.fallbackFrom}` : target.label;
  const fn = async prompt => {
    // Mỗi bước có timeout riêng (60s) và vẫn tôn trọng abort của cả lượt chat.
    const step = composeAbort(signal);
    try {
      return target.kind === 'compat'
        ? await callCompat(target, prompt, step.signal)
        : await callGoogle(target, prompt, step.signal);
    } finally {
      step.cleanup();
    }
  };
  return { label, target, fn };
}

/* ------------------------------ REGISTRY ----------------------------- */

let cachedRegistry = null;

function getRegistry() {
  if (cachedRegistry) return cachedRegistry;
  const A = typeof window !== 'undefined' ? window.JarvisAgent : null;
  if (A && typeof A.listTools === 'function' && typeof A.runTool === 'function') {
    cachedRegistry = {
      list: () => A.listTools(),
      execute: (name, args) => A.runTool(name, args),
    };
    return cachedRegistry;
  }
  cachedRegistry = createDefaultRegistry({
    ragSearch: (q, o) =>
      typeof window?.JarvisRAG?.searchSimilar === 'function'
        ? window.JarvisRAG.searchSimilar(q, o)
        : Promise.resolve([]),
    mcp: {
      list: async () => {
        const h = window?.JarvisMcpTools?.createMcpHandlers?.();
        return h ? h.list() : { error: 'Chưa cấu hình MCP server' };
      },
      call: (n, a) => {
        const h = window?.JarvisMcpTools?.createMcpHandlers?.();
        return h ? h.call(n, a) : Promise.resolve({ error: 'Chưa cấu hình MCP server' });
      },
    },
  });
  return cachedRegistry;
}

/* ------------------------------ RUN TURN ----------------------------- */

/**
 * Chạy một lượt agent cho chat.
 * @param {{goal?: string, model?: string, session?: any, history?: string[],
 *          maxSteps?: number, onStep?: Function, signal?: AbortSignal}} [opts]
 */
export async function runTurn(opts = {}) {
  const { goal, model, session, history = [], maxSteps = AGENT_MAX_STEPS, onStep, signal } = opts;
  if (!goal || !String(goal).trim()) {
    return { done: false, answer: 'Thiếu mục tiêu cho agent.', steps: [] };
  }

  const testHook =
    typeof window !== 'undefined' && typeof window.__jarvisAgentLLM === 'function'
      ? window.__jarvisAgentLLM
      : null;
  const llm = testHook
    ? { label: 'test-hook', fn: testHook }
    : await makeLLM({ model, session, signal });

  const registry = getRegistry();
  const guardedLLM = async prompt => {
    if (signal?.aborted) throw signal.reason || new Error('Aborted');
    return llm.fn(prompt);
  };

  const res = await runAgent({
    goal: String(goal).trim(),
    llm: guardedLLM,
    registry,
    maxSteps,
    history,
    onStep,
  });
  return { ...res, model: llm.label };
}

/* ------------------------------ TRACE UI ----------------------------- */

/**
 * HTML trace các bước (dùng <details> để không chiếm chỗ trong bong bóng chat).
 * @param {Array<any>} steps
 * @param {{model?: string, done?: boolean, running?: boolean}} meta
 */
export function formatStepsHtml(steps = [], meta = {}) {
  const n = steps.length;
  const title = meta.running
    ? `🤖 Agent đang chạy… (${n} bước)`
    : `🤖 Agent · ${n} bước${meta.done === false ? ' · dừng sớm' : ''}`;
  const modelLine = meta.model
    ? `<div class="agent-trace-model">${escapeHtml(meta.model)}</div>`
    : '';
  const items = steps
    .map(s => {
      const label = s.tool ? `tool:${s.tool}` : `step ${s.step}`;
      const args = s.args && Object.keys(s.args).length ? ` ${JSON.stringify(s.args)}` : '';
      const out = String(s.result ?? '').slice(0, 300);
      return (
        `<li class="${s.ok === false ? 'err' : 'ok'}">` +
        `<code>${escapeHtml(label)}</code>` +
        (args ? `<span class="agent-trace-args">${escapeHtml(args)}</span>` : '') +
        `<span class="agent-trace-out">→ ${escapeHtml(out)}</span></li>`
      );
    })
    .join('');
  return (
    `<details class="agent-trace-details"${meta.running ? ' open' : ''}>` +
    `<summary>${escapeHtml(title)}</summary>${modelLine}` +
    (items ? `<ul class="agent-trace-list">${items}</ul>` : '') +
    `</details>`
  );
}

if (typeof window !== 'undefined') {
  window.JarvisAgentChat = {
    AGENT_ENABLED_KEY,
    AGENT_MAX_STEPS,
    isEnabled,
    setEnabled,
    parseAgentCommand,
    resolveAgentTarget,
    makeLLM,
    runTurn,
    formatStepsHtml,
  };
}

export default {
  AGENT_ENABLED_KEY,
  AGENT_MAX_STEPS,
  isEnabled,
  setEnabled,
  parseAgentCommand,
  resolveAgentTarget,
  makeLLM,
  runTurn,
  formatStepsHtml,
};
