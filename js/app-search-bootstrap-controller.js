/* ==========================================================================
   Jarvis AI - Search Bar, Sidebar Search, Model/Session Wiring & Boot Skeleton
   Wave C god-file split từ js/app.js (dòng ~768-995, ~228 dòng):
   - header search bar popup (.header-search-bar) + #btn-global-search + Enter/Escape/outside click
   - sidebar search input (#sidebar-search-input/#sidebar-search-btn/#sidebar-search-count)
   - #model-select change handler (thinking level map + global model persist + quota UI)
   - #engine-select/#system-instruction/#global-context/#toggle-search/#thinking change wiring
   - #btn-toggle-session-memory + #session-select change wiring
   - chat skeleton (#jarvis-chat-skeleton), splash hide, idle bootstrap loadSess, 8s fallback
   - initSelectionToolbar()
   Pure move, zero behavior change. Eager module nạp ngay sau app.js trong index.html
   (cần DOM proxy & globals). Expose window.__hideChatSkeleton như cũ.
   ========================================================================== */

(function () {
  'use strict';

  // Alias từ window giống js/app.js (các biến lexical của app.js không nằm trên global scope).
  const DOM = window.DOM;
  const showToast = window.showToast;
  const saveToDB = window.saveToDB;
  const updateThinkingVisibility = window.updateThinkingVisibility;
  const appUpdateConfig = window.updateConfig;
  const appSwitchSess = window.switchSess;
  const appLoadSess = () =>
    typeof window.loadSess === 'function' ? window.loadSess() : Promise.resolve();
  const appSessionMatchesFilter = window.sessionMatchesFilter;
  const appRenderSel = window.renderSel;
  const appRenderTabs = window.renderTabs;
  const initSelectionToolbar = window.initSelectionToolbar;

  // --- SEARCH BAR POPUP & TRIGGER (FIXED ENTER & MOBILE & SEMANTIC) ---
  const sBar = document.querySelector('.header-search-bar');
  if ($('btn-global-search'))
    $('btn-global-search').onclick = e => {
      e.stopPropagation();
      const currentVal = DOM.searchInput?.value.trim() || '';

      // Trên mobile hoặc nếu đã có query hoặc đang active:
      if (window.innerWidth <= 768) {
        if (typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery(currentVal);
        } else if ($('search-modal')) {
          window.__jarvisOpenModalDialog?.($('search-modal'));
        }
        return;
      }

      if (!sBar.classList.contains('active')) {
        sBar.classList.add('active');
        DOM.searchInput.focus();
      } else if (currentVal) {
        if (typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery(currentVal);
        } else {
          window.__jarvisOpenModalDialog?.($('search-modal'));
          $('global-search-input').value = currentVal;
          $('global-search-input').dispatchEvent(new Event('input'));
        }
      } else {
        if (typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery('');
        } else if ($('search-modal')) {
          window.__jarvisOpenModalDialog?.($('search-modal'));
        }
      }
    };

  if (DOM.searchInput)
    DOM.searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const currentVal = DOM.searchInput.value.trim();
        if (typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery(currentVal);
        } else {
          window.__jarvisOpenModalDialog?.($('search-modal'));
          $('global-search-input').value = currentVal;
          $('global-search-input').dispatchEvent(new Event('input'));
        }
      } else if (e.key === 'Escape') {
        sBar.classList.remove('active');
        DOM.searchInput.blur();
      }
    });

  const sideSearchInput = $('sidebar-search-input');
  const sideSearchBtn = $('sidebar-search-btn');
  const sideSearchCount = $('sidebar-search-count');
  if (sideSearchInput) {
    const updateSideSearchCount = () => {
      if (!sideSearchCount) return;
      const q = (sideSearchInput.value || '').trim();
      if (!q) {
        sideSearchCount.innerText = '';
        return;
      }
      const matched = sessions.filter(s => appSessionMatchesFilter(s, q)).length;
      sideSearchCount.innerText = matched + '/' + sessions.length;
    };
    // Gõ là lọc ngay danh sách phiên (tên, model, nội dung tin nhắn)
    sideSearchInput.addEventListener('input', () => {
      window.sessionFilter = sideSearchInput.value;
      appRenderSel();
      appRenderTabs();
      updateSideSearchCount();
    });
    if (sideSearchBtn) {
      sideSearchBtn.onclick = () => {
        const q = (sideSearchInput.value || '').trim();
        if (q && typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery(q);
        } else if (q) {
          showToast('Đang mở tìm kiếm...', 'info');
        }
      };
    }
    updateSideSearchCount();
    sideSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        sideSearchInput.value = '';
        window.sessionFilter = '';
        appRenderSel();
        appRenderTabs();
        if (sideSearchCount) sideSearchCount.innerText = '';
        sideSearchInput.blur();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = sideSearchInput.value.trim();
        if (typeof window.openSearchModalWithQuery === 'function') {
          window.openSearchModalWithQuery(q);
        }
      }
    });
  }

  document.addEventListener('click', e => {
    if (!sBar.contains(/** @type {any} */ (e.target))) sBar.classList.remove('active');
  });

  if (DOM.model)
    DOM.model.addEventListener('change', () => {
      const s = sessions.find(x => x.id === activeId);
      const nextMod = DOM.model.value;
      // Mỗi model có bộ mức Think Depth khác nhau (effort / bật-tắt / ngân sách token)
      // -> nhớ mức của model vừa rời đi để quay lại không bị mất cấu hình.
      if (s && s.mod && s.mod !== nextMod) {
        s.thkMap = Object.assign({}, s.thkMap || {}, { [s.mod]: s.thk || DOM.thinking.value });
      }
      updateThinkingVisibility();
      // Qwen4 Max mặc định Think Depth = Low khi chọn model này
      if (nextMod === 'qwen4-max:free' && DOM.thinking) DOM.thinking.value = 'low';
      // Khôi phục mức đã lưu cho model này nếu model đó có lưu và mức còn hợp lệ
      const savedThk = s && s.thkMap ? s.thkMap[nextMod] : null;
      if (savedThk && Array.from(DOM.thinking.options).some(o => o.value === savedThk)) {
        DOM.thinking.value = savedThk;
      }
      appUpdateConfig();
      try {
        if (typeof window.__jarvisRefreshHeaderThinking === 'function')
          window.__jarvisRefreshHeaderThinking();
        if (typeof window.__jarvisRefreshHeaderModelPicker === 'function')
          window.__jarvisRefreshHeaderModelPicker();
      } catch (_) {}
      // Cập nhật global default model cho phiên mới (chỉ khi người dùng chủ động đổi model)
      try {
        localStorage.setItem('jarvis_global_model', DOM.model.value);
        const prov = window.DynamicProviders?.getSelectedModelProvider?.() || null;
        if (prov) localStorage.setItem('jarvis_global_model_provider', prov);
        else localStorage.removeItem('jarvis_global_model_provider');
      } catch (_) {}
      updateKeyQuotaUI();
    });
  if (DOM.engineSel) DOM.engineSel.addEventListener('change', appUpdateConfig);
  [DOM.sysInst, DOM.toggleGlob, DOM.toggleSearch, DOM.searchEngineSel, DOM.thinking].forEach(el =>
    el?.addEventListener?.('change', appUpdateConfig)
  );
  // key-pool-select has its own change handler in renderKeyPoolMenu which calls setGoogleKeySlot

  if (DOM.btnToggleSessionMem) {
    DOM.btnToggleSessionMem.onclick = () => {
      const s = sessions.find(x => x.id === activeId);
      const cur = s ? s.mem !== false : DOM.toggleMemory.checked;
      const next = !cur;
      DOM.toggleMemory.checked = next;
      if (DOM.sessionMemState) {
        DOM.sessionMemState.innerText = next ? 'BẬT' : 'TẮT';
        DOM.sessionMemState.style.color = next ? 'var(--success)' : 'var(--text-muted)';
      }
      if (s) {
        s.mem = next;
        saveToDB(s);
      }
      showToast(
        `Ngữ cảnh trò chuyện [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
        next ? 'success' : 'warning'
      );
    };
  }

  if (DOM.selSession) {
    DOM.selSession.onchange = e => {
      const id = e.target.value;
      if (!id) return; // bỏ qua giá trị rỗng (option placeholder)
      if (!sessions.some(s => s.id === id)) return; // bỏ qua nếu phiên không tồn tại
      appSwitchSess(id);
    };
  }

  // Skeleton nhẹ trong #chat-container cho đến khi render tin nhắn đầu tiên
  function __showChatSkeleton() {
    const chat = document.getElementById('chat-container');
    if (!chat || document.getElementById('jarvis-chat-skeleton')) return;
    const sk = document.createElement('div');
    sk.id = 'jarvis-chat-skeleton';
    sk.style.cssText = 'padding:16px;display:flex;flex-direction:column;gap:10px;opacity:0.7;';
    sk.innerHTML =
      '<div style="height:14px;width:60%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>' +
      '<div style="height:14px;width:80%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>' +
      '<div style="height:14px;width:45%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>';
    chat.appendChild(sk);
  }
  function __hideChatSkeleton() {
    const sk = document.getElementById('jarvis-chat-skeleton');
    if (sk) sk.remove();
  }
  window.__hideChatSkeleton = __hideChatSkeleton;
  try {
    const style = document.createElement('style');
    style.textContent =
      '@keyframes jarvis-skel{0%{background-position:200% 0}100%{background-position:-200% 0}}';
    document.head.appendChild(style);
  } catch (_) {}

  // Ẩn splash ngay khi app-shell sẵn sàng (sau first paint), hiện skeleton thay thế.
  // Bảo vệ: trên một số WebView (Android edge-to-edge) requestAnimationFrame có thể
  // không bắn callback → dùng thêm setTimeout dự phòng để không treo splash.
  let __splashHidden = false;
  function __hideSplashShowSkeleton() {
    if (__splashHidden) return;
    __splashHidden = true;
    try {
      const sp = document.getElementById('jarvis-splash');
      if (sp) sp.style.display = 'none';
    } catch (_) {}
    try {
      __showChatSkeleton();
    } catch (_) {}
    try {
      if (typeof window.__jarvisHideSplash === 'function') window.__jarvisHideSplash();
    } catch (_) {}
  }
  // Bảo vệ: rAF có thể không bắn callback trên một số WebView.
  if (typeof requestAnimationFrame === 'function') {
    try {
      requestAnimationFrame(function () {
        requestAnimationFrame(__hideSplashShowSkeleton);
      });
    } catch (_) {
      setTimeout(__hideSplashShowSkeleton, 0);
    }
  }
  // Fallback xác định: luôn ẩn splash dù rAF/timer bị pause.
  [0, 16, 50, 100, 250, 500, 1000, 2000, 3000].forEach(function (t) {
    setTimeout(__hideSplashShowSkeleton, t);
  });
  // Ẩn splash ngay khi có lỗi JS trong quá trình boot.
  window.addEventListener('error', __hideSplashShowSkeleton);
  window.addEventListener('unhandledrejection', __hideSplashShowSkeleton);

  // RESUME guard: khi app quay lại từ nền/recents, WebView có thể không re-paint
  // hoặc splash bị kẹt hiển thị. Luôn ẩn splash khi trang visible trở lại.
  function __hideSplashOnResume() {
    try {
      const sp = document.getElementById('jarvis-splash');
      if (sp) sp.style.display = 'none';
    } catch (_) {}
    try {
      __showChatSkeleton();
    } catch (_) {}
    try {
      __hideSplashShowSkeleton();
    } catch (_) {}
  }
  window.__jarvisHideSplash = __hideSplashOnResume;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      try {
        __hideSplashOnResume();
      } catch (_) {}
    }
  });

  // BOOTSTRAP APP: defer session load until after first paint to avoid blocking initial render.
  function __bootstrapLoadSess() {
    try {
      const p = appLoadSess();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          try {
            if (typeof window.__jarvisBootMilestone === 'function')
              window.__jarvisBootMilestone('loadSess-done');
            if (typeof window.__jarvisMarkReady === 'function')
              window.__jarvisMarkReady('loadSess-done');
          } catch (_) {}
        }).catch(function (e) {
          console.warn('[Bootstrap] loadSess lỗi:', e);
          __hideSplashShowSkeleton();
          try {
            if (typeof window.__jarvisBootMilestone === 'function')
              window.__jarvisBootMilestone('loadSess-error: ' + (e && e.message ? e.message : e));
          } catch (_) {}
        });
      }
    } catch (e) {
      console.warn('[Bootstrap] loadSess lỗi:', e);
      __hideSplashShowSkeleton();
      try {
        if (typeof window.__jarvisBootMilestone === 'function')
          window.__jarvisBootMilestone('loadSess-throw: ' + (e && e.message ? e.message : e));
      } catch (_) {}
    }
  }
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(__bootstrapLoadSess, { timeout: 200 });
  } else {
    setTimeout(__bootstrapLoadSess, 0);
  }
  // Fallback ẩn splash nếu loadSess treo
  setTimeout(function () {
    try {
      const sp = document.getElementById('jarvis-splash');
      if (sp) sp.style.display = 'none';
    } catch (_) {}
    try {
      __hideChatSkeleton();
    } catch (_) {}
    try {
      __hideSplashShowSkeleton();
    } catch (_) {}
  }, 3000);

  initSelectionToolbar();
})();
