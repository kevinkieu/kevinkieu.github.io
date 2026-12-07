/* ==========================================================================
   Jarvis AI - Message Search (Phase 0)
   Lightweight inverted index cho tin nhắn (không phụ thuộc lib ngoài).
   Bước đệm trước khi chuyển sang SQLite FTS5 (Phase 1).
   ========================================================================== */

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export class MessageIndex {
  constructor() {
    this.docs = new Map(); // id -> { id, text, tokens }
    this.inverted = new Map(); // token -> Set<docId>
    this.docCount = 0;
  }

  add(id, text) {
    if (this.docs.has(id)) this.remove(id);
    const tokens = tokenize(text);
    this.docs.set(id, { id, text: String(text || ''), tokens });
    for (const t of tokens) {
      if (!this.inverted.has(t)) this.inverted.set(t, new Set());
      this.inverted.get(t).add(id);
    }
    this.docCount = this.docs.size;
    return this;
  }

  remove(id) {
    const doc = this.docs.get(id);
    if (!doc) return this;
    for (const t of doc.tokens) {
      const set = this.inverted.get(t);
      if (set) {
        set.delete(id);
        if (set.size === 0) this.inverted.delete(t);
      }
    }
    this.docs.delete(id);
    this.docCount = this.docs.size;
    return this;
  }

  clear() {
    this.docs.clear();
    this.inverted.clear();
    this.docCount = 0;
    return this;
  }

  /** Tìm kiếm AND/OR đơn giản: trả về docId có điểm cao nhất. */
  search(query, { limit = 50, mode = 'and' } = {}) {
    const qTokens = [...new Set(tokenize(query))];
    if (qTokens.length === 0) return [];
    // Candidate sets
    const sets = qTokens.map(t => this.inverted.get(t) || new Set());
    let candidates;
    if (mode === 'and') {
      candidates = new Set(sets[0]);
      for (let i = 1; i < sets.length; i++) {
        const s = sets[i];
        for (const id of [...candidates]) if (!s.has(id)) candidates.delete(id);
      }
    } else {
      candidates = new Set();
      for (const s of sets) for (const id of s) candidates.add(id);
    }
    // Score: số token khớp + tần suất
    const scored = [];
    for (const id of candidates) {
      const doc = this.docs.get(id);
      if (!doc) continue;
      let score = 0;
      for (const t of qTokens) {
        const freq = doc.tokens.filter(x => x === t).length;
        if (freq > 0) score += 1 + Math.log(1 + freq);
      }
      scored.push({ id, score, text: doc.text });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit);
  }

  highlight(text, query) {
    const qTokens = new Set(tokenize(query));
    if (qTokens.size === 0) return String(text || '');
    const re = new RegExp(
      '(' + [...qTokens].map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')',
      'gi'
    );
    return String(text || '').replace(re, '<mark>$1</mark>');
  }

  toJSON() {
    return { docs: [...this.docs.values()], docCount: this.docCount };
  }

  static fromJSON(json) {
    const idx = new MessageIndex();
    if (json && Array.isArray(json.docs)) {
      for (const d of json.docs) idx.add(d.id, d.text);
    }
    return idx;
  }
}

// Window export (backward compat)
if (typeof window !== 'undefined') {
  window.MessageIndex = MessageIndex;
  window.createMessageIndex = () => new MessageIndex();
}

export default MessageIndex;
