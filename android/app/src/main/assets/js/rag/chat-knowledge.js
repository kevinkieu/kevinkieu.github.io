/* ==========================================================================
   Jarvis AI - RAG Chat Knowledge Retrieval (Wave C split từ js/rag.js)
   Trích từ js/rag.js (~280 dòng): bộ lọc ý định thông minh (nghiên cứu từ
   tiếng Việt) + smart context retrieval cho chat (dual-track intent guarded)
   + semantic chat history search engine — pure logic, không đụng DOM.
   Classic IIFE expose window.JarvisRAGChatKnowledge; js/rag.js inject
   (getAllVectorItems, searchSimilarVectors, getEmbedding,
   cosineSimilarity, embeddingCache) qua configure() để hành vi giữ
   nguyên tuyệt đối.
   ========================================================================== */

(function () {
  'use strict';

  // Dependencies injected by js/rag.js. Defaults only keep the module usable
  // standalone (tests) and mirror the helpers inside rag.js.
  /**
   * @typedef {Object} CKDeps
   * @property {(type: string) => Promise<Array>} getAllVectorItems
   * @property {(query: string, options?: Object) => Promise<Array>} searchSimilarVectors
   * @property {(text: string, apiKey?: string|null) => Promise<Array<number>|null>} getEmbedding
   * @property {(a: Array, b: Array) => number} cosineSimilarity
   * @property {Map<string, Array<number>>} embeddingCache
   */
  /** @type {CKDeps} */
  let deps = {
    getAllVectorItems: async _type => [],
    searchSimilarVectors: async (_query, _options) => [],
    getEmbedding: async () => null,
    cosineSimilarity: (a, b) => {
      if (!a || !b || a.length !== b.length) return 0;
      let dot = 0,
        normA = 0,
        normB = 0;
      for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
      }
      if (normA === 0 || normB === 0) return 0;
      return dot / (Math.sqrt(normA) * Math.sqrt(normB));
    },
    embeddingCache: new Map(),
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    Object.assign(deps, nextDeps);
  }

  // --- BỘ LỌC Ý ĐỊNH THÔNG MINH (SMART INTENT FILTER: NHẬN DIỆN HỎI DANH TÍNH / THÔNG TIN CÁ NHÂN) ---
  function isPersonalIdentityQuery(prompt) {
    if (!prompt || typeof prompt !== 'string') return false;
    const p = prompt.toLowerCase().trim();

    // 1. Tên, danh xưng, danh tính
    const asksName =
      /(tôi tên gì|tên tôi là gì|tên của tôi là gì|tôi là ai|tên tui là gì|tui tên gì|tên mình là gì|mình tên gì|biết tôi tên gì|nhớ tôi tên gì|bạn biết tôi là ai|biết tôi là ai|tên tôi\?|tên tui\?)/i.test(
        p
      );

    // 2. Giới tính
    const asksGender =
      /(nam hay nữ|nữ hay nam|giới tính của tôi|giới tính tôi|tôi là nam hay|tôi là nữ hay|tôi là con trai hay|tôi là trai hay gái|tôi là đàn ông hay|giới tính gì)/i.test(
        p
      );

    // 3. Tuổi tác, ngày sinh, năm sinh
    const asksAgeOrDob =
      /(sinh ngày|sinh năm|ngày sinh|năm sinh|sinh nhật tôi|sinh nhật của tôi|tôi bao nhiêu tuổi|tuổi của tôi|tôi mấy tuổi)/i.test(
        p
      );

    // 4. Gia đình, con cái, vợ chồng, người thân
    const asksFamily =
      /(con (của )?tôi|con tui|mấy đứa con|mấy con|con gái tôi|con trai tôi|bé bắp|bé tiền|tên con|vợ tôi|vợ của tôi|chồng tôi|gia đình tôi|nhà tôi có mấy|bố mẹ tôi|ba mẹ tôi)/i.test(
        p
      ) && /(tên gì|mấy|bao nhiêu|là ai|ai|như thế nào|thế nào|không|ko|\?)/i.test(p);

    // 5. Nơi ở, quê quán, nghề nghiệp
    const asksLocation =
      /(nhà tôi ở đâu|tôi sống ở đâu|tôi ở đâu|quê tôi ở đâu|quê quán của tôi)/i.test(p);
    const asksJob =
      /(tôi làm nghề gì|nghề của tôi là gì|công việc của tôi là gì|tôi làm gì|tôi làm việc ở đâu)/i.test(
        p
      );

    // 6. Sở thích, thói quen
    const asksHobby = /(sở thích của tôi là gì|sở thích tôi là gì|tôi thích gì|tôi ghét gì)/i.test(
      p
    );

    // 7. Hỏi chung về trí nhớ hoặc những gì Jarvis biết/nhớ về người dùng
    const asksMemory =
      /(bạn nhớ gì về tôi|bạn biết gì về tôi|bạn đã nhớ gì|có nhớ tôi không|nhớ gì về tôi|biết gì về tôi|nhớ thông tin gì về tôi|thông tin cá nhân của tôi|trí nhớ của bạn về tôi|bạn biết những gì về tôi|lưu gì về tôi|biết gì về tui|nhớ gì về tui|bạn biết gì về gia đình tôi|bạn có biết tôi không)/i.test(
        p
      );

    // 8. Yêu cầu cá nhân hóa riêng cho bản thân hoặc gia đình
    const asksPersonalizedAdvice =
      /(cho gia đình tôi|cho 2 bé nhà tôi|cho hai bé nhà tôi|cho con gái tôi|cho bé bắp|cho bé tiền|cho bản thân tôi|theo sở thích của tôi|phù hợp với tôi)/i.test(
        p
      );

    return (
      asksName ||
      asksGender ||
      asksAgeOrDob ||
      asksFamily ||
      asksLocation ||
      asksJob ||
      asksHobby ||
      asksMemory ||
      asksPersonalizedAdvice
    );
  }

  // --- SMART CONTEXT RETRIEVAL FOR CHAT (DUAL-TRACK INTENT GUARDED) ---
  async function retrieveContextForPrompt(userPrompt, apiKey = null) {
    const ls = window.ls || localStorage;
    const isRagEnabled = ls.getItem('jarvis_rag_enabled') !== 'false';
    if (!isRagEnabled) return { text: '', matches: [] };

    const cleanPrompt = (userPrompt || '').trim();
    if (cleanPrompt.length < 3) return { text: '', matches: [] };

    // =========================================================================
    // LUỒNG 1: TRUY VẤN DANH TÍNH / THÔNG TIN CÁ NHÂN (0ms Latency, 100% Chính xác)
    // =========================================================================
    if (isPersonalIdentityQuery(cleanPrompt)) {
      try {
        const memoryItems = await deps.getAllVectorItems('memory');
        if (memoryItems && memoryItems.length > 0) {
          let selectedMemories = memoryItems;
          if (memoryItems.length > 6) {
            const pLower = cleanPrompt.toLowerCase();
            const scored = memoryItems.map(m => {
              let score = 0;
              const textLower = ((m.title || '') + ' ' + (m.text || '')).toLowerCase();
              if (pLower.includes('tên') && textLower.includes('tên')) score += 5;
              if (
                (pLower.includes('nam') || pLower.includes('nữ') || pLower.includes('giới tính')) &&
                (textLower.includes('nam') ||
                  textLower.includes('nữ') ||
                  textLower.includes('giới tính') ||
                  textLower.includes('nam giới') ||
                  textLower.includes('nữ giới'))
              )
                score += 5;
              if (
                (pLower.includes('sinh') || pLower.includes('tuổi') || pLower.includes('năm')) &&
                (textLower.includes('sinh') ||
                  textLower.includes('tuổi') ||
                  textLower.includes('1988') ||
                  textLower.includes('năm'))
              )
                score += 5;
              if (
                (pLower.includes('con') || pLower.includes('bắp') || pLower.includes('tiền')) &&
                (textLower.includes('con') ||
                  textLower.includes('bắp') ||
                  textLower.includes('tiền'))
              )
                score += 5;
              if (
                (pLower.includes('nhà') || pLower.includes('ở') || pLower.includes('sống')) &&
                (textLower.includes('nhà') || textLower.includes('ở') || textLower.includes('sống'))
              )
                score += 5;
              if (
                (pLower.includes('nghề') || pLower.includes('làm') || pLower.includes('việc')) &&
                (textLower.includes('nghề') ||
                  textLower.includes('làm') ||
                  textLower.includes('việc'))
              )
                score += 5;
              return { item: m, score };
            });
            scored.sort((a, b) => b.score - a.score);
            selectedMemories = scored.slice(0, 5).map(s => s.item);
          }

          const formattedSnippets = selectedMemories
            .map((m, idx) => {
              return '--- [Trí nhớ cá nhân #' + (idx + 1) + ': "' + m.title + '"]:\n' + m.text;
            })
            .join('\n\n');

          const text =
            '\n\n[DỮ LIỆU TRÍ NHỚ CÁ NHÂN CỦA NGƯỜI DÙNG]:\n' +
            formattedSnippets +
            '\n\n[CHỈ THỊ TRÍ NHỚ]: Trả lời câu hỏi của người dùng dựa trên thông tin trí nhớ cá nhân ở trên một cách chính xác, tự nhiên, thân thiện và đầy đủ nhất.';
          const matches = selectedMemories.map(m => ({ item: m, similarity: 1.0 }));
          return { text, matches };
        }
      } catch (memErr) {
        console.warn('[RAG] Lỗi đọc trí nhớ cá nhân từ IndexedDB:', memErr);
      }
    }

    // =========================================================================
    // LUỒNG 2: TRUY VẤN KIẾN THỨC / TÀI LIỆU RAG (BẢO VỆ TUYỆT ĐỐI ĐỜI TƯ)
    // =========================================================================
    // Đối với câu hỏi kiến thức chung (VD: 'Thịt gà có nhiều dinh dưỡng không?'),
    // TUYỆT ĐỐI KHÔNG nạp trí nhớ cá nhân để model không bị thiên kiến hay hỏi lan man!

    // Bỏ qua tin nhắn quá ngắn hoặc chào hỏi xã giao (0ms Latency)
    if (
      /^(chào|hi|hello|alo|ê|ơi|chào bạn|xin chào|ok|tiếp|tóm tắt|dạ|vâng|cảm ơn|thanks|bye|tạm biệt)\b/i.test(
        cleanPrompt
      )
    ) {
      return { text: '', matches: [] };
    }
    // Bỏ qua câu người dùng tự khai báo để học mà không chứa từ để hỏi
    if (
      /^(tôi thích|tôi ghét|nhà tôi|tôi sống|tôi ở|tôi làm|nghề của tôi|sở thích của tôi|từ giờ hãy gọi tôi|hãy nhớ rằng tôi)\b/i.test(
        cleanPrompt
      ) &&
      !/(gì|không|ko|\?)/i.test(cleanPrompt)
    ) {
      return { text: '', matches: [] };
    }

    try {
      // Tìm kiếm trong toàn bộ kho tri thức (Second Brain 'memory' lẫn Tài liệu RAG Studio 'doc')
      const allKnowledge = await deps.getAllVectorItems(null);
      const eligibleItems = allKnowledge.filter(
        it => it && (it.type === 'memory' || it.type === 'doc' || !it.type)
      );
      if (!eligibleItems || eligibleItems.length === 0) {
        return { text: '', matches: [] };
      }

      // Tăng timeout lên 4000ms để cuộc gọi Gemini Embedding 2 hoàn tất an toàn
      const retrievalPromise = deps.searchSimilarVectors(cleanPrompt, {
        topK: 4,
        threshold: 0.4,
        type: null,
        apiKey,
      });
      const matches = await Promise.race([
        retrievalPromise,
        new Promise(r => setTimeout(() => r([]), 4000)),
      ]);
      if (!matches || !matches.length) return { text: '', matches: [] };

      const formattedSnippets = matches
        .map((m, idx) => {
          const item = m.item;
          const pct = Math.round(m.similarity * 100);
          const sourceLabel =
            item.type === 'memory' ? 'Trí nhớ Second Brain / Kho tri thức' : 'Tài liệu RAG Studio';
          const titleLabel = item.title || item.docName || 'Ghi nhớ tri thức';
          return (
            '--- [' +
            sourceLabel +
            ' #' +
            (idx + 1) +
            ': "' +
            titleLabel +
            '" (Độ phù hợp: ' +
            pct +
            '%)]:\n' +
            item.text
          );
        })
        .join('\n\n');

      const text =
        '\n\n[DỮ LIỆU TRI THỨC ĐƯỢC TRÍCH XUẤT TỪ KHO KIẾN THỨC / SECOND BRAIN CỦA BẠN]:\n' +
        formattedSnippets +
        '\n\n[CHỈ THỊ QUAN TRỌNG - BẮT BUỘC TUÂN THỦ]: Dữ liệu trên là thông tin CHÍNH XÁC NHẤT do người dùng cung cấp và lưu trong kho tri thức của mình. Bạn PHẢI TUYỆT ĐỐI ƯU TIÊN dữ liệu này để trả lời câu hỏi của người dùng, KHÔNG ĐƯỢC dùng kiến thức mặc định cũ để phản bác hay bỏ qua thông tin trên!';
      return { text, matches };
    } catch (e) {
      console.warn('[RAG Context Retrieval] Bỏ qua lỗi tìm kiếm vector:', e);
      return { text: '', matches: [] };
    }
  }

  // --- SEMANTIC CHAT SEARCH ENGINE ---
  async function searchChatHistorySemantic(query, sessions, options = {}) {
    const { topK = 25, threshold = 0.52, apiKey = null, onProgress = null } = options;
    const cleanQuery = (query || '').trim();
    if (!cleanQuery) return [];

    if (onProgress) onProgress({ status: 'Đang tạo vector câu truy vấn...' });
    const queryVector = await deps.getEmbedding(cleanQuery, apiKey);
    if (!queryVector) return [];

    const messagesToScore = [];
    (sessions || []).forEach(sess => {
      (sess.his || []).forEach((msg, idx) => {
        const cleanMsgText = (msg.text || '').replace(/<[^>]+>/g, '').trim();
        if (cleanMsgText.length >= 10) {
          messagesToScore.push({
            session: sess,
            message: msg,
            cleanText: cleanMsgText,
            msgIndex: idx,
          });
        }
      });
    });

    if (!messagesToScore.length) return [];

    // Lấy embedding cho từng tin nhắn (dùng cache để tối ưu)
    const scoredResults = [];
    const total = Math.min(messagesToScore.length, 60); // Giới hạn kiểm tra 60 tin nhắn gần nhất để tối ưu tốc độ

    for (let i = 0; i < total; i++) {
      const item = messagesToScore[i];
      if (onProgress && i % 5 === 0) {
        onProgress({ status: `Đang so khớp ý nghĩa (${i + 1}/${total})...` });
      }

      try {
        let msgVector = null;
        if (deps.embeddingCache.has(item.cleanText)) {
          msgVector = deps.embeddingCache.get(item.cleanText);
        } else {
          // Lấy vector cho tin nhắn (cắt ngắn 200 ký tự đầu để siêu nhanh)
          const sample = item.cleanText.substring(0, 220);
          msgVector = await deps.getEmbedding(sample, apiKey);
        }

        if (msgVector) {
          const sim = deps.cosineSimilarity(queryVector, msgVector);
          if (sim >= threshold) {
            scoredResults.push({
              session: item.session,
              message: item.message,
              text: item.cleanText,
              similarity: sim,
            });
          }
        }
      } catch (err) {
        console.warn('[Semantic Search Message Error]:', err);
      }
    }

    scoredResults.sort((a, b) => b.similarity - a.similarity);
    return scoredResults.slice(0, topK);
  }

  window.JarvisRAGChatKnowledge = {
    configure,
    isPersonalIdentityQuery,
    retrieveContextForPrompt,
    searchChatHistorySemantic,
  };
})();
