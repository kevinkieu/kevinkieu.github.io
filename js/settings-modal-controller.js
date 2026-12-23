/* ==========================================================================
   Jarvis AI - Settings Modal Controller (Wave C split từ js/app.js)
   Gom nhóm điều khiển modal Cài đặt (~397 dòng):
   - wireCompactSettingsUI: ngưỡng tóm tắt + nút nén/tóm tắt lại/xoá bộ nhớ
   - openSettingsModal + closeSettingsModal + danh mục Cài đặt + chẩn đoán
   - wireSettingsSlidersAndInputs: cỡ chữ, mật độ đọc, system instruction
   - _settingsNorm + wireSettingsSearch + hydrateSettingsModalDOM + listener
     partial-injected.
   Classic IIFE expose window.JarvisSettingsModal; gắn window.openSettingsModal
   và window.closeSettingsModal như cũ. State autoSummaryThreshold vẫn ở app.js
   (đọc/ghi qua window.autoSummaryThreshold); cỡ chữ đi qua bridge
   window.__jarvisApplyFontSize/__jarvisGetFontSize; import backup đi qua
   window.__jarvisWireImportAllInput. Pure move, zero behavior change.
   ========================================================================== */

(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;
  let settingsHydrated = false;

  function getAutoSummaryThreshold() {
    const v = Number(window.autoSummaryThreshold);
    return Number.isFinite(v) && v >= 6 && v <= 200 ? v : 16;
  }

  function wireCompactSettingsUI() {
    const DOM = window.DOM;
    if (DOM.compactThreshold && !DOM.compactThreshold.dataset.wired) {
      DOM.compactThreshold.dataset.wired = '1';
      DOM.compactThreshold.value = getAutoSummaryThreshold();
      DOM.compactThreshold.addEventListener('change', () => {
        const v = parseInt(DOM.compactThreshold.value, 10);
        if (Number.isFinite(v) && v >= 6 && v <= 200) {
          try {
            window.autoSummaryThreshold = v;
          } catch (_) {}
          ls.setItem('jarvis_auto_summary_threshold', String(v));
        } else {
          DOM.compactThreshold.value = getAutoSummaryThreshold();
        }
      });
    }
    if (DOM.btnManualCompact && !DOM.btnManualCompact.dataset.wired) {
      DOM.btnManualCompact.dataset.wired = '1';
      DOM.btnManualCompact.addEventListener('click', async () => {
        const cs = (window.sessions || []).find(x => x.id === window.activeId);
        if (!cs) {
          window.showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
          return;
        }
        if (!window.chatHistory || window.chatHistory.length < 4) {
          window.showToast('⚠️ Cần ít nhất 4 tin nhắn để nén ngữ cảnh!', 'warning');
          return;
        }
        const label = DOM.btnManualCompact.innerHTML;
        DOM.btnManualCompact.disabled = true;
        DOM.btnManualCompact.innerHTML = '⏳ Đang nén ngữ cảnh...';
        if (DOM.compactStatusMsg)
          DOM.compactStatusMsg.textContent = 'Đang tóm tắt các tin nhắn cũ...';
        const ok = await window.condenseSessionMemory(cs, true);
        DOM.btnManualCompact.disabled = false;
        DOM.btnManualCompact.innerHTML = label;
        if (DOM.compactStatusMsg)
          DOM.compactStatusMsg.textContent = ok
            ? '✅ Đã cập nhật bộ nhớ tóm tắt cho phiên này.'
            : '⚠️ Chưa nén được — cần Google API Key hoặc phiên chưa đủ tin nhắn.';
      });
    }
    if (DOM.btnResummarizeCompact && !DOM.btnResummarizeCompact.dataset.wired) {
      DOM.btnResummarizeCompact.dataset.wired = '1';
      DOM.btnResummarizeCompact.addEventListener('click', async () => {
        const cs = (window.sessions || []).find(x => x.id === window.activeId);
        if (!cs) {
          window.showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
          return;
        }
        if (!window.chatHistory || window.chatHistory.length < 4) {
          window.showToast('⚠️ Cần ít nhất 4 tin nhắn để tóm tắt lại!', 'warning');
          return;
        }
        const label = DOM.btnResummarizeCompact.innerHTML;
        const oldSummary = cs.summaryMemory;
        const oldLastCond = cs.lastCondensedLength;
        DOM.btnResummarizeCompact.disabled = true;
        DOM.btnResummarizeCompact.innerHTML = '⏳ Đang tóm tắt...';
        if (DOM.compactStatusMsg)
          DOM.compactStatusMsg.textContent = 'Đang tóm tắt lại toàn bộ hội thoại...';
        cs.summaryMemory = '';
        cs.lastCondensedLength = 0;
        const ok = await window.condenseSessionMemory(cs, true);
        if (!ok) {
          cs.summaryMemory = oldSummary;
          cs.lastCondensedLength = oldLastCond;
          await window.saveToDB(cs);
        }
        DOM.btnResummarizeCompact.disabled = false;
        DOM.btnResummarizeCompact.innerHTML = label;
        if (!ok && DOM.compactStatusMsg)
          DOM.compactStatusMsg.textContent = '⚠️ Nén thất bại — đã khôi phục bộ nhớ cũ.';
      });
    }
    if (DOM.btnClearCompact && !DOM.btnClearCompact.dataset.wired) {
      DOM.btnClearCompact.dataset.wired = '1';
      DOM.btnClearCompact.addEventListener('click', async () => {
        const cs = (window.sessions || []).find(x => x.id === window.activeId);
        if (!cs) {
          window.showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
          return;
        }
        if (!cs.summaryMemory && !cs.lastCondensedLength) {
          window.showToast('Phiên này chưa có bộ nhớ tóm tắt.', 'info');
          return;
        }
        cs.summaryMemory = '';
        cs.lastCondensedLength = 0;
        await window.saveToDB(cs);
        window.renderCompactSummary?.();
        if (DOM.compactStatusMsg)
          DOM.compactStatusMsg.textContent = 'Đã xoá bộ nhớ tóm tắt của phiên này.';
        window.showToast('🗑️ Đã xoá bộ nhớ tóm tắt!', 'success');
      });
    }
  }

  function closeSettingsModal() {
    const settings = $('settings-modal');
    if (settings?.open && window.__jarvisTopModalDialog?.() !== settings) return false;
    return settings ? window.__jarvisCloseModalDialog?.(settings) : false;
  }

  async function openSettingsModal(scrollTargetId) {
    if (window.ModalLoader) await window.ModalLoader.ensure('settings');
    try {
      window.mountJarvisSettingsShell?.();
    } catch (_) {}
    // Wave C slice 2: lưới an toàn mount trang Công cụ TRƯỚC hydrate để input
    // Svelte nhận giá trị từ initExternalConfigs/hydrateSettingsModalDOM.
    try {
      const toolsApp = window.mountJarvisSettingsTools?.();
      if (toolsApp) window.initExternalConfigs?.();
    } catch (_) {}
    if (!settingsHydrated && window.ModalLoader?.isLoaded?.('settings')) {
      hydrateSettingsModalDOM();
    }
    const modal = $('settings-modal');
    if (modal) {
      if (!modal.__jarvisDialogEventsBound) {
        modal.__jarvisDialogEventsBound = true;
        modal.addEventListener('click', e => {
          if (e.target === modal) window.closeSettingsModal();
        });
        modal.addEventListener('cancel', e => {
          e.preventDefault();
          if (window.__jarvisTopModalDialog?.() === modal) window.closeActiveModal?.();
        });
      }
      window.__jarvisOpenModalDialog?.(modal);
    }
    window.closeSettingsModal = closeSettingsModal;
    try {
      const si = $('settings-search-input');
      if (si) {
        si.value = '';
        if (typeof window.restoreSettingsAccordion === 'function')
          window.restoreSettingsAccordion();
        if (typeof window.restoreDpCollapseState === 'function') window.restoreDpCollapseState();
        const secs = document.querySelectorAll('#settings-modal .settings-group');
        secs.forEach(s => (s.style.display = ''));
        const empty = $('settings-search-empty');
        if (empty) empty.style.display = 'none';
      }
    } catch (_) {}
    // Reset to category list when Settings opens
    showSettingsCategoryList();
    window.renderCompactSummary?.();
    refreshDiagnostics();
    try {
      if (typeof window.initVoiceMotionSettings === 'function') window.initVoiceMotionSettings();
    } catch (_) {}
    try {
      window.JarvisObservability?.refreshDashboard?.();
    } catch (_) {}
    const btnDiag = $('btn-diag-refresh');
    if (btnDiag && !btnDiag.__jarvisDiagWired) {
      btnDiag.__jarvisDiagWired = true;
      btnDiag.onclick = () => refreshDiagnostics();
    }
    if (scrollTargetId) {
      requestAnimationFrame(() =>
        document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' })
      );
    }
    // Wave C: Svelte SettingsNav (nếu island đã nạp) — lưới an toàn khi event
    // partial-injected xảy ra trước lúc main.ts đăng ký listener.
    try {
      window.mountJarvisSettingsShell?.();
    } catch (_) {}
    // Wire category navigation (only once)
    wireSettingsCategoryNavigation();
  }

  // Settings category navigation (phone-style: list -> sub-page -> back)
  function wireSettingsCategoryNavigation() {
    if (window.__settingsCategoryWired) return;
    window.__settingsCategoryWired = true;

    const categoryList = document.getElementById('settings-category-list');
    if (!categoryList) return;

    // Category item clicks: open sub-page
    categoryList.addEventListener('click', function (e) {
      const item = e.target.closest('.settings-category-item');
      if (!item) return;
      const category = item.dataset.category;
      if (!category) return;
      openSettingsCategory(category);
    });

    // Back button clicks: return to category list
    document.addEventListener('click', function (e) {
      const backBtn = e.target.closest('.settings-back-btn');
      if (!backBtn) return;
      const backTo = backBtn.dataset.backTo;
      if (backTo === 'category-list') {
        showSettingsCategoryList();
      }
    });
  }

  // Bridge cho Svelte SettingsNav (CustomEvent) — vanilla vẫn giữ click delegation
  // trên #settings-category-list làm fallback, cả hai đều idempotent.
  if (!window.__jarvisSettingsNavEventWired) {
    window.__jarvisSettingsNavEventWired = true;
    window.addEventListener('jarvis:settings-nav', function (e) {
      const d = e && e.detail;
      if (!d) return;
      if (d.action === 'open' && d.category) openSettingsCategory(d.category);
      else if (d.action === 'list') showSettingsCategoryList();
    });
  }

  function openSettingsCategory(category) {
    const categoryList = document.getElementById('settings-category-list');
    const categoryPage = document.getElementById('settings-category-' + category);
    if (!categoryList || !categoryPage) return;

    if (category === 'chat-live' && !categoryPage.dataset.svelteSettingsChatLive) {
      window.mountJarvisSettingsChatLive?.(categoryPage);
    }
    if (category === 'bo-nho-du-lieu' && !categoryPage.dataset.svelteSettingsMemoryData) {
      window.mountJarvisSettingsMemoryData?.(categoryPage);
    }
    if (category === 'he-thong' && !categoryPage.dataset.svelteSettingsSystem) {
      window.mountJarvisSettingsSystem?.(categoryPage);
    }
    if (category === 'nhan-vat-giong' && !categoryPage.dataset.svelteSettingsPersonaVoice) {
      window.mountJarvisSettingsPersonaVoice?.(categoryPage);
    }
    if (category === 'giao-dien' && !categoryPage.dataset.svelteSettingsAppearance) {
      window.mountJarvisSettingsAppearance?.(categoryPage);
    }
    if (category === 'model-api-key' && !categoryPage.dataset.svelteSettingsModelApiKey) {
      window.mountJarvisSettingsModelApiKey?.(categoryPage);
    }

    // Hide category list, show sub-page
    categoryList.classList.add('hidden');
    categoryPage.style.display = 'flex';

    // Scroll to top of sub-page
    categoryPage.scrollTop = 0;
  }

  function showSettingsCategoryList() {
    const categoryList = document.getElementById('settings-category-list');
    if (!categoryList) return;

    // Hide all category pages, show list
    document.querySelectorAll('.settings-category-page').forEach(page => {
      page.style.display = 'none';
    });
    categoryList.classList.remove('hidden');
  }

  // Điền phiên bản + chẩn đoán Trí nhớ vào modal Cài đặt (hiện trên điện thoại).
  function refreshDiagnostics() {
    const readMeta = name => {
      const el = document.querySelector('meta[name="' + name + '"]');
      return el ? el.getAttribute('content') : null;
    };
    const appVer = readMeta('jarvis-app-version') || '—';
    const ciBuild = readMeta('jarvis-ci-build') || '—';
    const elVer = document.getElementById('diag-app-version');
    const elCi = document.getElementById('diag-ci-build');
    if (elVer) elVer.textContent = 'Phiên bản: ' + appVer;
    if (elCi) elCi.textContent = ciBuild === '—' ? 'CI: —' : 'CI: ' + ciBuild;
    const elRag = document.getElementById('diag-rag-state');
    if (elRag) {
      elRag.textContent =
        window.JarvisModules && typeof window.JarvisModules.isLoaded === 'function'
          ? window.JarvisModules.isLoaded('rag')
            ? 'Đã nạp'
            : 'Chưa nạp'
          : 'Không có JarvisModules';
    }
    const elJR = document.getElementById('diag-jarvis-rag');
    if (elJR) elJR.textContent = typeof window.JarvisRAG !== 'undefined' ? 'Có' : 'Không';
    const elKM = document.getElementById('diag-knowledge-modal');
    if (elKM) elKM.textContent = document.getElementById('knowledge-modal') ? 'Có' : 'Không';
    const elErr = document.getElementById('diag-rag-error');
    if (elErr) elErr.textContent = window.__jarvisLastRagError || '—';
    if (typeof window.caches !== 'undefined') {
      window.caches.keys().then(keys => {
        const elSW = document.getElementById('diag-sw-cache');
        if (elSW) elSW.textContent = keys.length ? keys.join(', ') : '—';
      });
    }
  }

  function wireSettingsSlidersAndInputs() {
    const DOM = window.DOM;
    const applyFontSize = sz => window.__jarvisApplyFontSize(sz);
    const getCurrentFontSize = () => window.__jarvisGetFontSize();
    if ($('btn-font-dec'))
      $('btn-font-dec').onclick = () => applyFontSize(getCurrentFontSize() - 1);
    if ($('btn-font-inc'))
      $('btn-font-inc').onclick = () => applyFontSize(getCurrentFontSize() + 1);
    if ($('btn-font-reset')) $('btn-font-reset').onclick = () => applyFontSize(16);
    const fontSlider = document.getElementById('chat-font-size-slider');
    if (fontSlider) {
      fontSlider.min = '14';
      fontSlider.max = '20';
      fontSlider.step = '1';
      fontSlider.value = String(getCurrentFontSize());
      fontSlider.oninput = () => applyFontSize(parseInt(fontSlider.value, 10));
      fontSlider.onchange = () => applyFontSize(parseInt(fontSlider.value, 10));
    }
    if ($('font-size-label')) $('font-size-label').innerText = getCurrentFontSize() + 'px';

    // Density toggle (P2)
    const densitySel = document.getElementById('reading-density');
    if (densitySel) {
      try {
        const p = window.JarvisReadingPrefs?.getPrefs?.();
        if (p) densitySel.value = p.density;
      } catch (_) {}
      densitySel.onchange = () => {
        if (
          window.JarvisReadingPrefs &&
          typeof window.JarvisReadingPrefs.setDensity === 'function'
        ) {
          window.JarvisReadingPrefs.setDensity(densitySel.value);
        } else if (
          window.Personalization &&
          typeof window.Personalization.setDensity === 'function'
        ) {
          window.Personalization.setDensity(densitySel.value);
        }
      };
    }

    if (DOM.sysInst && !DOM.sysInst.dataset.wired) {
      DOM.sysInst.dataset.wired = '1';
      DOM.sysInst.addEventListener('change', () => window.updateConfig?.());
    }
  }

  function _settingsNorm(v) {
    if (typeof window.normalizeSettingsSearchText === 'function')
      return window.normalizeSettingsSearchText(v);
    let t = String(v == null ? '' : v);
    try {
      t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (_) {}
    t = t.replace(/đ/g, 'd').replace(/Đ/g, 'D');
    return t.toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function wireSettingsSearch() {
    const input = $('settings-search-input');
    const empty = $('settings-search-empty');
    if (!input) return;
    if (input.__jarvisSearchWired) return;
    input.__jarvisSearchWired = true;

    function sectionDescriptor(sec) {
      const titleEl = sec.querySelector('legend, .dp-section-title');
      const title = titleEl ? titleEl.textContent || '' : '';
      const labels = Array.from(sec.querySelectorAll('label')).map(l => l.textContent || '');
      return { title, labels };
    }

    function autoOpen(sec) {
      const wrapper = sec.querySelector('.collapsible-content-wrapper');
      if (wrapper) {
        wrapper.classList.remove('collapsed');
        wrapper.style.maxHeight = 'none';
        const legend = sec.querySelector('legend');
        if (legend) {
          legend.setAttribute('aria-expanded', 'true');
          const icon = legend.querySelector('.section-toggle-icon');
          if (icon) icon.style.transform = 'rotate(0deg)';
        }
      }
      const dp = sec.querySelector('.dp-collapsible-content');
      if (dp) {
        dp.classList.remove('collapsed');
        dp.style.maxHeight = 'none';
      }
    }

    function applyFilter() {
      const q = input.value || '';
      const nq = _settingsNorm(q);
      const sections = Array.from(document.querySelectorAll('#settings-modal .settings-group'));
      let anyVisible = false;
      let firstMatchCategory = null;

      sections.forEach(sec => {
        const desc = sectionDescriptor(sec);
        let match = true;
        if (nq) {
          if (typeof window.settingsSectionMatches === 'function') {
            match = !!window.settingsSectionMatches(desc, q);
          } else {
            const text = _settingsNorm(desc.title + ' ' + desc.labels.join(' '));
            match = text.includes(nq);
          }
        }
        sec.style.display = match ? '' : 'none';
        if (match) {
          anyVisible = true;
          if (nq) {
            autoOpen(sec);
            // Find which category page contains this section
            if (!firstMatchCategory) {
              const categoryPage = sec.closest('.settings-category-page');
              if (categoryPage) {
                firstMatchCategory = categoryPage.id.replace('settings-category-', '');
              }
            }
          }
        }
      });
      if (empty) {
        empty.style.display = nq && !anyVisible ? '' : 'none';
      }
      if (!nq) {
        if (typeof window.restoreSettingsAccordion === 'function')
          window.restoreSettingsAccordion();
        if (typeof window.restoreDpCollapseState === 'function') window.restoreDpCollapseState();
        // Return to category list when search is cleared
        showSettingsCategoryList();
      } else if (anyVisible && firstMatchCategory) {
        // Open the category containing the first match
        openSettingsCategory(firstMatchCategory);
      }
    }

    input.addEventListener('input', applyFilter);
    input.addEventListener('search', applyFilter);
  }

  function hydrateSettingsModalDOM() {
    const DOM = window.DOM;
    DOM.sysInst = $('system-instruction-input');
    DOM.globContext = $('global-context-input');
    DOM.compactThreshold = $('compact-message-threshold');
    DOM.btnManualCompact = $('btn-manual-compact');
    DOM.compactStatusMsg = $('compact-status-msg');
    DOM.compactSummaryPreview = $('compact-summary-preview');
    DOM.btnResummarizeCompact = $('btn-resummarize-compact');
    DOM.btnClearCompact = $('btn-clear-compact');

    const s = (window.sessions || []).find(x => x.id === window.activeId);
    if (s) {
      if (DOM.sysInst) DOM.sysInst.value = s.sys || '';
    }
    wireCompactSettingsUI();
    wireSettingsSlidersAndInputs();
    window.__jarvisWireImportAllInput?.();
    wireSettingsSearch();
    settingsHydrated = true;
  }

  document.addEventListener('jarvis:partial-injected', e => {
    if (e.detail?.name === 'settings') hydrateSettingsModalDOM();
  });

  window.openSettingsModal = openSettingsModal;
  window.JarvisSettingsModal = {
    openSettingsModal,
    closeSettingsModal,
    hydrateSettingsModalDOM,
    refreshDiagnostics,
    openCategory: openSettingsCategory,
    showCategoryList: showSettingsCategoryList,
  };
})();
