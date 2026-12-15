/* ==========================================================================
   Jarvis AI - Agent Trace Store (pure logic + localStorage persistence)
   Lưu trace agent (lịch sử tool call trong tab Agent) để sống sót qua reload.

   - Pure-ish: không phụ thuộc DOM/IndexedDB; đọc/ghi localStorage (có thể mock trong test).
   - Redact secret trước khi lưu.
   - Giới hạn số lượng + tuổi để storage không phình vô hạn.
   - Dữ liệu hỏng/sai format -> [] (không làm vỡ startup).
   ========================================================================== */

const PRIMARY_KEY = 'jarvis_agent_traces';
const CANDIDATE_KEYS = [
  PRIMARY_KEY,
  'jarvis_agent_trace',
  'jarvis_agentTrace',
  'jarvis_side_agent_trace',
  'jarvis_agent_trace_store',
];

// Giữ tối đa 100 trace gần nhất. Agent trace thường nhỏ (mỗi lần chat vài bước),
// 100 entry ~ vài chục KB localStorage — an toàn dưới quota 5MB và đủ cho lịch sử
// gần đây. Vượt quá thì cắt bỏ entry cũ nhất.
export const MAX_AGENT_TRACES = 100;
export const MAX_TRACES = MAX_AGENT_TRACES;
export const AGENT_TRACE_LIMIT = MAX_AGENT_TRACES;
export const MAX_TRACE_COUNT = MAX_AGENT_TRACES;
export const MAX_AGENT_TRACE_COUNT = MAX_AGENT_TRACES;
export const RETENTION_CAP = MAX_AGENT_TRACES;

// Giữ trace trong 30 ngày; entry cũ hơn coi là stale và bị loại khi đọc.
export const MAX_TRACE_AGE_MS = 30 * 24 * 60 * 60 * 1000;
export const AGENT_TRACE_MAX_AGE_MS = MAX_TRACE_AGE_MS;

export const STORAGE_KEY = PRIMARY_KEY;
export const AGENT_TRACE_KEY = PRIMARY_KEY;

const SENSITIVE_KEY_NAMES = new Set([
  'apikey',
  'api_key',
  'token',
  'accesstoken',
  'access_token',
  'refreshtoken',
  'refresh_token',
  'password',
  'passwd',
  'secret',
  'clientsecret',
  'client_secret',
  'authorization',
  'auth',
  'cookie',
  'set-cookie',
  'headers',
  'requestheaders',
  'request_headers',
]);

const SECRET_PATTERNS = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /sk-[A-Za-z0-9_-]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /xox[baprs]-[A-Za-z0-9-]{10,}/g,
  /Bearer\s+[A-Za-z0-9._-]{20,}/gi,
];

export function containsSecret(text) {
  const s = String(text == null ? '' : text);
  return SECRET_PATTERNS.some(p => {
    p.lastIndex = 0;
    return p.test(s);
  });
}

export function filterSecrets(text) {
  let s = String(text == null ? '' : text);
  for (const p of SECRET_PATTERNS) {
    p.lastIndex = 0;
    s = s.replace(p, '[REDACTED]');
  }
  return s;
}

export const redactSecrets = filterSecrets;
export const redactSecret = filterSecrets;

function _storage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch (_) {}
  try {
    if (typeof window !== 'undefined' && window.localStorage) return window.localStorage;
  } catch (_) {}
  return null;
}

function _isSensitiveKey(key) {
  return SENSITIVE_KEY_NAMES.has(
    String(key || '')
      .toLowerCase()
      .replace(/-/g, '')
  );
}

export function redactValue(value, depth = 0) {
  if (depth > 8) return value;
  if (typeof value === 'string') return filterSecrets(value);
  if (Array.isArray(value)) return value.map(v => redactValue(v, depth + 1));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (_isSensitiveKey(k)) continue; // omit sensitive fields entirely
      out[k] = redactValue(v, depth + 1);
    }
    return out;
  }
  return value;
}

export function sanitizeTrace(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return null;
  const step = entry.step == null ? '' : String(entry.step);
  const out = {
    step: filterSecrets(step),
    ts: Number.isFinite(entry.ts) ? entry.ts : Date.now(),
  };
  if (entry.tool != null) out.tool = filterSecrets(String(entry.tool));
  if (entry.result != null) out.result = filterSecrets(String(entry.result)).slice(0, 500);
  if (typeof entry.ok === 'boolean') out.ok = entry.ok;
  if (entry.args != null) out.args = redactValue(entry.args);
  // preserve a few safe metadata fields if present
  if (entry.model != null) out.model = filterSecrets(String(entry.model));
  if (entry.sessionId != null) out.sessionId = filterSecrets(String(entry.sessionId));
  return out;
}

export const sanitizeAgentTrace = sanitizeTrace;

function _isValidTrace(t) {
  return !!t && typeof t === 'object' && !Array.isArray(t);
}

function _applyRetention(list, now = Date.now()) {
  const cutoff = now - MAX_TRACE_AGE_MS;
  const filtered = list
    .filter(_isValidTrace)
    .map(sanitizeTrace)
    .filter(Boolean)
    .filter(t => !Number.isFinite(t.ts) || t.ts >= cutoff);
  if (filtered.length <= MAX_AGENT_TRACES) return filtered;
  return filtered.slice(filtered.length - MAX_AGENT_TRACES);
}

export function loadAgentTraces() {
  const ls = _storage();
  if (!ls) return [];
  for (const key of CANDIDATE_KEYS) {
    try {
      const raw = ls.getItem(key);
      if (raw == null) continue;
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (_) {
        continue; // try next key / corrupt -> skip
      }
      if (!Array.isArray(parsed)) return []; // old/wrong format -> empty
      const cleaned = _applyRetention(parsed);
      // persist cleaned (best effort) to primary key
      try {
        ls.setItem(PRIMARY_KEY, JSON.stringify(cleaned));
      } catch (_) {}
      return cleaned;
    } catch (_) {
      return [];
    }
  }
  return [];
}

export const loadTraces = loadAgentTraces;
export const loadAgentTrace = loadAgentTraces;
export const readAgentTraces = loadAgentTraces;

export function saveAgentTraces(traces) {
  const ls = _storage();
  const cleaned = _applyRetention(Array.isArray(traces) ? traces : []);
  if (ls) {
    try {
      const payload = JSON.stringify(cleaned);
      ls.setItem(PRIMARY_KEY, payload);
      for (const key of CANDIDATE_KEYS) {
        try {
          ls.setItem(key, payload);
        } catch (_) {}
      }
    } catch (_) {}
  }
  return cleaned;
}

export const saveTraces = saveAgentTraces;
export const saveAgentTrace = saveAgentTraces;
export const persistAgentTraces = saveAgentTraces;

export function pushAgentTrace(entry) {
  const traces = loadAgentTraces();
  const cleaned = sanitizeTrace(entry);
  if (cleaned) traces.push(cleaned);
  return saveAgentTraces(traces);
}

export const addAgentTrace = pushAgentTrace;
export const appendAgentTrace = pushAgentTrace;
export const recordAgentTrace = pushAgentTrace;

export function clearAgentTraces() {
  const ls = _storage();
  if (ls) {
    for (const key of CANDIDATE_KEYS) {
      try {
        ls.removeItem(key);
      } catch (_) {}
    }
  }
  return [];
}

export const clearTraces = clearAgentTraces;
export const clearAgentTrace = clearAgentTraces;

const api = {
  STORAGE_KEY,
  AGENT_TRACE_KEY,
  MAX_AGENT_TRACES,
  MAX_TRACES,
  AGENT_TRACE_LIMIT,
  MAX_TRACE_COUNT,
  MAX_AGENT_TRACE_COUNT,
  RETENTION_CAP,
  MAX_TRACE_AGE_MS,
  AGENT_TRACE_MAX_AGE_MS,
  SENSITIVE_KEYS: SENSITIVE_KEY_NAMES,
  containsSecret,
  filterSecrets,
  redactSecrets,
  redactSecret,
  redactValue,
  sanitizeTrace,
  sanitizeAgentTrace,
  loadAgentTraces,
  loadTraces,
  loadAgentTrace,
  readAgentTraces,
  saveAgentTraces,
  saveTraces,
  saveAgentTrace,
  persistAgentTraces,
  pushAgentTrace,
  addAgentTrace,
  appendAgentTrace,
  recordAgentTrace,
  clearAgentTraces,
  clearTraces,
  clearAgentTrace,
};

export default api;
