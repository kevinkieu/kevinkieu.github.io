/* ==========================================================================
   Jarvis AI - Global Search Modal Controller (Wave C split từ js/rag.js)
   Trích từ js/rag.js (~260 dòng): điều khiển modal tìm kiếm toàn cục
   (keyword + semantic AI) — chuyển mode, debounce input, render kết quả từ
   khóa/ngữ nghĩa, mở modal kèm query. Classic IIFE expose
   window.JarvisRAGSearchModal; js/rag.js inject deps (PRIMARY_EMBEDDING_MODEL,
   escapeHtml, searchChatHistorySemantic, searchSimilarVectors) qua configure()
   để hành vi giữ nguyên tuyệt đối.
   ========================================================================== */

(function () {
  'use strict';

  // Dependencies injected by js/rag.js. Defaults only keep the module usable
  // standalone (tests) and mirror the helpers inside rag.js.
  let deps = {
    PRIMARY_EMBEDDING_MODEL: 'gemini-embedding-2',
    escapeHtml: str =>
      String(str ?? '').replace(
        /[&<>'"]/g,
        tag =>
          ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;',
          })[tag] || tag
      ),
    searchChatHistorySemantic: async (_query, _sessions, _options) => [],
    searchSimilarVectors: async (_query, _options) => [],
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  // --- GLOBAL SEARCH MODAL CONTROLLER (KEYWORD + SEMANTIC) ---
  let currentSearchMode = 'keyword'; // 'keyword' | 'semantic'

  function setupSearchModalListeners() {
    const sInput = document.getElementById('global-search-input');
    const resBox = document.getElementById('search-results');
    const sModal = document.getElementById('search-modal');
    const oLay = document.getElementById('modal-overlay');
    const btnClear = document.getElementById('btn-clear-search-modal');
    const statusBox = document.getElementById('search-semantic-status');

    // Chuyển đổi Mode tìm kiếm
    const btnKw = document.getElementById('btn-search-mode-keyword');
    const btnSm = document.getElementById('btn-search-mode-semantic');

    if (btnKw && btnSm) {
      btnKw.onclick = () => {
        currentSearchMode = 'keyword';
        btnKw.classList.add('active');
        btnSm.classList.remove('active');
        if (sInput?.value.trim()) triggerSearch();
      };
      btnSm.onclick = () => {
        currentSearchMode = 'semantic';
        btnSm.classList.add('active');
        btnKw.classList.remove('active');
        if (sInput?.value.trim()) triggerSearch();
      };
    }

    if (btnClear && sInput) {
      btnClear.onclick = () => {
        sInput.value = '';
        btnClear.style.display = 'none';
        if (resBox) resBox.innerHTML = '';
        sInput.focus();
      };
    }

    let searchTimer = null;
    const triggerSearch = async () => {
      const q = (sInput?.value || '').trim();
      if (btnClear) btnClear.style.display = q ? 'block' : 'none';
      if (!q) {
        if (resBox) resBox.innerHTML = '';
        if (statusBox) statusBox.style.display = 'none';
        return;
      }

      const scope = document.getElementById('search-scope-select')?.value || 'all';

      if (currentSearchMode === 'keyword') {
        if (statusBox) statusBox.style.display = 'none';
        renderKeywordSearchResults(q, scope);
      } else {
        if (statusBox) {
          statusBox.style.display = 'block';
          statusBox.innerHTML = `<span>⏳</span> Đang chuyển đổi câu hỏi sang vector (${deps.PRIMARY_EMBEDDING_MODEL}) và so khớp ý nghĩa...`;
        }
        try {
          await renderSemanticSearchResults(q, scope);
        } finally {
          if (statusBox) statusBox.style.display = 'none';
        }
      }
    };

    if (sInput) {
      sInput.oninput = () => {
        clearTimeout(searchTimer);
        const delay = currentSearchMode === 'keyword' ? 120 : 500;
        searchTimer = setTimeout(triggerSearch, delay);
      };

      sInput.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(searchTimer);
          triggerSearch();
        }
      };
    }

    const scopeSelect = document.getElementById('search-scope-select');
    if (scopeSelect) {
      scopeSelect.onchange = () => triggerSearch();
    }
  }

  // Tìm kiếm theo từ khóa (Keyword Text Search)
  function renderKeywordSearchResults(query, scope) {
    const { escapeHtml } = deps;
    const resBox = document.getElementById('search-results');
    if (!resBox) return;

    const q = query.toLowerCase();
    const sessions = window.sessions || [];
    const matched = [];

    if (scope === 'all' || scope === 'chats') {
      sessions.forEach(s => {
        (s.his || []).forEach((m, idx) => {
          const txt = (m.text || '').toLowerCase();
          if (txt.includes(q)) {
            matched.push({
              type: 'chat',
              session: s,
              text: m.text,
              role: m.role,
              time: m.time,
              idx,
            });
          }
        });
      });
    }

    resBox.innerHTML = matched.length
      ? matched
          .slice(0, 30)
          .map(
            item => `
      <div data-session-id="${encodeURIComponent(item.session.id)}" data-action="rag-open-session" style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--bg-main);border-left:3px solid var(--primary);cursor:pointer;font-size:0.82rem;transition:all 0.15s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong style="color:var(--primary);">${escapeHtml(item.session.name)} (${item.role === 'user' ? 'Bạn' : 'Jarvis'} - ${item.time || ''})</strong>
          <span style="font-size:0.7rem;color:var(--text-muted);background:var(--bg-card);padding:2px 6px;border-radius:4px;">Từ khóa</span>
        </div>
        <p style="margin:4px 0 0 0;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(item.text.replace(/<[^>]+>/g, '').substring(0, 120))}</p>
      </div>
    `
          )
          .join('')
      : '<i style="color:var(--text-muted);padding:8px;">Không tìm thấy kết quả từ khóa phù hợp. Thử bật chế độ "🧠 Ngữ nghĩa AI".</i>';
  }

  // Tìm kiếm theo ngữ nghĩa AI (Gemini Embedding 2 Vector Search)
  async function renderSemanticSearchResults(query, scope) {
    const { escapeHtml, searchChatHistorySemantic, searchSimilarVectors } = deps;
    const resBox = document.getElementById('search-results');
    if (!resBox) return;

    try {
      const results = [];
      const statusBox = document.getElementById('search-semantic-status');

      // 1. Quét lịch sử chat
      if (scope === 'all' || scope === 'chats') {
        const chatMatches = await searchChatHistorySemantic(query, window.sessions || [], {
          topK: 15,
          threshold: 0.52,
          onProgress: p => {
            if (statusBox) statusBox.innerHTML = `<span>⏳</span> ${p.status}`;
          },
        });
        chatMatches.forEach(cm => {
          results.push({
            type: 'chat',
            title: `${cm.session.name} (${cm.message.role === 'user' ? 'Bạn' : 'Jarvis'})`,
            sessionId: cm.session.id,
            text: cm.text,
            similarity: cm.similarity,
          });
        });
      }

      // 2. Quét kho tri thức & tài liệu RAG
      if (scope === 'all' || scope === 'knowledge') {
        const kMatches = await searchSimilarVectors(query, { topK: 10, threshold: 0.52 });
        kMatches.forEach(km => {
          results.push({
            type: km.item.type,
            title: km.item.title || km.item.docName,
            text: km.item.text,
            similarity: km.similarity,
          });
        });
      }

      results.sort((a, b) => b.similarity - a.similarity);

      if (!results.length) {
        resBox.innerHTML = `<i style="color:var(--text-muted);padding:8px;">Không tìm thấy nội dung có độ khớp ý nghĩa cao. Hãy thử diễn đạt câu hỏi theo cách khác.</i>`;
        return;
      }

      resBox.innerHTML = results
        .map(item => {
          const pct = Math.round(item.similarity * 100);
          const badgeClass = pct >= 80 ? 'high' : pct >= 65 ? 'medium' : 'low';
          const clickAction = item.sessionId
            ? `data-session-id="${encodeURIComponent(item.sessionId)}" data-action="rag-open-session-semantic"`
            : `data-open-modal="${item.type === 'doc' ? 'docs' : 'memory'}" data-action="rag-open-modal"`;

          return `
          <div ${clickAction} style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--bg-main);border-left:3px solid #10b981;cursor:pointer;font-size:0.82rem;transition:all 0.15s ease;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <strong style="color:var(--text-main);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                ${item.type === 'chat' ? '💬 ' : item.type === 'doc' ? '📄 ' : '🧠 '} ${escapeHtml(item.title)}
              </strong>
              <span class="similarity-badge ${badgeClass}">⭐ ${pct}% khớp ý</span>
            </div>
            <p style="margin:4px 0 0 0;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${escapeHtml(item.text.replace(/<[^>]+>/g, '').substring(0, 120))}
            </p>
          </div>
        `;
        })
        .join('');
    } catch (err) {
      resBox.innerHTML = `<div style="color:var(--danger);padding:8px;">Lỗi tìm kiếm ngữ nghĩa: ${err.message}</div>`;
    }
  }

  // --- UNIFIED MODAL OPENER WITH QUERY ---
  function openSearchModalWithQuery(query = '', mode = null) {
    const sModal = document.getElementById('search-modal');
    const sInput = document.getElementById('global-search-input');
    if (!sModal) return;

    if (mode) {
      currentSearchMode = mode;
      const btnKw = document.getElementById('btn-search-mode-keyword');
      const btnSm = document.getElementById('btn-search-mode-semantic');
      if (btnKw && btnSm) {
        btnKw.classList.toggle('active', mode === 'keyword');
        btnSm.classList.toggle('active', mode === 'semantic');
      }
    }

    const closeBtn = sModal.querySelector('.close-btn');
    if (!sModal.__jarvisDialogEventsBound) {
      sModal.__jarvisDialogEventsBound = true;
      sModal.addEventListener('click', e => {
        if (e.target === sModal && window.__jarvisTopModalDialog?.() === sModal) {
          window.__jarvisCloseModalDialog?.(sModal);
        }
      });
      sModal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === sModal) {
          window.__jarvisCloseModalDialog?.(sModal);
        }
      });
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === sModal) {
            window.__jarvisCloseModalDialog?.(sModal);
          }
        });
      }
    }

    window.__jarvisOpenModalDialog?.(sModal);

    if (sInput) {
      if (query) sInput.value = query;
      sInput.focus();
      sInput.dispatchEvent(new Event('input'));
    }
  }

  window.JarvisRAGSearchModal = {
    configure,
    setupSearchModalListeners,
    openSearchModalWithQuery,
  };
})();
