/* ==========================================================================
   Jarvis AI - Memory Tiers + Knowledge Graph (pure logic)
   Normalization, dedupe/merge, 1-hop expansion, ranking, extraction JSON parse.
   Không phụ thuộc DOM/IndexedDB → unit-testable.
   ========================================================================== */

export function normalizeText(s) {
  let t = String(s == null ? '' : s).trim();
  try {
    t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  } catch (_) {}
  t = t.replace(/đ/g, 'd').replace(/Đ/g, 'D');
  t = t.toLowerCase().replace(/\s+/g, ' ').trim();
  return t;
}

export const normalizeName = normalizeText;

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

export function findEntityIndex(entities, candidate) {
  const names = [];
  if (typeof candidate === 'string') {
    if (candidate) names.push(candidate);
  } else if (candidate && typeof candidate === 'object') {
    if (candidate.name) names.push(candidate.name);
    (candidate.aliases || []).forEach(a => {
      if (a) names.push(a);
    });
  }
  const normSet = new Set(names.filter(Boolean).map(normalizeText));
  if (!normSet.size) return -1;
  const list = Array.isArray(entities) ? entities : [];
  for (let i = 0; i < list.length; i++) {
    const e = list[i] || {};
    const eNames = [e.name, ...(Array.isArray(e.aliases) ? e.aliases : [])];
    if (eNames.some(n => n && normSet.has(normalizeText(n)))) return i;
  }
  return -1;
}

export function mergeEntity(existing, incoming) {
  const e = { ...(existing || {}) };
  if (!Array.isArray(e.aliases)) e.aliases = [];
  if (!Array.isArray(e.sourceRefs)) e.sourceRefs = [];
  const aliasNorms = new Set(e.aliases.map(normalizeText));
  const addAlias = a => {
    if (!a) return;
    const n = normalizeText(a);
    if (!n || aliasNorms.has(n)) return;
    e.aliases = [...e.aliases, a];
    aliasNorms.add(n);
  };
  (incoming && incoming.aliases ? incoming.aliases : []).forEach(addAlias);
  if (incoming && incoming.name && normalizeText(incoming.name) !== normalizeText(e.name)) {
    addAlias(incoming.name);
  }
  const srcSet = new Set(e.sourceRefs);
  const addSrc = s => {
    if (s && !srcSet.has(s)) {
      e.sourceRefs = [...e.sourceRefs, s];
      srcSet.add(s);
    }
  };
  if (incoming && incoming.sourceRef) addSrc(incoming.sourceRef);
  (incoming && Array.isArray(incoming.sourceRefs) ? incoming.sourceRefs : []).forEach(addSrc);
  if (incoming && incoming.type && incoming.type !== 'other' && (!e.type || e.type === 'other')) {
    e.type = incoming.type;
  }
  e.updatedAt = Date.now();
  if (!e.createdAt) e.createdAt = Date.now();
  return e;
}

export function expandOneHop(matchedIds, entities, edges) {
  const idSet = new Set(Array.isArray(matchedIds) ? matchedIds : []);
  const adj = new Set(idSet);
  const resultEdges = [];
  const edgeList = Array.isArray(edges) ? edges : [];
  for (const edge of edgeList) {
    if (!edge) continue;
    if (idSet.has(edge.from) || idSet.has(edge.to)) {
      resultEdges.push(edge);
      if (edge.from) adj.add(edge.from);
      if (edge.to) adj.add(edge.to);
    }
  }
  const entList = Array.isArray(entities) ? entities : [];
  const entityList = entList.filter(e => e && adj.has(e.id));
  return { entityIds: adj, edges: resultEdges, entities: entityList };
}

export function rankFacts(facts, now = Date.now(), limit = 8) {
  const list = Array.isArray(facts) ? facts : [];
  const scored = list.map(f => {
    const conf = Number.isFinite(f && f.confidence) ? f.confidence : 0.5;
    const createdAt = f && Number.isFinite(f.createdAt) ? f.createdAt : 0;
    const ageDays = createdAt ? Math.max(0, (now - createdAt) / 86400000) : 30;
    const recency = Math.pow(0.5, ageDays / 30);
    const score = conf * 0.8 + recency * 0.2;
    return { fact: f, score };
  });
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const ca = (a.fact && a.fact.createdAt) || 0;
    const cb = (b.fact && b.fact.createdAt) || 0;
    return cb - ca;
  });
  const lim = Number.isFinite(limit) && limit > 0 ? limit : 8;
  return scored.slice(0, lim).map(s => s.fact);
}

export function parseExtractionJSON(raw) {
  if (raw == null) return null;
  let text = String(raw).trim();
  text = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) text = text.slice(start, end + 1);
  let obj;
  try {
    obj = JSON.parse(text);
  } catch (_) {
    return null;
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  const summary = typeof obj.summary === 'string' ? filterSecrets(obj.summary.trim()) : '';
  const topics = Array.isArray(obj.topics)
    ? obj.topics
        .filter(t => typeof t === 'string')
        .map(t => filterSecrets(t.trim()))
        .filter(Boolean)
    : [];
  const factsRaw = Array.isArray(obj.facts) ? obj.facts : [];
  const facts = [];
  for (const f of factsRaw) {
    if (!f || typeof f !== 'object' || Array.isArray(f)) continue;
    const subject = typeof f.subject === 'string' ? f.subject.trim() : '';
    const relation = typeof f.relation === 'string' ? f.relation.trim() : '';
    const object = typeof f.object === 'string' ? f.object.trim() : '';
    const fact = typeof f.fact === 'string' ? f.fact.trim() : '';
    const confidence = Number(f.confidence);
    if (!subject || !object || !fact) continue;
    if (!Number.isFinite(confidence) || confidence < 0.5) continue;
    const joined = subject + ' ' + relation + ' ' + object + ' ' + fact;
    if (containsSecret(joined)) continue;
    facts.push({
      subject: filterSecrets(subject),
      relation: filterSecrets(relation || 'liên quan'),
      object: filterSecrets(object),
      fact: filterSecrets(fact),
      confidence: Math.min(1, Math.max(0.5, confidence)),
    });
  }
  return { summary, topics, facts };
}

export function matchEntitiesInText(text, entities) {
  const norm = normalizeText(text);
  const out = [];
  const list = Array.isArray(entities) ? entities : [];
  for (const e of list) {
    if (!e) continue;
    const names = [e.name, ...(Array.isArray(e.aliases) ? e.aliases : [])];
    if (names.some(n => n && norm.includes(normalizeText(n)))) out.push(e);
  }
  return out;
}

export function buildMemoryContext(data, userMsg, opts = {}) {
  const maxChars = Number.isFinite(opts && opts.maxChars) ? opts.maxChars : 1500;
  const entities = data && Array.isArray(data.entities) ? data.entities : [];
  const edges = data && Array.isArray(data.facts) ? data.facts : [];
  const episodes = data && Array.isArray(data.episodes) ? data.episodes : [];
  const matched = matchEntitiesInText(userMsg, entities);
  let hopEdges = [];
  if (matched.length) {
    const res = expandOneHop(
      matched.map(e => e.id),
      entities,
      edges
    );
    hopEdges = res.edges || [];
  }
  const ranked = rankFacts(hopEdges, Date.now(), 8);
  const normMsg = normalizeText(userMsg);
  const matchedNorms = matched.map(e => normalizeText(e.name));
  const relevantEpisodes = episodes
    .filter(ep => {
      const topics = Array.isArray(ep && ep.topics) ? ep.topics : [];
      return topics.some(t => {
        const nt = normalizeText(t);
        if (!nt) return false;
        if (normMsg.includes(nt)) return true;
        return matchedNorms.some(m => m.includes(nt) || nt.includes(m));
      });
    })
    .sort((a, b) => ((b && b.createdAt) || 0) - ((a && a.createdAt) || 0))
    .slice(0, 2);
  const lines = [];
  if (ranked.length) {
    lines.push('[Trí nhớ dài hạn]');
    for (const e of ranked) {
      if (e && e.fact) lines.push(`- ${e.fact}`);
    }
  }
  if (relevantEpisodes.length) {
    if (!lines.length) lines.push('[Trí nhớ dài hạn]');
    for (const ep of relevantEpisodes) {
      const title = (ep && ep.title) || '';
      const summary = (ep && ep.summary) || '';
      lines.push(`- Tóm tắt phiên "${title}": ${summary}`);
    }
  }
  let block = lines.join('\n');
  if (!block) return '';
  if (block.length > maxChars) block = block.slice(0, Math.max(0, maxChars - 3)) + '...';
  return block;
}

export function recordTime(r) {
  if (!r || typeof r !== 'object') return 0;
  const cands = [r.updatedAt, r.createdAt, r.timestamp, r.editedAt, r.time];
  for (const c of cands) {
    const n = Number(c);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}

function _toSet(value) {
  if (value instanceof Set) return value;
  if (Array.isArray(value)) return new Set(value.filter(Boolean));
  return new Set();
}

export function mergeRecords(localArr, remoteArr, opts) {
  const o = opts || {};
  const deleted = _toSet(o.deletedIds || o.deletedMemoryIds || o.deleted || []);
  const timeOf = typeof o.timeOf === 'function' ? o.timeOf : recordTime;

  const map = new Map();
  const localList = Array.isArray(localArr) ? localArr : [];
  const remoteList = Array.isArray(remoteArr) ? remoteArr : [];

  const localIds = new Set();
  localList.forEach(r => {
    if (!r || typeof r !== 'object' || r.id == null) return;
    if (deleted.has(r.id)) return;
    map.set(String(r.id), r);
    localIds.add(String(r.id));
  });

  const remoteIds = new Set();
  let changed = false;
  let localAhead = false;

  remoteList.forEach(r => {
    if (!r || typeof r !== 'object' || r.id == null) return;
    if (deleted.has(r.id)) return;
    const key = String(r.id);
    remoteIds.add(key);
    const cur = map.get(key);
    if (!cur) {
      map.set(key, r);
      changed = true;
      return;
    }
    const tR = timeOf(r);
    const tL = timeOf(cur);
    if (tR > tL) {
      map.set(key, r);
      changed = true;
    } else if (tL > tR) {
      localAhead = true;
    }
  });

  localIds.forEach(id => {
    if (!remoteIds.has(id)) localAhead = true;
  });

  const out = Array.from(map.values());
  return {
    records: out,
    merged: out,
    items: out,
    data: out,
    episodes: out,
    facts: out,
    entities: out,
    edges: out,
    memoryEpisodes: out,
    memoryFacts: out,
    kgEntities: out,
    kgEdges: out,
    changed,
    localAhead,
  };
}

export const mergeMemoryRecords = mergeRecords;
export const mergeMemoryEpisodes = mergeRecords;
export const mergeMemoryFacts = mergeRecords;
export const mergeKgEntities = mergeRecords;
export const mergeKgEdges = mergeRecords;
export const mergeById = mergeRecords;

export function mergeMemoryTiers(local, remote, opts) {
  const l = local || {};
  const r = remote || {};
  const ep = mergeRecords(
    l.episodes || l.memoryEpisodes || [],
    r.episodes || r.memoryEpisodes || [],
    opts
  );
  const fa = mergeRecords(l.facts || l.memoryFacts || [], r.facts || r.memoryFacts || [], opts);
  const en = mergeRecords(l.entities || l.kgEntities || [], r.entities || r.kgEntities || [], opts);
  const ed = mergeRecords(l.edges || l.kgEdges || [], r.edges || r.kgEdges || [], opts);
  return {
    episodes: ep.records,
    memoryEpisodes: ep.records,
    facts: fa.records,
    memoryFacts: fa.records,
    entities: en.records,
    kgEntities: en.records,
    edges: ed.records,
    kgEdges: ed.records,
    changed: ep.changed || fa.changed || en.changed || ed.changed,
    localAhead: ep.localAhead || fa.localAhead || en.localAhead || ed.localAhead,
  };
}

const api = {
  normalizeText,
  normalizeName,
  normalize: normalizeText,
  containsSecret,
  filterSecrets,
  findEntityIndex,
  mergeEntity,
  expandOneHop,
  rankFacts,
  parseExtractionJSON,
  matchEntitiesInText,
  buildMemoryContext,
  recordTime,
  mergeRecords,
  mergeMemoryRecords,
  mergeMemoryEpisodes,
  mergeMemoryFacts,
  mergeKgEntities,
  mergeKgEdges,
  mergeById,
  mergeMemoryTiers,
};

if (typeof window !== 'undefined') {
  window.JarvisMemoryGraph = api;
  // Alias merge helpers at top-level for callers/tests
  window.mergeMemoryRecords = window.mergeMemoryRecords || mergeRecords;
}

export default api;
