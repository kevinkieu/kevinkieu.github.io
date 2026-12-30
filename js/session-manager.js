// Phase 2 session-manager (extracted from app.js)
if (typeof window.__jarvisBootRender === 'undefined') window.__jarvisBootRender = true;
async function tryAutoNameSession(sessionObj, userText, botText, preferredKey = null) {
  if (!sessionObj) return;
  const normName = (sessionObj.name || '').normalize('NFC').trim();
  const isDefault = !normName || /^(hội thoại|phiên|cuộc trò chuyện|new session)/i.test(normName);
  if (!isDefault || sessionObj.isCustomNamed || sessionObj.isAutoNamed) return;

  const k = preferredKey || getSessionApiKey(sessionObj) || (apiKeys.length ? apiKeys[0] : '');
  if (!k) return;
  if (typeof window.ensureGoogleGenAI === 'function') {
    try {
      await window.ensureGoogleGenAI();
    } catch (_) {}
  }
  if (!window.GoogleGenAI) return;

  const promptUserPart = (userText || '').slice(0, 180).trim();
  const promptBotPart = (botText || '').slice(0, 180).trim();
  const promptText = `Tóm tắt chủ đề chính của câu hỏi người dùng thành một tiêu đề ngắn gọn súc tích từ 3 đến 6 từ bằng tiếng Việt (chỉ trả về đúng tiêu đề, không dùng dấu ngoặc kép, không thêm lời giải thích hay tiền tố):\nNgười dùng: "${promptUserPart}"\nAI: "${promptBotPart}"`;

  let title = '';

  // Cố gắng gọi AI: Bắt buộc dùng Flash-Lite với thinking tắt hoàn toàn để tiết kiệm quota
  const candidateModels =
    window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
      ? window.AUX_FALLBACK_MODELS.slice()
      : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];

  for (const mod of candidateModels) {
    if (!mod) continue;
    try {
      const ai = new GoogleGenAI({ apiKey: k });
      const res = await ai.models.generateContent({
        model: mod,
        contents: promptText,
        config: {
          safetySettings: SAFETY,
          maxOutputTokens: 100,
          temperature: 0.4,
          thinkingConfig: { thinkingLevel: 'minimal' },
        },
      });

      let raw = '';
      try {
        raw = res.text || '';
      } catch (_) {}
      if (!raw && res.candidates?.[0]?.content?.parts) {
        raw = res.candidates[0].content.parts
          .filter(p => !p.thought && typeof p.text === 'string')
          .map(p => p.text)
          .join(' ')
          .trim();
      }

      raw = raw
        .replace(/["“«»”*\n#:]/g, '')
        .replace(/^(tiêu đề|chủ đề|tóm tắt):\s*/i, '')
        .trim();

      if (raw && raw.length >= 2) {
        title = raw;
        break;
      }
    } catch (mErr) {
      console.warn(`[Auto-Name] Thử model ${mod} không thành công:`, mErr?.message || mErr);
    }
  }

  // Nếu tất cả AI models đều không trả về được, dùng Local Fallback từ câu hỏi đầu tiên
  if (!title || title.length < 2) {
    title = window.generateLocalFallbackTitle(userText);
  }

  if (title.length > 35) title = title.slice(0, 35).trim() + '...';

  if (title && title.length >= 2) {
    sessionObj.name = title;
    sessionObj.isAutoNamed = true;
    await saveToDB(sessionObj);
    renderSel();
    renderTabs();
    showToast(`🏷️ Đã tự động đặt tên: "${title}"`, 'info');
  }
}

// --- HIỂN THỊ BỘ NHỚ TÓM TẮT CỦA PHIÊN ĐANG MỞ ---
function renderCompactSummary() {
  const box = DOM.compactSummaryPreview;
  if (!box) return;
  const cs = sessions.find(x => x.id === activeId);
  const txt = (cs?.summaryMemory || '').trim();
  box.textContent = txt || 'Chưa có bộ nhớ tóm tắt cho phiên này.';
  box.style.fontStyle = txt ? 'normal' : 'italic';
  box.style.opacity = txt ? '1' : '0.7';
}

// --- AUTO-SUMMARY LONG-TERM MEMORY (NÉN LỊCH SỬ DÀI) ---
// force = true khi người dùng bấm nút nén thủ công (bỏ qua ngưỡng + checkbox)
async function condenseSessionMemory(sessionObj, force = false) {
  if (!sessionObj || !chatHistory || chatHistory.length < 4) return false;
  if (
    !force &&
    (chatHistory.length <= autoSummaryThreshold || DOM.toggleAutoSummary?.checked === false)
  )
    return false;
  const lastCond = sessionObj.lastCondensedLength || 0;
  if (!force && chatHistory.length - lastCond < 10) return false;

  const k = getSessionApiKey(sessionObj);
  if (!k) {
    if (force) showToast('⚠️ Cần Google API Key để nén ngữ cảnh!', 'warning');
    return false;
  }
  if (typeof window.ensureGoogleGenAI === 'function') {
    try {
      await window.ensureGoogleGenAI();
    } catch (_) {}
  }
  if (!window.GoogleGenAI) {
    if (force) showToast('⚠️ Chưa nạp thư viện GoogleGenAI.', 'warning');
    return false;
  }

  const keepRecent = Math.min(10, Math.max(2, chatHistory.length - 2));
  try {
    const toSummarize = chatHistory
      .slice(0, chatHistory.length - keepRecent)
      .map(
        m => `${m.role === 'model' ? 'AI' : 'User'}: ${stripThinkingForCopy(m.text).slice(0, 300)}`
      )
      .join('\n');
    const prevSummary = sessionObj.summaryMemory
      ? `[Bối cảnh cốt lõi trước đó]:\n${sessionObj.summaryMemory}\n\n[Diễn biến mới cần cập nhật]:\n`
      : '';
    const promptText = `Hãy cập nhật và cô đọng các thông tin quan trọng, ngữ cảnh và các quyết định cốt lõi trong đoạn hội thoại sau thành 1 đoạn ngắn gọn (khoảng 3-5 gạch đầu dòng):\n\n${prevSummary}${toSummarize}`;

    const ai = new GoogleGenAI({ apiKey: k });
    let res = null;
    for (const m of AUX_FALLBACK_MODELS) {
      try {
        res = await ai.models.generateContent({
          model: m,
          contents: promptText,
          config: {
            safetySettings: SAFETY,
            temperature: 0.3,
            thinkingConfig: { thinkingLevel: 'minimal' },
          },
        });
        if (res && res.text) break;
      } catch (mErr) {
        console.warn(`[Auto-Summary] Model ${m} lỗi:`, mErr?.message || mErr);
      }
    }

    if (res && res.text) {
      sessionObj.summaryMemory = res.text.trim();
      sessionObj.lastCondensedLength = chatHistory.length;
      await saveToDB(sessionObj);
      console.log('[Auto-Summary] Đã nén trí nhớ dài hạn thành công:', sessionObj.summaryMemory);
      if (force) showToast('🗜️ Đã nén ngữ cảnh thành công!', 'success');
      renderCompactSummary();
      return true;
    }
    if (force) showToast('⚠️ Model không trả về nội dung tóm tắt.', 'warning');
    return false;
  } catch (e) {
    console.warn('Lỗi tóm tắt bộ nhớ dài:', e);
    if (force) showToast('⚠️ Lỗi khi nén ngữ cảnh: ' + (e?.message || e), 'danger');
    return false;
  }
}

function renderTabs() {
  // Lọc tab theo từ khóa tìm kiếm ở sidebar (nếu có) để có phản hồi trực quan ngay
  let tabsToShow = openTabs;
  const _q = (window.sessionFilter || '').trim().toLowerCase();
  if (_q) {
    const matched = openTabs.filter(tId => {
      const sess = sessions.find(x => x.id === tId);
      return !!sess && sessionMatchesFilter(sess, _q);
    });
    if (matched.length) {
      tabsToShow = matched;
      if (!matched.includes(activeId) && openTabs.includes(activeId))
        tabsToShow = [activeId, ...matched];
    }
  }
  DOM.tabsContainer.innerHTML = tabsToShow
    .map(tId => {
      const s = sessions.find(x => x.id === tId);
      // Nếu phiên không tồn tại trong sessions (đã xóa/chưa load), bỏ qua tab này
      if (!s) return '';
      const dot = s.color ? `<span class="color-dot" style="background:${s.color};"></span>` : '';
      const tabName = s.name || `Phiên ${tId.slice(0, 8)}`;
      return `<div class="tab-item ${tId === activeId ? 'active' : ''}" data-session-id="${escapeHtml(tId)}" data-action="switch-sess" title="${escapeHtml(s.name || '')}">
        ${dot}
        <span>${escapeHtml(tabName)}</span>
        <span class="tab-close" data-session-id="${escapeHtml(tId)}" data-action="close-tab" title="Đóng tab">×</span>
      </div>`;
    })
    .join('');
  ls.setItem('jarvis_tabs', JSON.stringify(openTabs));
  requestAnimationFrame(() => {
    const activeTab = DOM.tabsContainer?.querySelector('.tab-item.active');
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
    }
  });
}

if (typeof switchSess !== 'undefined') window.switchSess = switchSess;
window.closeTab = (id, e) => {
  e.stopPropagation();
  openTabs = openTabs.filter(x => x !== id);
  id === activeId ? (openTabs.length ? switchSess(openTabs[0]) : newSess()) : renderTabs();
};

function renderFolders() {
  // Folders system pruned for simplicity & performance
}

async function loadSess() {
  // Capture saved tabs before any fast-boot clobbering
  const savedTabsRaw = ls.getItem('jarvis_tabs');
  let fastSess = null;
  try {
    const rawFast = ls.getItem('jarvis_fast_boot_session');
    if (rawFast) {
      const parsedFast = JSON.parse(rawFast);
      if (parsedFast && parsedFast.id) fastSess = parsedFast;
    }
  } catch (_) {}
  // Fast-boot: hydrate from cached snapshot for instant render
  if (fastSess) {
    try {
      sessions = [fastSess];
      activeId = fastSess.id;
      try {
        const savedTabs = JSON.parse(savedTabsRaw || '[]');
        if (Array.isArray(savedTabs) && savedTabs.includes(fastSess.id)) {
          openTabs = [fastSess.id];
        } else {
          openTabs = [fastSess.id];
        }
      } catch (_) {
        openTabs = [fastSess.id];
      }
      await switchSess(activeId);
    } catch (e) {
      console.warn('Fast-boot render lỗi:', e);
      try {
        const sp = document.getElementById('jarvis-splash');
        if (sp) sp.style.display = 'none';
      } catch (_) {}
      try {
        if (typeof window.__hideChatSkeleton === 'function') window.__hideChatSkeleton();
      } catch (_) {}
    }
  }
  let d = null;
  try {
    await initDB();
    d = await getAllFromDB();
  } catch (e) {
    console.error('Lỗi khởi động loadSess (DB):', e);
    try {
      const sp = document.getElementById('jarvis-splash');
      if (sp) sp.style.display = 'none';
    } catch (_) {}
    try {
      if (typeof window.__hideChatSkeleton === 'function') window.__hideChatSkeleton();
    } catch (_) {}
    d = [];
  }
  try {
    if ((!d || d.length === 0) && window.JarvisNativeBridge) {
      try {
        const bridge = window.JarvisNativeBridge;
        const raw =
          bridge && typeof bridge.readSessionsBackupFile === 'function'
            ? bridge.readSessionsBackupFile()
            : bridge.getItem('jarvis_sessions_backup');
        if (raw) {
          const nativeSessions = JSON.parse(raw);
          if (Array.isArray(nativeSessions) && nativeSessions.length > 0) {
            for (const s of nativeSessions) await saveToDB(s);
            d = await getAllFromDB();
          }
        }
      } catch (e) {
        console.warn('Khôi phục phiên từ native bridge lỗi:', e);
      }
    }
    if (d && d.length > 0) {
      const fullSessions = d.sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
      const fastActiveId = fastSess ? fastSess.id : null;
      const fastMsgCount = fastSess ? (fastSess.his || []).length : null;
      const fastHasStrippedImage =
        !!fastSess &&
        Array.isArray(fastSess.his) &&
        fastSess.his.some(m => m && m.image && m.imagePending && !m.image.dataUrl);
      sessions = fullSessions;
      // Defer sidebar extras (folders/snippets) to avoid blocking first render
      setTimeout(() => {
        try {
          renderFolders();
        } catch (_) {}
        try {
          if (typeof window.renderSnippets === 'function') window.renderSnippets();
        } catch (_) {}
      }, 0);
      activeId =
        ls.getItem('jarvis_active_id') ||
        ls.getItem('huanmu_active_id') ||
        ls.getItem('javiss_active_id') ||
        sessions[0].id;
      if (!sessions.find(s => s.id === activeId)) activeId = sessions[0].id;
      // Khôi phục các tab đang mở từ lần trước (bảo toàn tab khi tắt/mở lại app)
      try {
        const savedTabs = JSON.parse(savedTabsRaw || '[]');
        if (Array.isArray(savedTabs)) {
          openTabs = savedTabs.filter(id => sessions.some(s => s.id === id));
        }
      } catch (e) {}
      if (!openTabs.length) openTabs = [activeId];
      // Refresh dropdown + tabs
      try {
        renderSel();
      } catch (_) {}
      try {
        renderTabs();
      } catch (_) {}
      const fullActive = sessions.find(s => s.id === activeId);
      const fullMsgCount = fullActive ? (fullActive.his || []).length : 0;
      const needReswitch =
        !fastSess ||
        activeId !== fastActiveId ||
        (fastMsgCount !== null && fullMsgCount !== fastMsgCount) ||
        fastHasStrippedImage;
      if (needReswitch) {
        await switchSess(activeId);
      }
    } else {
      setTimeout(() => {
        try {
          renderFolders();
        } catch (_) {}
        try {
          if (typeof window.renderSnippets === 'function') window.renderSnippets();
        } catch (_) {}
      }, 0);
      if (!fastSess) await newSess();
    }
  } catch (e) {
    console.error('Lỗi khởi động loadSess:', e);
    try {
      const sp = document.getElementById('jarvis-splash');
      if (sp) sp.style.display = 'none';
    } catch (_) {}
    try {
      if (typeof window.__hideChatSkeleton === 'function') window.__hideChatSkeleton();
    } catch (_) {}
    try {
      if (!sessions || sessions.length === 0) await newSess();
    } catch (_) {}
    setTimeout(() => {
      try {
        renderFolders();
      } catch (_) {}
      try {
        if (typeof window.renderSnippets === 'function') window.renderSnippets();
      } catch (_) {}
    }, 0);
  }
}

async function newSess(n) {
  const id = 's_' + Date.now();
  const globalMod =
    (typeof ls !== 'undefined' ? ls : localStorage).getItem('jarvis_global_model') ||
    'gemini-4-hydrogen';
  const globalProv =
    (typeof ls !== 'undefined' ? ls : localStorage).getItem('jarvis_global_model_provider') ||
    (globalMod === 'gemini-4-hydrogen' ? 'google' : null);
  const s = {
    id,
    name: n || `Hội thoại ${sessions.length + 1}`,
    folder: 'Mặc định',
    his: [],
    sys: '',
    mod: globalMod,
    modProvider: globalProv,
    engine: 'stream',
    lastInteractionId: null,
    assignedApiKey: null,
    keySel: 'auto',
    color: null,
    summaryMemory: '',
    lastCondensedLength: 0,
    thk: 'minimal',
    thkMap: {},
    sch: false,
    schEngine: 'tavily',
    mem: true,
    rag: true,
    useGlob: true,
    updatedAt: Date.now(),
    orderIndex: 0,
  };
  sessions.forEach(sess => {
    if (typeof sess.orderIndex === 'number') sess.orderIndex++;
  });
  sessions.unshift(s);
  await saveToDB(s);
  await switchSess(id);
  showToast('➕ Đã tạo phiên mới!');
  if (window.innerWidth <= 768) {
    $('sidebar').classList.remove('active');
    $('sidebar-overlay').classList.remove('active');
  }
}

let __switchSeq = 0;
let __cancelBottomPin = null;

// Trả về true nếu phiên đang mở chưa có tin nhắn nào (dùng để hiển thị empty-state)
function isEmptySession() {
  return !chatHistory || chatHistory.length === 0;
}

// Hiển thị 4 gợi ý nhấn được trong màn hình chat trống. Mỗi gợi ý điền vào ô nhập
// và gửi qua luồng gửi hiện có (cùng sự kiện nút Gửi). Ẩn ngay khi có tin nhắn.
function renderEmptyState() {
  if (!DOM.chat) return;
  const existing = document.getElementById('chat-empty-state');
  if (existing) existing.remove();
  const box = document.createElement('div');
  box.id = 'chat-empty-state';
  box.style.cssText = 'padding:12px;';
  // Bento home dashboard (P6 slice 1) — đọc dữ liệu local, không gọi API lúc boot.
  if (window.JarvisHomeDashboard && typeof window.JarvisHomeDashboard.render === 'function') {
    try {
      window.JarvisHomeDashboard.render(box);
    } catch (e) {
      console.warn('[HomeDashboard] render failed:', e);
      box.innerHTML =
        '<div style="text-align:center;color:var(--text-muted);padding:24px 0;">💬 Chưa có tin nhắn nào. Gõ câu hỏi bên dưới.</div>';
    }
  } else {
    box.innerHTML =
      '<div style="text-align:center;color:var(--text-muted);padding:24px 0;">💬 Chưa có tin nhắn nào. Gõ câu hỏi bên dưới.</div>';
  }
  DOM.chat.appendChild(box);
}

// --- NÚT NHẢY VỀ TIN NHẮN MỚI NHẤT (mobile quick win) ---
let __jumpInit = false;
function initJumpToBottom() {
  if (__jumpInit) return;
  __jumpInit = true;
  const btn = document.getElementById('btn-scroll-to-bottom');
  const chat = DOM.chat;
  if (!btn || !chat) return;
  btn.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
    btn.classList.remove('visible');
  };
  function update() {
    if (!chat) return;
    const atBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 80;
    if (chat.scrollHeight > chat.clientHeight && !atBottom) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }
  chat.addEventListener('scroll', update, { passive: true });
  update();
}

function pinChatToBottom(seq) {
  if (__cancelBottomPin) {
    __cancelBottomPin();
    __cancelBottomPin = null;
  }
  const chat = DOM.chat;
  if (!chat) return;
  let cancelled = false;
  let timers = [];
  const cleanup = () => {
    if (cancelled) return;
    cancelled = true;
    timers.forEach(clearTimeout);
    timers = [];
    ['wheel', 'touchstart', 'pointerdown'].forEach(ev => chat.removeEventListener(ev, cleanup));
    if (__cancelBottomPin === cleanup) __cancelBottomPin = null;
  };
  __cancelBottomPin = cleanup;
  ['wheel', 'touchstart', 'pointerdown'].forEach(ev =>
    chat.addEventListener(ev, cleanup, { passive: true, once: true })
  );
  const apply = (done = false) => {
    if (cancelled || seq !== __switchSeq || !DOM.chat) {
      cleanup();
      return;
    }
    DOM.chat.scrollTop = DOM.chat.scrollHeight;
    if (done) cleanup();
  };
  apply(false);
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => apply(false));
  timers.push(
    setTimeout(() => apply(false), 80),
    setTimeout(() => apply(false), 200),
    setTimeout(() => apply(false), 450),
    setTimeout(() => apply(true), 900)
  );
  // Cuộn xuống đáy sau khi ảnh/media trong tin nhắn tải xong
  const imgs = DOM.chat.querySelectorAll('img');
  imgs.forEach(img => {
    if (!img.complete) {
      const onDone = () => {
        if (seq === __switchSeq && DOM.chat) DOM.chat.scrollTop = DOM.chat.scrollHeight;
      };
      img.addEventListener('load', onDone, { once: true });
      img.addEventListener('error', onDone, { once: true });
    }
  });
}

async function switchSessImpl(id, seq = ++__switchSeq) {
  if (__cancelBottomPin) {
    __cancelBottomPin();
    __cancelBottomPin = null;
  }
  activeId = id;
  ls.setItem('jarvis_active_id', id);
  ls.setItem('huanmu_active_id', id);
  const s = sessions.find(x => x.id === id);
  chatHistory = s && Array.isArray(s.his) ? [...s.his] : [];

  if (s) {
    if (DOM.sysInst) DOM.sysInst.value = s.sys || '';
    // Khôi phục model theo cả provider: model id có thể trùng giữa nhiều provider
    // (vd particle-ai/particle-1:free ở OpenRouter và Kilo), chỉ gán .value sẽ chọn
    // nhầm option đầu tiên.
    if (DOM.model && !window.DynamicProviders?.selectModelOption?.(s.mod, s.modProvider)) {
      DOM.model.value = s.mod || 'gemini-4-hydrogen';
    }
    if (DOM.engineSel) DOM.engineSel.value = s.engine || 'stream';
    setGoogleKeySlot(s.keySel || 'auto');
    // Menu key dùng chung phải theo model của phiên vừa mở (không có sự kiện change)
    if (typeof window.renderKeyPoolMenu === 'function') window.renderKeyPoolMenu();
    // Làm mới nhãn model picker Svelte (không phát 'change' để tránh ghi đè thk/global)
    if (typeof window.__jarvisRefreshModelPicker === 'function') {
      window.__jarvisRefreshModelPicker();
    } else {
      try {
        const sel = document.getElementById('model-select');
        const lbl = document.querySelector('.model-picker-label');
        const opt = sel && sel.options ? sel.options[sel.selectedIndex] : null;
        if (lbl && opt) lbl.textContent = (opt.textContent || '').trim();
      } catch (_) {}
    }
    updateThinkingVisibility();
    // s.thk luôn tương ứng với s.mod; thkMap chỉ dùng khi chuyển model trong cùng phiên
    if (DOM.thinking)
      DOM.thinking.value = s.thk || (s.thkMap && s.mod ? s.thkMap[s.mod] : '') || 'minimal';
    // Nếu phiên cũ lưu mức thinking không còn tồn tại (vd 'none' của Flash Lite), rơi về mức hợp lệ đầu tiên
    if (DOM.thinking && !DOM.thinking.value)
      DOM.thinking.value = DOM.thinking.options[0]?.value || 'minimal';
    // Đồng bộ nhãn mức suy luận trong top bar (slice 1) khi mở lại phiên
    try {
      if (typeof window.__jarvisRefreshHeaderThinking === 'function')
        window.__jarvisRefreshHeaderThinking();
      if (typeof window.__jarvisRefreshHeaderModelPicker === 'function')
        window.__jarvisRefreshHeaderModelPicker();
    } catch (_) {}
    if (DOM.toggleGlob) DOM.toggleGlob.checked = s.useGlob !== false;
    if (DOM.toggleSearch) DOM.toggleSearch.checked = s.sch || false;
    if (typeof window.__syncWebChip === 'function') window.__syncWebChip();
    if (DOM.searchEngineBox) DOM.searchEngineBox.style.display = s.sch ? 'block' : 'none';
    if (DOM.searchEngineSel) DOM.searchEngineSel.value = s.schEngine || 'tavily';
    const isMem = s.mem !== false;
    const isRag = s.rag !== false;
    if (DOM.toggleMemory) DOM.toggleMemory.checked = isMem;
    if (DOM.sessionMemState) {
      DOM.sessionMemState.innerText = isMem ? 'BẬT' : 'TẮT';
      DOM.sessionMemState.style.color = isMem ? 'var(--success)' : 'var(--text-muted)';
    }
    if (DOM.toggleRagEmbedding) DOM.toggleRagEmbedding.checked = isRag;
    if (DOM.ragMemoryState) {
      DOM.ragMemoryState.innerText = isRag ? 'BẬT' : 'TẮT';
      DOM.ragMemoryState.style.color = isRag ? 'var(--success)' : 'var(--text-muted)';
    }
    if (window.JarvisRAG && typeof window.JarvisRAG.updateRagUI === 'function') {
      window.JarvisRAG.updateRagUI(isRag);
    }
  }

  if (DOM.chat) DOM.chat.innerHTML = '';
  // Phase 1 (A3 + A4): chunked hydration + windowed render (cap ~60 tin DOM).
  // Chỉ render cửa sổ cuối VIRT_WINDOW tin; tin cũ hơn tải theo nhu cầu qua nút
  // "Tải thêm tin nhắn cũ" để giảm DOM node trên phiên dài.
  const VIRT_WINDOW = 60;
  const __total = chatHistory.length;
  // Khi phiên chưa có tin nhắn: hiển thị gợi ý nhấn được (empty-state), ẩn khi có tin nhắn.
  if (__total === 0) renderEmptyState();
  window.__renderedStart = Math.max(0, __total - VIRT_WINDOW);
  const __rs = window.__renderedStart;
  if (__rs > 0) {
    const __btn = document.createElement('button');
    __btn.id = 'load-older-btn';
    __btn.className = 'btn';
    __btn.style.cssText = 'display:block;margin:8px auto;font-size:0.8rem;';
    __btn.textContent = '⬆️ Tải thêm ' + __rs + ' tin nhắn cũ';
    __btn.onclick = loadOlderMessages;
    DOM.chat.appendChild(__btn);
  }
  const __batchSize = 12;
  const __renderOne = async j => {
    try {
      await appendMsg(
        chatHistory[j].role === 'model' ? 'bot' : 'user',
        chatHistory[j].text || '',
        j,
        true
      );
    } catch (err) {
      console.error('Lỗi vẽ tin nhắn ' + j, err);
    }
  };
  const __idle = () =>
    new Promise(resolve => {
      if (typeof requestIdleCallback === 'function')
        requestIdleCallback(() => resolve(), { timeout: 50 });
      else setTimeout(resolve, 16);
    });
  const __firstEnd = Math.min(__rs + __batchSize, __total);
  for (let j = __rs; j < __firstEnd; j++) {
    if (seq !== __switchSeq) return;
    await __renderOne(j);
  }
  if (seq !== __switchSeq) return;
  if (window.JarvisPerf && !window.JarvisPerf.marks['first-render'])
    window.JarvisPerf.mark('first-render');
  try {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  } catch (_) {}
  let __idx = __firstEnd;
  while (__idx < __total) {
    const __end = Math.min(__idx + __batchSize, __total);
    for (let j = __idx; j < __end; j++) {
      if (seq !== __switchSeq) return;
      await __renderOne(j);
    }
    __idx = __end;
    if (seq !== __switchSeq) return;
    if (__idx < __total) await __idle();
    if (seq !== __switchSeq) return;
  }
  renderPendingQueue();
  if (window.__jarvisBootRender) window.__jarvisBootRender = false;
  renderSel();
  if (!openTabs.includes(id)) openTabs.push(id);
  renderTabs();
  pinChatToBottom(seq);
  initJumpToBottom();
}

// Chuyển phiên: gọi trực tiếp, không bọc View Transitions (cross-fade toàn document gây trễ).
async function switchSess(id) {
  if (!id) return;
  const target = sessions.find(s => s.id === id);
  if (!target) {
    console.warn('[switchSess] Phiên không tồn tại:', id);
    return;
  }
  const seq = ++__switchSeq;
  await switchSessImpl(id, seq);
}

// Phase 1 (A4): tải thêm tin nhắn cũ hơn cửa sổ đã render (giữ vị trí cuộn).
async function loadOlderMessages() {
  const __rs = window.__renderedStart || 0;
  if (__rs <= 0) return;
  const btn = document.getElementById('load-older-btn');
  const oldScrollHeight = DOM.chat.scrollHeight;
  const oldScrollTop = DOM.chat.scrollTop;
  const VIRT_WINDOW = 60;
  const newStart = Math.max(0, __rs - VIRT_WINDOW);
  if (btn) btn.remove();
  const frag = document.createDocumentFragment();
  const batchSize = 12;
  let idx = newStart;
  while (idx < __rs) {
    const end = Math.min(idx + batchSize, __rs);
    for (let j = idx; j < end; j++) {
      try {
        await appendMsg(
          chatHistory[j].role === 'model' ? 'bot' : 'user',
          chatHistory[j].text || '',
          j,
          true,
          frag
        );
      } catch (err) {
        console.error('Lỗi vẽ tin nhắn ' + j, err);
      }
    }
    idx = end;
    if (idx < __rs) {
      await new Promise(resolve => {
        if (typeof requestIdleCallback === 'function')
          requestIdleCallback(() => resolve(), { timeout: 50 });
        else setTimeout(resolve, 16);
      });
    }
  }
  DOM.chat.insertBefore(frag, DOM.chat.firstChild);
  if (
    window.JarvisMessageGrouping &&
    typeof window.JarvisMessageGrouping.refreshAll === 'function'
  ) {
    window.JarvisMessageGrouping.refreshAll(DOM.chat);
  }
  window.__renderedStart = newStart;
  if (newStart > 0) {
    const newBtn = document.createElement('button');
    newBtn.id = 'load-older-btn';
    newBtn.className = 'btn';
    newBtn.style.cssText = 'display:block;margin:8px auto;font-size:0.8rem;';
    newBtn.textContent = '⬆️ Tải thêm ' + newStart + ' tin nhắn cũ';
    newBtn.onclick = loadOlderMessages;
    DOM.chat.insertBefore(newBtn, DOM.chat.firstChild);
  }
  DOM.chat.scrollTop = oldScrollTop + (DOM.chat.scrollHeight - oldScrollHeight);
}

// Lọc phiên theo từ khoá gõ ở ô tìm kiếm sidebar (tên phiên, model đã dùng, nội dung tin nhắn)
// Wave 3B: sessionFilter thuộc session-store.svelte.ts (window.__jarvisSessionStore);
// bản fallback dưới đây chỉ dùng khi chạy test/không có Svelte island.
function sessionMatchesFilter(s, q) {
  if (!s) return false;
  if (
    String(s.name || '')
      .toLowerCase()
      .includes(q)
  )
    return true;
  return (s.his || []).some(m => {
    if (
      String(m.model || '')
        .toLowerCase()
        .includes(q)
    )
      return true;
    return String(m.text || '')
      .toLowerCase()
      .includes(q);
  });
}

function renderSel() {
  // Wave 3B: khi Svelte session store đã cài, Sidebar.svelte tự render danh sách phiên
  // và số tin nhắn reactive; không ghi đè DOM của island nữa.
  if (window.__jarvisSessionStore) {
    return;
  }
  const q = (window.sessionFilter || '').trim().toLowerCase();
  let v = sessions;
  if (q) {
    const matched = sessions.filter(s => sessionMatchesFilter(s, q));
    // Luôn giữ phiên đang mở trong danh sách để ô select không bị trống
    const active = sessions.find(s => s.id === activeId);
    v = active && !matched.includes(active) ? [active, ...matched] : matched;
  }

  // Tạo HTML options mới
  const newHtml = v.length
    ? v
        .map(s => {
          const dot = s.pinned ? '📌 ' : s.color ? '● ' : '';
          return `<option value="${escapeHtml(s.id)}" ${s.id === activeId ? 'selected' : ''}>${dot}${escapeHtml(s.name)}</option>`;
        })
        .join('')
    : '<option value="">(Không có phiên khớp)</option>';

  // Chỉ cập nhật DOM nếu HTML thay đổi (tránh flicker, giữ focus/selection)
  if (DOM.selSession.innerHTML !== newHtml) {
    DOM.selSession.innerHTML = newHtml;
  }
  // Đảm bảo value đúng (trường hợp option đã có selected nhưng value chưa khớp)
  if (activeId && DOM.selSession.value !== activeId) {
    DOM.selSession.value = activeId;
  }

  const curS = sessions.find(x => x.id === activeId);
  const kInfo =
    curS?.engine === 'interactions' && curS?.assignedApiKey
      ? ` • 🔒 Ghim Key ${apiKeys.indexOf(curS.assignedApiKey) + 1}`
      : '';
  $('session-msg-count').innerText = `${chatHistory.length} tin nhắn${kInfo}`;
}

if (typeof tryAutoNameSession !== 'undefined') window.tryAutoNameSession = tryAutoNameSession;
if (typeof renderCompactSummary !== 'undefined') window.renderCompactSummary = renderCompactSummary;
if (typeof condenseSessionMemory !== 'undefined')
  window.condenseSessionMemory = condenseSessionMemory;
if (typeof renderTabs !== 'undefined') window.renderTabs = renderTabs;
if (typeof renderFolders !== 'undefined') window.renderFolders = renderFolders;
if (typeof loadSess !== 'undefined') window.loadSess = loadSess;
if (typeof newSess !== 'undefined') window.newSess = newSess;
if (typeof switchSess !== 'undefined') window.switchSess = switchSess;
if (typeof sessionMatchesFilter !== 'undefined') window.sessionMatchesFilter = sessionMatchesFilter;
if (typeof renderSel !== 'undefined') window.renderSel = renderSel;

document.addEventListener('click', e => {
  const closeBtn = e.target.closest('[data-action="close-tab"]');
  if (closeBtn) {
    e.stopPropagation();
    const id = closeBtn.dataset.sessionId;
    if (typeof window.closeTab === 'function') window.closeTab(id, e);
    return;
  }
  const tab = e.target.closest('[data-action="switch-sess"]');
  if (tab) {
    const id = tab.dataset.sessionId;
    if (typeof window.switchSess === 'function') window.switchSess(id);
  }
});
