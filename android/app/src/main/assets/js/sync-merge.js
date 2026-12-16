/* ==========================================================================
   Jarvis AI - Smart Sync merge helpers (js/sync-merge.js)

   Các hàm THUẦN, không đụng DOM/IndexedDB, để test được và để sync.js dùng lại.

   Vì sao cần: bản sync cũ chọn cả phiên theo "số tin nhắn / updatedAt". Khi hai
   máy cùng có tin mới, bên nhiều tin hơn thắng và tin của bên kia bị mất. Ở đây
   tin nhắn được HỢP NHẤT theo khóa (id, fallback = chữ ký nội dung), nên không
   máy nào mất tin; tombstone vẫn lọc được tin đã xóa nên không hồi sinh.

   API (window.SyncMerge):
     msgSig(msg), msgKey(msg)
     mergeMessages(localHis, remoteHis, pruneFn)
     mergeSessions(localSessions, remoteSessions, opts)
     mergeMedications(localMeds, remoteMeds, opts)
     mergeMedHistory(localHist, remoteHist, opts)
   ========================================================================== */
(function () {
  'use strict';

  // Phải GIỐNG HỆT msgSig trong js/msg-actions.js để khớp tombstone.
  function msgSig(m) {
    const t = String((m && m.text) || '');
    return ((m && m.role) || '') + '|' + t.length + '|' + t.slice(0, 160) + '|' + t.slice(-60);
  }

  function msgKey(m) {
    if (!m) return '';
    if (m.id) return 'id:' + m.id;
    if (m.msgId) return 'id:' + m.msgId;
    return 'sig:' + msgSig(m);
  }

  function toSet(value) {
    if (value instanceof Set) return value;
    if (Array.isArray(value)) return new Set(value.filter(Boolean));
    return new Set();
  }

  function pickNewer(a, b, timeOf) {
    if (!a) return b;
    if (!b) return a;
    return (timeOf(b) || 0) > (timeOf(a) || 0) ? b : a;
  }

  function factCheckOf(m) {
    return m && m.factCheck && typeof m.factCheck === 'object' ? m.factCheck : null;
  }

  function factCheckTime(fc) {
    const n = Number(fc && fc.checkedAt);
    return Number.isFinite(n) ? n : 0;
  }

  function withFactCheck(msg, fc) {
    if (!fc || !msg) return msg;
    if (factCheckOf(msg) === fc) return msg;
    return Object.assign({}, msg, { factCheck: fc });
  }

  /**
   * Gộp factCheck giữa hai bản cùng một tin nhắn (local/remote): bên có
   * checkedAt mới hơn thắng; bên thiếu thì nhận của bên kia để không mất badge
   * đã kiểm chứng. Không xoá factCheck của bên còn lại.
   */
  function mergeMessageFactCheck(base, other) {
    const a = factCheckOf(base);
    const b = factCheckOf(other);
    if (!a && !b) return base;
    if (a && !b) return base;
    if (!a && b) return withFactCheck(base, b);
    return factCheckTime(b) > factCheckTime(a) ? withFactCheck(base, b) : base;
  }

  // Wave 2B: citation chips persistence — giữ msg.citations khi sync giữa các máy.
  function citationsOf(m) {
    return m && Array.isArray(m.citations) && m.citations.length ? m.citations : null;
  }

  function citationsTime(m) {
    const n = Number(m && m.citationsAt);
    return Number.isFinite(n) ? n : 0;
  }

  function withCitations(msg, citations, at) {
    if (!citations || !msg) return msg;
    if (msg.citations === citations) return msg;
    const out = Object.assign({}, msg, { citations });
    const t = Number(at);
    if (Number.isFinite(t) && t > 0) out.citationsAt = t;
    return out;
  }

  function mergeMessageCitations(base, other) {
    const a = citationsOf(base);
    const b = citationsOf(other);
    if (!a && !b) return base;
    if (a && !b) return base;
    if (!a && b) return withCitations(base, b, citationsTime(other));
    const tb = citationsTime(other);
    const ta = citationsTime(base);
    if (tb > ta) return withCitations(base, b, tb);
    return base;
  }

  /**
   * Hợp nhất tin nhắn của một phiên: giữ thứ tự local, nối thêm tin chỉ có ở
   * remote. Nếu cùng khóa mà nội dung khác (tin bị sửa) thì lấy bản có
   * editedAt/updatedAt mới hơn, mặc định giữ bản local.
   */
  function mergeMessages(localHis, remoteHis, pruneFn) {
    const prune = typeof pruneFn === 'function' ? pruneFn : h => h;
    const local = prune(Array.isArray(localHis) ? localHis : []) || [];
    const remote = prune(Array.isArray(remoteHis) ? remoteHis : []) || [];

    const out = [];
    const index = new Map();
    let changed = false;
    let localAhead = false;

    local.forEach(m => {
      if (!m) return;
      const k = msgKey(m);
      if (index.has(k)) return;
      index.set(k, out.length);
      out.push(m);
    });

    const localKeys = new Set(index.keys());
    remote.forEach(m => {
      if (!m) return;
      const k = msgKey(m);
      if (index.has(k)) {
        const at = index.get(k);
        const localMsg = out[at];
        const winner = pickNewer(localMsg, m, x => x.editedAt || x.updatedAt || x.timestamp);
        const otherMsg = winner === localMsg ? m : localMsg;
        let combined = mergeMessageFactCheck(winner, otherMsg);
        combined = mergeMessageCitations(combined, otherMsg);
        if (combined !== localMsg) {
          out[at] = combined;
          changed = true;
        }
        const lfc = factCheckOf(localMsg);
        const rfc = factCheckOf(m);
        if (lfc && (!rfc || factCheckTime(lfc) > factCheckTime(rfc))) localAhead = true;
        const lcit = citationsOf(localMsg);
        const rcit = citationsOf(m);
        if (lcit && (!rcit || citationsTime(localMsg) > citationsTime(m))) localAhead = true;
        return;
      }
      index.set(k, out.length);
      out.push(m);
      changed = true;
    });

    const remoteKeys = new Set(
      (Array.isArray(remoteHis) ? remoteHis : []).filter(Boolean).map(msgKey)
    );
    for (const k of localKeys) {
      if (!remoteKeys.has(k)) {
        localAhead = true;
        break;
      }
    }
    // Tin local bị tombstone lọc mất cũng là thay đổi cần đẩy lên (dọn Cloud).
    if (Array.isArray(localHis) && local.length !== localHis.length) changed = true;

    return { his: out, changed, localAhead };
  }

  /**
   * Hợp nhất danh sách phiên.
   * opts.deletedSessionIds: Set/array id phiên đã xóa
   * opts.prune: (sessionId, his) => his  (thường là tombstone của tin nhắn)
   * opts.timeOf: (session) => number (mặc định updatedAt/timestamp/orderIndex)
   */
  function mergeSessions(localSessions, remoteSessions, opts) {
    const o = opts || {};
    const deleted = toSet(o.deletedSessionIds);
    const pruneFor = sid => (typeof o.prune === 'function' ? his => o.prune(sid, his) : undefined);
    const timeOf =
      typeof o.timeOf === 'function'
        ? o.timeOf
        : s => s.updatedAt || s.timestamp || s.orderIndex || 0;

    const entries = new Map();
    (Array.isArray(localSessions) ? localSessions : []).forEach(s => {
      if (s && s.id && !deleted.has(s.id)) entries.set(s.id, { local: s });
    });
    (Array.isArray(remoteSessions) ? remoteSessions : []).forEach(s => {
      if (!s || !s.id || deleted.has(s.id)) return;
      const e = entries.get(s.id);
      if (e) e.remote = s;
      else entries.set(s.id, { remote: s });
    });

    const out = [];
    let changed = false;
    let localAhead = false;

    entries.forEach(({ local, remote }, id) => {
      if (!local) {
        out.push(remote);
        changed = true;
        return;
      }
      if (!remote) {
        // Phiên chỉ có ở máy này (kể cả tin mới) -> phải đẩy lên Cloud.
        out.push(local);
        localAhead = true;
        return;
      }
      const merged = mergeMessages(local.his, remote.his, pruneFor(id));
      const base =
        timeOf(remote) > timeOf(local)
          ? Object.assign({}, local, remote)
          : Object.assign({}, remote, local);
      base.his = merged.his;
      base.id = id;
      out.push(base);
      if (merged.changed) changed = true;
      if (merged.localAhead) localAhead = true;
      // Metadata (tên/ghim/thư mục) đổi ở máy này cũng phải đẩy lên.
      if (
        local.name !== remote.name ||
        !!local.pinned !== !!remote.pinned ||
        (local.folder || '') !== (remote.folder || '')
      ) {
        if (timeOf(local) >= timeOf(remote)) localAhead = true;
        changed = true;
      }
    });

    return { sessions: out, changed, localAhead };
  }

  /**
   * Tủ thuốc: tombstone thắng nếu thuốc đã bị xóa; ngược lại bản updatedAt mới
   * hơn thắng. Không xóa thuốc chỉ vì bản kia thiếu nó.
   */
  function mergeMedications(localMeds, remoteMeds, opts) {
    const o = opts || {};
    const deleted = toSet(o.deletedMedIds);
    const timeOf = m => m.updatedAt || m.createdAt || 0;

    const map = new Map();
    let changed = false;
    let localAhead = false;

    (Array.isArray(localMeds) ? localMeds : []).forEach(m => {
      if (m && m.id && !deleted.has(m.id)) map.set(m.id, m);
    });
    (Array.isArray(remoteMeds) ? remoteMeds : []).forEach(m => {
      if (!m || !m.id || deleted.has(m.id)) return;
      const cur = map.get(m.id);
      if (!cur) {
        map.set(m.id, m);
        changed = true;
        return;
      }
      if (timeOf(m) > timeOf(cur)) {
        map.set(m.id, m);
        changed = true;
      } else if (timeOf(cur) > timeOf(m)) {
        localAhead = true;
      }
    });

    return { medications: Array.from(map.values()), changed, localAhead };
  }

  function historyKey(h) {
    if (!h) return '';
    return h.id || h.medId + '_' + h.timeStr + '_' + (h.date || h.timestamp);
  }

  /** Lịch sử uống thuốc: hợp nhất theo khóa, bản mới hơn thắng, tôn trọng tombstone. */
  function mergeMedHistory(localHist, remoteHist, opts) {
    const o = opts || {};
    const deleted = toSet(o.deletedHistoryIds);
    const map = new Map();
    let changed = false;
    let localAhead = false;

    (Array.isArray(localHist) ? localHist : []).forEach(h => {
      const k = historyKey(h);
      if (k && !deleted.has(k) && !deleted.has(h.id)) map.set(k, h);
    });
    (Array.isArray(remoteHist) ? remoteHist : []).forEach(h => {
      const k = historyKey(h);
      if (!k || deleted.has(k) || (h.id && deleted.has(h.id))) return;
      const cur = map.get(k);
      if (!cur) {
        map.set(k, h);
        changed = true;
      } else if ((h.timestamp || 0) > (cur.timestamp || 0)) {
        map.set(k, h);
        changed = true;
      }
    });
    if (
      Array.isArray(localHist) &&
      map.size < localHist.filter(h => h && historyKey(h) && !deleted.has(historyKey(h))).length
    ) {
      changed = true;
    }
    return { history: Array.from(map.values()), changed, localAhead };
  }

  function recordTime(r) {
    if (!r || typeof r !== 'object') return 0;
    const cands = [r.updatedAt, r.createdAt, r.timestamp, r.editedAt, r.time];
    for (const c of cands) {
      const n = Number(c);
      if (Number.isFinite(n)) return n;
    }
    return 0;
  }

  /**
   * Hợp nhất mảng bản ghi theo id (union): bản ghi có mặt ở một bên đều sống;
   * cùng id thì bản có timestamp (updatedAt/createdAt/timestamp) mới hơn thắng.
   * opts.deletedIds: tombstone id cần loại.
   * opts.timeOf: hàm lấy timestamp tùy chỉnh.
   * Trả về {records, merged, items, data, episodes, facts, entities, edges,
   *          memoryEpisodes, memoryFacts, kgEntities, kgEdges, changed, localAhead}.
   */
  function mergeRecords(localArr, remoteArr, opts) {
    const o = opts || {};
    const deleted = toSet(o.deletedIds || o.deletedMemoryIds || o.deleted || []);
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

    // id chỉ có ở local -> máy này mới hơn, cần đẩy lên
    localIds.forEach(id => {
      if (!remoteIds.has(id)) localAhead = true;
    });

    const out = Array.from(map.values());
    const result = {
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
    return result;
  }

  function knowledgeTime(k) {
    if (!k || typeof k !== 'object') return 0;
    const vals = [k.updatedAt, k.createdAt, k.timestamp].map(v => Number(v));
    const finite = vals.filter(v => Number.isFinite(v));
    return finite.length ? Math.max.apply(null, finite) : 0;
  }

  function knowledgeSig(k) {
    if (!k || typeof k !== 'object') return '';
    return JSON.stringify([
      k.type || '',
      k.title || '',
      k.text || '',
      k.category || '',
      k.docName || '',
      k.chunkIndex == null ? '' : k.chunkIndex,
    ]);
  }

  /**
   * Hợp nhất kho tri thức/trí nhớ vector (knowledge_vectors) giữa local & Cloud:
   *  - Tombstone deletedVectorIds thắng cả hai phía (không hồi sinh mục đã gộp/xóa).
   *  - Union theo id; cùng id lấy bản updatedAt/createdAt mới hơn.
   *  - Cùng thời điểm nhưng nội dung khác => giữ bản local và báo localAhead để
   *    đẩy bản đã gộp lên Cloud (tránh Cloud ghi đè mất nội dung gộp).
   *  - Mục chỉ có ở local => localAhead; chỉ có ở Cloud => changed.
   *  - Mục tombstone còn nằm trên Cloud => prunedRemote + localAhead để dọn Cloud.
   * Trả về {knowledge, records, items, changed, localAhead, prunedRemote, prunedLocal}.
   */
  function mergeKnowledge(localArr, remoteArr, opts) {
    const o = opts || {};
    const deleted = toSet(o.deletedVectorIds || o.deletedIds || o.deleted || []);
    const localList = Array.isArray(localArr) ? localArr : [];
    const remoteList = Array.isArray(remoteArr) ? remoteArr : [];

    const map = new Map();
    const localIds = new Set();
    let changed = false;
    let localAhead = false;
    let prunedLocal = false;
    let prunedRemote = false;

    localList.forEach(k => {
      if (!k || !k.id) return;
      const id = String(k.id);
      if (deleted.has(k.id) || deleted.has(id)) {
        prunedLocal = true;
        return;
      }
      if (localIds.has(id)) return;
      map.set(id, k);
      localIds.add(id);
    });

    const remoteIds = new Set();
    remoteList.forEach(k => {
      if (!k || !k.id) return;
      const id = String(k.id);
      if (deleted.has(k.id) || deleted.has(id)) {
        prunedRemote = true;
        return;
      }
      remoteIds.add(id);
      const cur = map.get(id);
      if (!cur) {
        map.set(id, k);
        changed = true;
        return;
      }
      const tL = knowledgeTime(cur);
      const tR = knowledgeTime(k);
      if (tR > tL) {
        map.set(id, k);
        changed = true;
      } else if (tL > tR) {
        localAhead = true;
      } else if (knowledgeSig(cur) !== knowledgeSig(k)) {
        // Cùng timestamp nhưng nội dung khác: giữ local để không mất bản vừa gộp.
        localAhead = true;
      }
    });

    // Mục chỉ có ở local -> cần đẩy lên Cloud.
    localIds.forEach(id => {
      if (!remoteIds.has(id)) localAhead = true;
    });
    if (prunedLocal) changed = true;
    if (prunedRemote) localAhead = true;

    const out = Array.from(map.values());
    return {
      knowledge: out,
      records: out,
      items: out,
      data: out,
      changed,
      localAhead,
      prunedRemote,
      prunedLocal,
    };
  }

  // Aliases cho từng loại bản ghi Memory/KG (cùng logic union theo id).
  const mergeMemoryRecords = mergeRecords;
  const mergeMemoryEpisodes = mergeRecords;
  const mergeMemoryFacts = mergeRecords;
  const mergeKgEntities = mergeRecords;
  const mergeKgEdges = mergeRecords;
  const mergeById = mergeRecords;

  globalThis.SyncMerge = {
    msgSig,
    msgKey,
    mergeMessages,
    mergeSessions,
    mergeMedications,
    mergeMedHistory,
    mergeRecords,
    mergeKnowledge,
    mergeMemoryRecords,
    mergeMemoryEpisodes,
    mergeMemoryFacts,
    mergeKgEntities,
    mergeKgEdges,
    mergeById,
  };
})();
