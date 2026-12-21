/* ==========================================================================
   Jarvis AI - Memory Store & Dedup (Wave C split: js/rag/memory-store.js)
   Trích từ js/rag.js: chuẩn hoá/so trùng trí nhớ, gộp mục trùng lặp (dùng
   js/rag/memory-dedup.js) và addMemoryItem tự gộp khi lưu. Classic IIFE
   expose window.JarvisRAGMemoryStore; js/rag.js inject getEmbedding,
   getAllVectorItems, saveVectorItem, deleteVectorItem, renderMemoryList qua
   configure() để hành vi giữ nguyên tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  /**
   * @typedef {Object} MemoryStoreDeps
   * @property {(text: string, options?: Object) => Promise<Array<number>|null>} getEmbedding
   * @property {(type?: string|null) => Promise<Array>} getAllVectorItems
   * @property {(item: Object) => Promise<*>} saveVectorItem
   * @property {(id: string) => Promise<*>} deleteVectorItem
   * @property {() => *} renderMemoryList
   */
  /** @type {MemoryStoreDeps} */
  let deps = {
    getEmbedding: async () => null,
    getAllVectorItems: async () => [],
    saveVectorItem: async () => {},
    deleteVectorItem: async () => {},
    renderMemoryList: () => {},
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  function getEmbedding(input, options) {
    return deps.getEmbedding(input, options);
  }
  function getAllVectorItems(type) {
    return deps.getAllVectorItems(type);
  }
  function saveVectorItem(item) {
    return deps.saveVectorItem(item);
  }
  function deleteVectorItem(id) {
    return deps.deleteVectorItem(id);
  }
  function renderMemoryList() {
    return deps.renderMemoryList();
  }

  // Chuẩn hoá text để so trùng: bỏ khác biệt hoa/thường, khoảng trắng và dấu câu
  function normalizeMemoryText(t) {
    return String(t || '')
      .toLowerCase()
      .normalize('NFC')
      .replace(/\s+/g, ' ')
      .replace(/[.,;:!?…"'“”‘’()\[\]{}]/g, '')
      .trim();
  }

  function getMemoryDedupApi() {
    return window.JarvisMemoryDedup || null;
  }

  // --- GỘP TRÍ NHỚ TRÙNG LẶP (KHÔNG GỌI MẠNG ĐỂ SO SÁNH) ---
  function memoryVectorOf(record) {
    if (!record || typeof record !== 'object') return null;
    const dedup = getMemoryDedupApi();
    if (dedup && typeof dedup.extractVector === 'function') {
      return dedup.extractVector(record);
    }
    return Array.isArray(record.vector) && record.vector.length ? record.vector : null;
  }

  function toPlainVector(vec) {
    if (!vec) return null;
    if (Array.isArray(vec)) return vec;
    const dedup = getMemoryDedupApi();
    if (dedup && typeof dedup.vectorToArray === 'function') {
      return dedup.vectorToArray(vec);
    }
    try {
      return Array.prototype.slice.call(vec).map(Number);
    } catch (_) {
      return null;
    }
  }

  async function reembedMergedMemory(mergedItem, members, fallbackVector, customApiKey) {
    const candidates = (Array.isArray(members) ? members : []).filter(Boolean);
    const mergedText = String(mergedItem.text || '').trim();
    const mergedTitle = String(mergedItem.title || '').trim();
    for (const c of candidates) {
      if (!c) continue;
      const text = String(c.text || c.content || c.title || '').trim();
      if (text !== mergedText) continue;
      if (String(c.title || '').trim() !== mergedTitle) continue;
      const reusable = toPlainVector(memoryVectorOf(c));
      if (reusable) return reusable;
    }
    try {
      return await getEmbedding(mergedItem.text, {
        taskType: 'RETRIEVAL_DOCUMENT',
        title: mergedItem.title || 'Ghi nhớ cá nhân',
        apiKey: customApiKey,
      });
    } catch (e) {
      console.warn('[Memory] Không thể nhúng lại nội dung đã gộp, giữ vector cũ:', e);
      const fromFallback = toPlainVector(fallbackVector);
      if (fromFallback) return fromFallback;
      for (const c of candidates) {
        const v = toPlainVector(memoryVectorOf(c));
        if (v) return v;
      }
      return null;
    }
  }

  /**
   * Tìm nhóm trí nhớ trùng nhau hiện có (dùng lại vector đã lưu, 0 request mạng).
   * Trả về mảng các cụm, mỗi cụm là mảng item >= 2 phần tử.
   */
  async function findDuplicateMemories() {
    const dedup = getMemoryDedupApi();
    if (!dedup) throw new Error('Mô-đun gộp trí nhớ chưa sẵn sàng.');
    const existing = await getAllVectorItems('memory');
    return dedup.findDuplicateClusters(existing || []);
  }

  /**
   * Gộp toàn bộ nhóm trí nhớ trùng đang lưu (do người dùng bấm nút).
   * Giữ bản cũ nhất làm gốc, gộp nội dung chi tiết, nhúng lại nếu nội dung đổi,
   * xóa các bản thừa qua deleteVectorItem để ghi tombstone chống hồi sinh khi sync.
   */
  async function mergeDuplicateMemories(opts = {}) {
    const dedup = getMemoryDedupApi();
    if (!dedup) throw new Error('Mô-đun gộp trí nhớ chưa sẵn sàng.');
    const existing = (await getAllVectorItems('memory')) || [];
    const clusters = dedup.findDuplicateClusters(existing);
    let removedCount = 0;
    const mergedIds = [];

    for (const cluster of clusters) {
      const keeper = cluster[0];
      const result = dedup.mergeMemoryRecords(cluster, {
        keeperId: keeper.id,
        now: Date.now(),
      });
      if (!result.item) continue;
      const merged = result.item;
      let fallback = null;
      for (const c of cluster) {
        const v = toPlainVector(memoryVectorOf(c));
        if (v) {
          fallback = v;
          break;
        }
      }
      merged.vector = await reembedMergedMemory(
        merged,
        result.members,
        fallback,
        opts.apiKey || null
      );
      if (!Array.isArray(merged.vector)) {
        const plain = toPlainVector(merged.vector) || fallback;
        if (plain) merged.vector = plain;
      }
      await saveVectorItem(merged);
      mergedIds.push(merged.id);
      for (const rid of result.removedIds) {
        await deleteVectorItem(rid);
        removedCount++;
      }
    }

    if (!opts.skipRender) await renderMemoryList();
    const remainingItems = opts.skipRender ? null : await getAllVectorItems('memory');
    return {
      groups: clusters.length,
      mergedCount: clusters.length,
      removedCount,
      mergedIds,
      remaining: remainingItems ? remainingItems.length : existing.length - removedCount,
      items: remainingItems || [],
    };
  }

  // --- KNOWLEDGE BASE: ADD PERSONAL MEMORY (SECOND BRAIN) ---
  // Tự gộp khi lưu: so vector + token nội dung (không gọi mạng để so sánh) với
  // trí nhớ hiện có; nếu trùng thì gộp nội dung chi tiết, cập nhật timestamp,
  // nhúng lại khi nội dung đổi. Trả về item kèm cờ deduped: true/false.
  async function addMemoryItem({ title, text, category = 'personal' }, customApiKey = null) {
    if (!text || !text.trim()) throw new Error('Nội dung không được để trống.');
    const cleanText = text.trim();
    const cleanTitle = (title || 'Ghi nhớ cá nhân').trim();
    const embedding = await getEmbedding(cleanText, {
      taskType: 'RETRIEVAL_DOCUMENT',
      title: cleanTitle,
      apiKey: customApiKey,
    });

    const dedup = getMemoryDedupApi();
    try {
      const existing = await getAllVectorItems('memory');
      if (dedup) {
        const candidate = {
          title: cleanTitle,
          text: cleanText,
          category: category || 'personal',
          vector: embedding,
        };
        let dup = null;
        let bestScore = -1;
        for (const it of existing || []) {
          if (!it || it.type !== 'memory') continue;
          const cmp = dedup.compareMemories(it, candidate);
          if (!cmp.duplicate) continue;
          const score = (cmp.cosine == null ? 0 : cmp.cosine) + (cmp.tokenOverlap || 0);
          if (score > bestScore) {
            bestScore = score;
            dup = it;
          }
        }
        if (dup) {
          const mergeResult = dedup.mergeMemoryRecords([dup, candidate], {
            keeperId: dup.id,
            now: Date.now(),
          });
          const merged = mergeResult.item;
          const dupVector = toPlainVector(memoryVectorOf(dup));
          const fallback = cleanText === merged.text ? embedding : dupVector || embedding;
          merged.vector = await reembedMergedMemory(
            merged,
            mergeResult.members,
            fallback,
            customApiKey
          );
          await saveVectorItem(merged);
          console.log('[Memory] Gộp vào trí nhớ có sẵn:', merged.title);
          renderMemoryList();
          return Object.assign({}, merged, { deduped: true });
        }
      } else {
        // Fallback tối thiểu nếu module dedup chưa nạp.
        const norm = normalizeMemoryText(cleanText);
        const dup = (existing || []).find(it => {
          if (!it || it.type !== 'memory') return false;
          const itNorm = normalizeMemoryText(it.text);
          return (
            itNorm && norm && (itNorm === norm || itNorm.includes(norm) || norm.includes(itNorm))
          );
        });
        if (dup) {
          const merged = Object.assign({}, dup, {
            title: cleanTitle,
            text: cleanText.length >= String(dup.text || '').length ? cleanText : dup.text,
            category: category || dup.category || 'personal',
            vector:
              cleanText.length >= String(dup.text || '').length
                ? embedding
                : memoryVectorOf(dup) || embedding,
            updatedAt: Date.now(),
          });
          await saveVectorItem(merged);
          renderMemoryList();
          return Object.assign({}, merged, { deduped: true });
        }
      }
    } catch (dupErr) {
      console.warn('[Memory] Bỏ qua kiểm tra trùng lặp:', dupErr);
    }

    const id = `mem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const item = {
      id,
      type: 'memory',
      title: cleanTitle,
      text: cleanText,
      category: category || 'personal',
      vector: embedding,
      createdAt: Date.now(),
    };
    await saveVectorItem(item);
    return Object.assign({}, item, { deduped: false });
  }

  window.JarvisRAGMemoryStore = {
    configure,
    normalizeMemoryText,
    memoryVectorOf,
    toPlainVector,
    reembedMergedMemory,
    findDuplicateMemories,
    mergeDuplicateMemories,
    addMemoryItem,
  };
})();
