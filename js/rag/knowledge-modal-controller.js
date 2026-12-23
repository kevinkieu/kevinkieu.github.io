/* ==========================================================================
   Jarvis AI - Knowledge Modal Controller & RAG UI Listeners
   (Wave C split: js/rag/knowledge-modal-controller.js)
   Trích từ js/rag.js (openKnowledgeModal, closeKnowledgeModal, switchRagTab,
   setupRAGListeners — ~320 dòng). Classic IIFE expose
   window.JarvisRAGKnowledgeModal; js/rag.js giữ wrapper cùng tên và inject
   deps + setter memorySearchKeyword qua configure() để hành vi giữ nguyên
   tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  /**
   * @typedef {Object} KnowledgeModalDeps
   * @property {() => any} renderMemoryList
   * @property {() => any} renderDocsList
   * @property {() => any} renderMemoryTiers
   * @property {(opts: Object, customApiKey?: string|null) => Promise<any>} addMemoryItem
   * @property {() => Promise<Array<any>>} findDuplicateMemories
   * @property {(opts?: Object) => Promise<any>} mergeDuplicateMemories
   * @property {(sessionId: any) => Promise<any>} extractMemoriesFromSession
   * @property {(value: boolean) => any} mtToggle
   * @property {() => any} setupDocUploadListeners
   * @property {(query: string, options?: Object) => Promise<Array<any>>} searchSimilarVectors
   * @property {(str: any) => string} escapeHtml
   * @property {(enabled: boolean) => any} updateRagUI
   * @property {(keyword: string) => void} setSearchKeyword
   * @property {() => any} synthesizePersonaProfile
   */
  /** @type {KnowledgeModalDeps} */
  let deps = {
    renderMemoryList: () => {},
    renderDocsList: () => {},
    renderMemoryTiers: () => {},
    addMemoryItem: async () => null,
    findDuplicateMemories: async () => [],
    mergeDuplicateMemories: async () => ({ groups: 0, removedCount: 0, remaining: 0 }),
    extractMemoriesFromSession: async () => null,
    mtToggle: () => {},
    setupDocUploadListeners: () => {},
    searchSimilarVectors: async () => [],
    escapeHtml: s => String(s ?? ''),
    updateRagUI: () => {},
    setSearchKeyword: () => {},
    synthesizePersonaProfile: () => {},
  };

  /**
   * @param {Partial<KnowledgeModalDeps>} next
   */
  function configure(next) {
    if (!next) return;
    deps = Object.assign({}, deps, next);
  }

  // --- UI CONTROLLER FOR KNOWLEDGE MODAL ---
  let activeRagTab = 'memory';

  function openKnowledgeModal(tab = 'memory') {
    const modal = document.getElementById('knowledge-modal');
    const overlay = document.getElementById('modal-overlay');
    if (!modal) {
      console.error('[RAG] #knowledge-modal không có trong DOM - module RAG chưa nạp xong.');
      if (typeof window.showToast === 'function')
        window.showToast('Không nạp được Trí nhớ RAG — hãy thử lại.', 'warning');
      return;
    }

    if (!modal.__jarvisDialogEventsBound) {
      modal.__jarvisDialogEventsBound = true;
      modal.addEventListener('click', e => {
        if (e.target === modal && window.__jarvisTopModalDialog?.() === modal)
          closeKnowledgeModal();
      });
      modal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === modal) closeKnowledgeModal();
      });
      const closeBtn = modal.querySelector('.close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === modal) closeKnowledgeModal();
        });
      }
    }

    window.__jarvisOpenModalDialog?.(modal);
    // Fallback overlay handling is done by helper; keep compatibility for old callers.
    if (overlay && modal.dataset.jarvisDialogFallback === 'true') overlay.style.display = 'block';

    switchRagTab(tab);
    deps.renderMemoryList();
    deps.renderDocsList();
    try {
      deps.renderMemoryTiers();
    } catch (_) {}
  }

  function closeKnowledgeModal() {
    const modal = document.getElementById('knowledge-modal');
    if (!modal) return false;
    if (modal.open && window.__jarvisTopModalDialog?.() !== modal) return false;
    const closed = window.__jarvisCloseModalDialog?.(modal);
    // Back-compat for non-dialog/fallback paths.
    if (closed === undefined) {
      modal.style.display = 'none';
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.style.display = 'none';
    }
    return closed;
  }

  function switchRagTab(tabName) {
    activeRagTab = tabName;
    document.querySelectorAll('.rag-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.rag-tab-pane').forEach(pane => {
      pane.style.display = pane.id === `rag-pane-${tabName}` ? 'block' : 'none';
    });
    window.dispatchEvent(new CustomEvent('jarvis-rag-tab-changed', { detail: { tab: tabName } }));
  }

  // --- INITIALIZE UI & EVENT LISTENERS ---
  function setupRAGListeners() {
    // 1. Chuyển đổi tab trong RAG Modal
    if (!document.getElementById('knowledge-modal-svelte-root')?.dataset.svelteRagKnowledgeModal) {
      document.querySelectorAll('.rag-tab-btn').forEach(btn => {
        btn.onclick = () => switchRagTab(btn.getAttribute('data-tab'));
      });
    }

    // 2. Thêm mẩu trí nhớ mới
    const btnSaveMemory = document.getElementById('btn-save-memory');
    if (btnSaveMemory) {
      btnSaveMemory.onclick = async () => {
        const titleEl = document.getElementById('memory-input-title');
        const textEl = document.getElementById('memory-input-text');
        const catEl = document.getElementById('memory-input-category');

        const title = (titleEl?.value || '').trim();
        const text = (textEl?.value || '').trim();
        const category = catEl?.value || 'personal';

        if (!text) {
          if (typeof window.showToast === 'function')
            window.showToast('Vui lòng nhập nội dung ghi nhớ!', 'warning');
          return;
        }

        btnSaveMemory.disabled = true;
        btnSaveMemory.innerHTML = `<span>⏳ Đang nhúng Vector...</span>`;

        try {
          const saved = await deps.addMemoryItem({ title: title || 'Ghi nhớ', text, category });
          if (titleEl) titleEl.value = '';
          if (textEl) textEl.value = '';
          await deps.renderMemoryList();
          if (typeof window.showToast === 'function') {
            if (saved && saved.deduped) {
              window.showToast('✓ Đã gộp vào mẩu trí nhớ trùng và cập nhật!', 'success');
            } else {
              window.showToast('✓ Đã lưu và nhúng Vector vào Trí nhớ vĩnh cửu!', 'success');
            }
          }
        } catch (err) {
          if (typeof window.showToast === 'function') {
            window.showToast(`Lỗi nhúng vector: ${err.message}`, 'danger');
          }
        } finally {
          btnSaveMemory.disabled = false;
          btnSaveMemory.innerHTML = `<span>💾 Lưu & Nhúng Vector ngay</span>`;
        }
      };
    }

    // 2a. Gộp các mục trí nhớ trùng nhau đang có (do người dùng chủ động bấm)
    const btnMergeDuplicates = document.getElementById('btn-merge-duplicate-memories');
    if (btnMergeDuplicates) {
      btnMergeDuplicates.onclick = async () => {
        if (btnMergeDuplicates.disabled) return;
        const originalLabel = btnMergeDuplicates.innerHTML;
        btnMergeDuplicates.disabled = true;
        btnMergeDuplicates.innerHTML = '<span>⏳ Đang kiểm tra...</span>';
        try {
          const clusters = await deps.findDuplicateMemories();
          if (!clusters || !clusters.length) {
            if (typeof window.showToast === 'function')
              window.showToast('Không tìm thấy mục trí nhớ trùng để gộp.', 'info');
            return;
          }
          const totalItems = clusters.reduce((sum, c) => sum + c.length, 0);
          let ok = true;
          if (typeof window.appConfirm === 'function') {
            ok = await window.appConfirm(
              `Tìm thấy ${clusters.length} nhóm trùng (${totalItems} mục). Gộp còn ${clusters.length} mục và nhúng lại nội dung đã gộp?`
            );
          }
          if (!ok) return;
          btnMergeDuplicates.innerHTML = '<span>⏳ Đang gộp...</span>';
          const res = await deps.mergeDuplicateMemories();
          if (typeof window.showToast === 'function') {
            window.showToast(
              `✓ Đã gộp ${res.groups} nhóm trùng, giảm ${res.removedCount} mục (còn ${res.remaining} mục).`,
              'success'
            );
          }
        } catch (err) {
          if (typeof window.showToast === 'function')
            window.showToast(
              'Lỗi gộp trùng: ' + (err && err.message ? err.message : err),
              'danger'
            );
        } finally {
          btnMergeDuplicates.disabled = false;
          btnMergeDuplicates.innerHTML = originalLabel;
        }
      };
    }

    // 2b. Phase 3: Extract + toggle
    const btnExtract = document.getElementById('btn-extract-memory');
    if (btnExtract) {
      btnExtract.onclick = async () => {
        btnExtract.disabled = true;
        btnExtract.innerHTML = '<span>⏳ Đang trích xuất...</span>';
        try {
          const sid = window.activeId;
          await deps.extractMemoriesFromSession(sid);
        } catch (e) {
          if (typeof window.showToast === 'function')
            window.showToast('Lỗi trích xuất: ' + (e && e.message ? e.message : e), 'danger');
        } finally {
          btnExtract.disabled = false;
          btnExtract.innerHTML = '<span>⚡ Trích xuất trí nhớ từ phiên này</span>';
        }
      };
    }
    const toggleMT = document.getElementById('toggle-memory-tiers');
    if (toggleMT) {
      toggleMT.onchange = () => {
        deps.mtToggle(toggleMT.checked);
      };
    }

    // 3. Tải lên tệp tài liệu RAG (Wave C split: js/rag/doc-upload.js)
    deps.setupDocUploadListeners();

    // 4. Thử nghiệm truy vấn RAG Tester
    const btnRunRagTest = document.getElementById('btn-run-rag-test');
    if (btnRunRagTest) {
      btnRunRagTest.onclick = async () => {
        const queryInput = document.getElementById('rag-test-query-input');
        const thresholdInput = document.getElementById('rag-test-threshold');
        const resultsBox = document.getElementById('rag-test-results');

        const q = (queryInput?.value || '').trim();
        const th = thresholdInput ? parseFloat(thresholdInput.value) / 100 : 0.55;

        if (!q) {
          if (typeof window.showToast === 'function')
            window.showToast('Nhập câu hỏi để thử nghiệm!', 'warning');
          return;
        }

        btnRunRagTest.disabled = true;
        btnRunRagTest.innerHTML = `<span>⏳ Đang tìm kiếm...</span>`;
        if (resultsBox)
          resultsBox.innerHTML = `<div style="color:var(--text-muted);font-size:0.8rem;padding:12px;">Đang tính toán vector và so khớp Cosine Similarity...</div>`;

        try {
          const matches = await deps.searchSimilarVectors(q, { topK: 5, threshold: th });
          if (!matches.length) {
            if (resultsBox)
              resultsBox.innerHTML = `<div style="color:var(--danger);font-size:0.82rem;padding:12px;">Không tìm thấy mẩu tri thức nào có độ tương đồng >= ${Math.round(th * 100)}%. Hãy thử hạ ngưỡng lọc hoặc kiểm tra từ khóa.</div>`;
            return;
          }

          if (resultsBox) {
            resultsBox.innerHTML = matches
              .map((m, idx) => {
                const item = m.item;
                const pct = Math.round(m.similarity * 100);
                const badgeClass = pct >= 80 ? 'high' : pct >= 65 ? 'medium' : 'low';
                return `
                <div class="memory-card">
                  <div class="memory-card-header">
                    <span class="memory-card-title">#${idx + 1}. ${deps.escapeHtml(item.title || item.docName)}</span>
                    <span class="similarity-badge ${badgeClass}">⭐ ${pct}% khớp</span>
                  </div>
                  <div class="memory-card-body">${deps.escapeHtml(item.text)}</div>
                  <div class="memory-card-footer">
                    <span>Loại: ${item.type === 'doc' ? 'Tài liệu RAG' : 'Trí nhớ cá nhân'}</span>
                  </div>
                </div>
              `;
              })
              .join('');
          }
        } catch (testErr) {
          if (resultsBox)
            resultsBox.innerHTML = `<div style="color:var(--danger);font-size:0.82rem;padding:12px;">Lỗi: ${testErr.message}</div>`;
        } finally {
          btnRunRagTest.disabled = false;
          btnRunRagTest.innerHTML = `<span>⚡ Kiểm tra kết quả</span>`;
        }
      };
    }

    // 5. Tool-chip toggle trên thanh chat (Điều khiển Trí nhớ Vector RAG cho TỪNG PHIÊN)
    const btnToggleRag = document.getElementById('btn-toggle-rag-memory');
    const toggleRagSidebar = document.getElementById('toggle-rag-embedding');

    const toggleRagForCurrentSession = forceVal => {
      const activeId = window.activeId;
      const sessions = window.sessions || [];
      const s = sessions.find(x => x.id === activeId);
      const cur = s ? s.rag !== false : toggleRagSidebar ? toggleRagSidebar.checked : true;
      const next = typeof forceVal === 'boolean' ? forceVal : !cur;
      if (s) {
        s.rag = next;
        if (typeof window.saveToDB === 'function') window.saveToDB(s);
      }
      deps.updateRagUI(next);
      if (typeof window.showToast === 'function') {
        window.showToast(
          `Trí nhớ Vector RAG [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
          next ? 'success' : 'warning'
        );
      }
    };

    if (btnToggleRag) {
      btnToggleRag.onclick = () => toggleRagForCurrentSession();
    }

    if (toggleRagSidebar) {
      toggleRagSidebar.onchange = () => toggleRagForCurrentSession(toggleRagSidebar.checked);
    }

    const toggleAutoLearn = document.getElementById('toggle-auto-learn-memory');
    if (toggleAutoLearn) {
      toggleAutoLearn.checked = localStorage.getItem('jarvis_auto_learn_memory') !== 'false';
      toggleAutoLearn.onchange = () => {
        localStorage.setItem(
          'jarvis_auto_learn_memory',
          toggleAutoLearn.checked ? 'true' : 'false'
        );
        if (typeof window.showToast === 'function') {
          window.showToast(
            `Tự động ghi nhớ: ${toggleAutoLearn.checked ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
            toggleAutoLearn.checked ? 'success' : 'info'
          );
        }
      };
    }

    // 6. Tìm kiếm trong trí nhớ và phác họa chân dung cá nhân
    const searchInput = document.getElementById('memory-search-input');
    if (searchInput) {
      let searchDebounce = null;
      searchInput.oninput = e => {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(() => {
          deps.setSearchKeyword(e.target.value.trim());
          deps.renderMemoryList();
        }, 120);
      };
    }

    const btnPersona = document.getElementById('btn-synthesize-persona');
    if (btnPersona) {
      btnPersona.onclick = () => deps.synthesizePersonaProfile();
    }
  }

  window.JarvisRAGKnowledgeModal = {
    configure,
    openKnowledgeModal,
    closeKnowledgeModal,
    switchRagTab,
    setupRAGListeners,
  };
})();
