// Extracted from js/send-pipeline.js — per-turn context enrichment
// (URL scrape, web search, RAG/memory retrieval, citation normalization).
// Pure move, zero behavior change. Nạp theo nhu cầu: import từ send-pipeline.js.

/**
 * Làm giàu ngữ cảnh cho một lượt gửi trước khi gọi LLM.
 * Mọi state của lượt (fnP/fP, bD, cs, citationSources, ragMatches, turnCitations,
 * abortSignal) được truyền qua tham số và trả lại để giữ nguyên hành vi cũ.
 */
export async function enrichTurnContext({
  fnP,
  fP,
  msg,
  bD,
  cs,
  auxGoogleKey,
  citationSources,
  ragMatches,
  turnCitations,
  abortSignal,
}) {
  let rawMatch = fnP.match(/https?:\/\/[^\s]+/)?.[0];
  const uMatch = rawMatch ? rawMatch.replace(/[.,!?;:)\]]+$/, '') : null;
  if (uMatch && ls.getItem('jarvis_url_scrape_enabled') === 'true') {
    const isYt = uMatch.includes('youtube.com') || uMatch.includes('youtu.be');
    let urlBadge = null;
    const msgHdr = bD?.querySelector('.message-header');
    if (msgHdr) {
      urlBadge = document.createElement('span');
      urlBadge.className = 'search-status-badge';
      urlBadge.style.cssText =
        'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(239,68,68,0.15);color:#ef4444;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
      urlBadge.innerHTML = isYt
        ? `📺 Đang bóc tách video YouTube...`
        : `🌐 Đang bóc tách liên kết...`;
      msgHdr.appendChild(urlBadge);
    }
    try {
      if (isYt) {
        const yt = await extractYouTubeContent(uMatch);
        if (urlBadge) {
          urlBadge.innerHTML = `📺 Video: <em>"${escapeHtml(yt.title.substring(0, 26))}..."</em>`;
        }
        citationSources.push({
          kind: 'web',
          title: yt.title || uMatch,
          url: uMatch,
          passage: yt.content || '',
          source: 'YouTube',
        });
        fnP = `[THÔNG TIN VIDEO YOUTUBE ĐÃ BÓC TÁCH]:\n- Tiêu đề video: "${yt.title}"\n- Kênh sản xuất: ${yt.author}\n- Link gốc: ${uMatch}\n${yt.content ? yt.content + '\n' : ''}\n[YÊU CẦU CỦA NGƯỜI DÙNG ĐỐI VỚI VIDEO NÀY]:\n${fnP}\n\n(CHỈ DẪN QUAN TRỌNG: Bạn ĐÃ CÓ thông tin tiêu đề, kênh phát hành và ngữ cảnh video YouTube ở trên. Hãy giải thích, tóm tắt và phân tích nội dung, ý nghĩa của video một cách chi tiết, chuyên nghiệp, thông minh và thân thiện theo phong cách Jarvis AI. Tuyệt đối KHÔNG từ chối hoặc trả lời là "hệ thống không thể xem/mở video YouTube")`;
      } else {
        const ext = await extractWebPageContent(uMatch);
        if (urlBadge) {
          urlBadge.innerHTML = `🌐 Nguồn: <em>${escapeHtml(ext.source)}</em>`;
        }
        citationSources.push({
          kind: 'web',
          title: uMatch,
          url: uMatch,
          passage: ext.content || '',
          source: ext.source || 'Web',
        });
        fnP = `[NỘI DUNG TỪ ${uMatch} QUA ${ext.source}]:\n${ext.content}\n\n[YÊU CẦU]:\n${fnP}`;
      }
    } catch (e) {
      if (urlBadge) urlBadge.remove();
    }
  }
  if (abortSignal.aborted) throw new DOMException('Aborted', 'AbortError');

  // WEB SEARCH (TAVILY / SERPER)
  // 1) Ưu tiên từ khóa bọc trong #...# (cách cũ, không gọi LLM).
  let searchKw = extractHashKeywords(fnP);
  // 2) Nhánh mới: nếu search đang bật và input chứa chữ "tìm kiếm" (không có #kw#),
  //    dùng Gemini 3.5 Flash Lite để trích xuất từ khóa từ toàn bộ input.
  if (!searchKw && DOM.toggleSearch.checked && /tìm\s*kiếm/i.test(msg)) {
    let extractBadge = null;
    const msgHdr0 = bD?.querySelector('.message-header');
    if (msgHdr0) {
      extractBadge = document.createElement('span');
      extractBadge.className = 'search-status-badge';
      extractBadge.style.cssText =
        'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(139,92,246,0.15);color:#8b5cf6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
      extractBadge.innerHTML = `🔍 Đang trích xuất từ khóa...`;
      msgHdr0.appendChild(extractBadge);
    }
    try {
      const kw = await window.extractSearchKeywords(msg, auxGoogleKey);
      if (kw) {
        searchKw = kw;
        if (extractBadge) {
          extractBadge.style.background = 'rgba(16,185,129,0.15)';
          extractBadge.style.color = '#10b981';
          extractBadge.innerHTML = `✓ Từ khóa: <em>"${escapeHtml(kw)}"</em>`;
          setTimeout(() => {
            if (extractBadge) extractBadge.remove();
          }, 4000);
        }
      } else if (extractBadge) {
        extractBadge.remove();
      }
    } catch (e) {
      console.warn('extractSearchKeywords error:', e);
      if (extractBadge) extractBadge.remove();
    }
  }
  if (searchKw && DOM.toggleSearch.checked) {
    const tgt = DOM.searchEngineSel.value === 'serper' ? 'serper' : 'tavily';

    let actualSearchQuery = searchKw;
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    if (
      /(^|\s)(hôm nay|mới nhất|hôm qua)(\s|$)/i.test(searchKw) &&
      !searchKw.includes(String(now.getFullYear()))
    ) {
      actualSearchQuery = `${searchKw} ${dateStr}`;
    }

    let searchBadge = null;
    const msgHdr = bD?.querySelector('.message-header');
    if (msgHdr) {
      searchBadge = document.createElement('span');
      searchBadge.className = 'search-status-badge';
      searchBadge.style.cssText =
        'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(59,130,246,0.15);color:#3b82f6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
      searchBadge.innerHTML = `🌐 Đang tìm kiếm (${tgt}): <em>"${escapeHtml(searchKw)}"</em>...`;
      msgHdr.appendChild(searchBadge);
    }

    let sText = '';
    const primaryFn = tgt === 'serper' ? fetchSerperSearch : fetchTavilySearch;
    const fallbackFn = tgt === 'serper' ? fetchTavilySearch : fetchSerperSearch;

    try {
      sText = await primaryFn(actualSearchQuery);
    } catch (sErr) {
      console.warn(`Lỗi tìm kiếm ${tgt}:`, sErr);
      showToast(
        `⚠️ Lỗi ${tgt}: ${sErr.message || 'Không kết nối được'}. Thử fallback...`,
        'warning'
      );
      try {
        if (searchBadge) searchBadge.innerHTML = `🌐 Đang thử fallback...`;
        sText = await fallbackFn(actualSearchQuery);
      } catch (fbErr) {
        console.warn('Fallback search cũng lỗi:', fbErr);
        showToast(`❌ Không thể tìm kiếm web: ${fbErr.message || sErr.message}`, 'danger');
      }
    }

    if (sText) {
      if (searchBadge) {
        searchBadge.style.background = 'rgba(16,185,129,0.15)';
        searchBadge.style.color = '#10b981';
        searchBadge.innerHTML = `✓ Đã cập nhật Web: "${escapeHtml(searchKw)}"`;
        setTimeout(() => {
          if (searchBadge) searchBadge.remove();
        }, 5000);
      }
      try {
        const C = window.JarvisCitations;
        if (C && typeof C.parseWebSearchSources === 'function') {
          C.parseWebSearchSources(sText).forEach(src => citationSources.push(src));
        }
      } catch (_) {}
      fnP = `[DỮ LIỆU TÌM ĐƯỢC TỪ INTERNET CHO TỪ KHÓA "${searchKw}"]:\n${sText}\n\n[HÃY TỔNG HỢP THÔNG TIN TÌM ĐƯỢC Ở TRÊN ĐỂ TRẢ LỜI CÂU HỎI SAU]:\n${fnP}`;
    } else if (searchBadge) {
      searchBadge.style.background = 'rgba(239,68,68,0.15)';
      searchBadge.style.color = '#ef4444';
      searchBadge.innerHTML = `⚠️ Không lấy được dữ liệu web`;
      setTimeout(() => {
        if (searchBadge) searchBadge.remove();
      }, 4000);
    }
  }
  if (abortSignal.aborted) throw new DOMException('Aborted', 'AbortError');

  // RAG / SECOND BRAIN CONTEXT RETRIEVAL (Gemini Embedding 2 - Chỉ kích hoạt khi phiên này đang BẬT Trí nhớ RAG)
  let ragSnippet = '';
  const isRagSessionForQuery = cs
    ? cs.rag !== false
    : DOM.toggleRagEmbedding
      ? DOM.toggleRagEmbedding.checked
      : true;
  // rag.js nạp theo nhu cầu (js/module-loader.js): bảo đảm có module trước khi truy vấn
  if (isRagSessionForQuery && !window.JarvisRAG && typeof window.ensureModule === 'function') {
    try {
      await window.ensureModule('rag');
    } catch (_) {}
  }
  if (
    isRagSessionForQuery &&
    window.JarvisRAG &&
    typeof window.JarvisRAG.retrieveContext === 'function'
  ) {
    try {
      const ragRes = await window.JarvisRAG.retrieveContext(fP, auxGoogleKey);
      if (typeof ragRes === 'string') {
        ragSnippet = ragRes;
      } else if (ragRes) {
        ragSnippet = ragRes.text || '';
        ragMatches = ragRes.matches || [];
      }
    } catch (rErr) {
      console.warn('[RAG] Lỗi truy vấn ngữ cảnh:', rErr);
    }
  }
  if (
    ragMatches &&
    ragMatches.length &&
    window.JarvisCitations &&
    typeof window.JarvisCitations.citationsFromRagMatches === 'function'
  ) {
    try {
      window.JarvisCitations.citationsFromRagMatches(ragMatches).forEach(src => {
        citationSources.push(src);
      });
    } catch (_) {}
  }

  // Phase 3: Memory tiers / knowledge graph context (best-effort, never break chat)
  try {
    if (window.JarvisRAG && typeof window.JarvisRAG.retrieveMemoryContext === 'function') {
      const memBlock = await window.JarvisRAG.retrieveMemoryContext(fP);
      if (memBlock) {
        ragSnippet = ragSnippet ? ragSnippet + '\\n\\n' + memBlock : memBlock;
      }
    }
  } catch (_) {}

  // BẮT BUỘC TIÊM TRÍ NHỚ RAG TRỰC TIẾP VÀO PROMPT ĐỂ ĐẢM BẢO MODEL LUÔN NHÌN THẤY VÀ ƯU TIÊN TUYỆT ĐỐI
  if (ragSnippet) {
    fnP = `${ragSnippet}\n\n[CÂU HỎI CỦA NGƯỜI DÙNG]:\n${fnP}`;
    if (ragMatches && ragMatches.length > 0) {
      const msgHdr = bD?.querySelector('.message-header');
      if (msgHdr && !msgHdr.querySelector('.rag-live-badge')) {
        const liveBadge = document.createElement('span');
        liveBadge.className = 'rag-live-badge';
        liveBadge.style.cssText =
          'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(139,92,246,0.15);color:#8b5cf6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:6px;';
        liveBadge.innerHTML = `🧠 Đã nạp ${ragMatches.length} mục tri thức (${Math.round(ragMatches[0].similarity * 100)}%)`;
        msgHdr.appendChild(liveBadge);
      }
    }
  }

  // Wave 2B: chuẩn hoá nguồn trích dẫn đã truy xuất thực tế cho lượt này.
  // Chỉ các nguồn này mới được phép chuyển thành chip [1] [2] (không bịa nguồn).
  try {
    const C = window.JarvisCitations;
    if (citationSources.length && C && typeof C.normalizeCitations === 'function') {
      turnCitations = C.normalizeCitations(citationSources);
      if (turnCitations && turnCitations.length) {
        const sourceLines = turnCitations
          .map(c => `[${c.index}] ${c.title}${c.url ? ' — ' + c.url : ''}`)
          .join('\n');
        fnP =
          `[DANH SÁCH NGUỒN TRÍCH DẪN]:\n${sourceLines}\n` +
          `[CHỈ DẪN TRÍCH DẪN]: Khi câu trả lời dùng thông tin từ nguồn nào ở danh sách trên, ghi kèm chỉ số dạng [1], [2] ngay sau thông tin đó. Chỉ được trích dẫn các nguồn có trong danh sách; KHÔNG bịa thêm nguồn hoặc số không tồn tại.\n\n${fnP}`;
      }
    }
  } catch (e) {
    console.warn('[Citation] Lỗi chuẩn hoá nguồn:', e);
    turnCitations = null;
  }

  return { fnP, ragMatches, turnCitations, ragSnippet };
}
