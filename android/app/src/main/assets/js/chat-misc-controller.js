/* ==========================================================================
   Jarvis AI - Chat Misc Controllers (Wave C split từ js/app.js)
   Gom nhóm controller UI & system instruction (~273 dòng):
   - Desktop drag & drop support (dropOverlay, dragenter/leave/over/drop)
   - Prompt Enhance button (#btn-enhance-prompt)
   - __openSidebar / __closeSidebar + delegation toggle/close/overlay
   - getDynamicSI (ghép system instruction từ PersonaConfig + context)
   - window.exportCleanArticle
   - window.applySnippet + btnToggleSnippets
   - Clipboard paste (screenshots & images)
   Pure move, zero behavior change. Chạy sau app.js (cần DOM proxy & globals).
   ========================================================================== */

// --- DESKTOP DRAG & DROP SUPPORT ---
const dropOverlay = $('drop-overlay');
let dragCounter = 0;
window.addEventListener('dragenter', e => {
  e.preventDefault();
  dragCounter++;
  if (e.dataTransfer?.types?.includes('Files')) {
    dropOverlay.style.display = 'flex';
  }
});
window.addEventListener('dragleave', e => {
  e.preventDefault();
  dragCounter--;
  if (dragCounter <= 0) {
    dragCounter = 0;
    dropOverlay.style.display = 'none';
  }
});
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', async e => {
  e.preventDefault();
  dragCounter = 0;
  dropOverlay.style.display = 'none';
  if (e.dataTransfer?.files?.length) {
    await processUploadFiles(Array.from(e.dataTransfer.files));
    showToast(`📎 Đã đính kèm ${e.dataTransfer.files.length} tệp từ kéo thả!`);
  }
});

// --- PROMPT ENHANCE BUTTON ---
if ($('btn-enhance-prompt'))
  $('btn-enhance-prompt').onclick = async () => {
    const txt = DOM.input.value.trim();
    if (!txt) return showToast('Nhập prompt trước khi Enhance!', 'warning');
    const k = getSessionApiKey(sessions.find(x => x.id === activeId));
    if (!k) return showToast('Cần Google Key để Enhance!', 'danger');
    if (typeof window.ensureGoogleGenAI === 'function') {
      try {
        await window.ensureGoogleGenAI();
      } catch (_) {}
    }
    if (!window.GoogleGenAI) return showToast('Chưa nạp thư viện GoogleGenAI.', 'danger');
    $('btn-enhance-prompt').innerText = '⏳...';
    try {
      const modelsToTry = window.AUX_FALLBACK_MODELS || [FLASH_LITE_MODEL];
      let res = null;
      for (const m of modelsToTry) {
        try {
          res = await new GoogleGenAI({ apiKey: k }).models.generateContent({
            model: m,
            contents: `Hãy tối ưu và mở rộng câu lệnh prompt sau đây để rõ ràng, chi tiết, chuyên nghiệp và hiệu quả nhất khi gửi cho AI:\\n\\n"${txt}"\\n\\nChỉ trả về duy nhất nội dung prompt đã được tối ưu, không giải thích gì thêm.`,
            config: {
              safetySettings: SAFETY,
              maxOutputTokens: 400,
              ...(!/^gemini-3\.[15]-flash-lite/.test(m)
                ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                : {}),
            },
          });
          if (res && res.text) break;
        } catch (e) {
          console.warn('Enhance failed on', m, e?.message || e);
        }
      }
      if (res && res.text) {
        DOM.input.value = res.text.trim();
        DOM.input.dispatchEvent(new Event('input'));
        showToast('🪄 Đã tối ưu hóa Prompt!');
      } else {
        showToast('Lỗi Enhance: không nhận được phản hồi', 'danger');
      }
    } catch (err) {
      showToast('Lỗi Enhance: ' + err.message, 'danger');
    } finally {
      $('btn-enhance-prompt').innerHTML =
        `<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Enhance`;
    }
  };

const __openSidebar = () => {
  const sb = document.getElementById('sidebar') || $('sidebar');
  const ov = document.getElementById('sidebar-overlay') || $('sidebar-overlay');
  if (sb) sb.classList.add('active');
  if (ov) ov.classList.add('active');
};
const __closeSidebar = () => {
  const sb = document.getElementById('sidebar') || $('sidebar');
  const ov = document.getElementById('sidebar-overlay') || $('sidebar-overlay');
  if (sb) sb.classList.remove('active');
  if (ov) ov.classList.remove('active');
};
// Delegation: hoạt động kể cả khi nút được render sau (island mount trễ trên WebView cũ).
// Không gắn thêm onclick trực tiếp để tránh gọi __openSidebar/__closeSidebar hai lần mỗi cú chạm.
if (!window.__jarvisSidebarDelegated) {
  window.__jarvisSidebarDelegated = true;
  document.addEventListener('click', e => {
    try {
      const tgt = e.target;
      if (tgt && typeof tgt.closest === 'function' && tgt.closest('#toggle-sidebar-btn')) {
        __openSidebar();
        return;
      }
      if (tgt && typeof tgt.closest === 'function' && tgt.closest('#close-sidebar-btn')) {
        __closeSidebar();
        return;
      }
      if (tgt === document.getElementById('sidebar-overlay')) {
        __closeSidebar();
      }
    } catch (_) {}
  });
}
// [openSettingsModal + danh mục Cài đặt + refreshDiagnostics: đã tách sang js/settings-modal-controller.js (Wave C)]
// Nút #btn-open-settings vẫn gán tại đây; gọi window.openSettingsModal (stub module-loader nạp lazy).
if ($('btn-open-settings')) $('btn-open-settings').onclick = () => window.openSettingsModal();

const getDynamicSI = (ragSnippet = '') => {
  const cs = sessions.find(x => x.id === activeId);
  // "Con người" của Jarvis lấy từ js/persona-config.js (Settings → Tính cách),
  // không còn viết cứng chuỗi quy tắc trong file này.
  const persona =
    window.PersonaConfig && typeof window.PersonaConfig.get === 'function'
      ? window.PersonaConfig.get()
      : null;
  const b =
      DOM.sysInst?.value?.trim() ||
      cs?.sys?.trim() ||
      (persona ? persona.identity : '') ||
      'Bạn là Jarvis AI - trợ lý thông minh và chuẩn xác.',
    g =
      DOM.globContext?.value ||
      ls.getItem('jarvis_global_context') ||
      ls.getItem('huanmu_global_context') ||
      '';

  const memorySnippet =
    cs?.summaryMemory && DOM.toggleAutoSummary?.checked !== false
      ? `\n\n[BỐI CẢNH DÀI HẠN ĐÃ TÓM TẮT TỪ CÁC TIN CŨ]:\n${cs.summaryMemory}\n`
      : '';

  const pinnedMsgs = chatHistory.filter(x => x.pinned);
  const pinnedSnippet = pinnedMsgs.length
    ? `\n\n[CÁC CHỈ THỊ VÀ DỮ LIỆU CỐT LÕI ĐÃ ĐƯỢC NGƯỜI DÙNG GHIM - BẮT BUỘC LUÔN GHI NHỚ VÀ TUÂN THỦ]:\n` +
      pinnedMsgs
        .map(
          (m, idx) =>
            `--- [Mục ghim #${idx + 1} (${m.role === 'user' ? 'Người dùng' : 'Jarvis AI'})]:\n${stripThinkingForCopy(m.text)}`
        )
        .join('\n\n') +
      '\n'
    : '';

  const ragBlock = ragSnippet ? `\n\n${ragSnippet}\n` : '';

  const timeInstruction =
    !persona || persona.timeRule !== false
      ? window.PersonaConfig && typeof window.PersonaConfig.buildTimeRule === 'function'
        ? window.PersonaConfig.buildTimeRule(new Date())
        : ''
      : '';

  const extraRules = [];
  if (persona && persona.tone) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildToneRule === 'function'
        ? window.PersonaConfig.buildToneRule(persona.tone)
        : `[PHONG CÁCH & CÁCH XƯNG HÔ NGƯỜI DÙNG MUỐN]:\n${persona.tone}`
    );
  }
  if (!persona || persona.privacyRule !== false) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildPrivacyRule === 'function'
        ? window.PersonaConfig.buildPrivacyRule()
        : '[QUY TẮC ỨNG XỬ TẾ NHỊ]: Không tự tiện nhắc đến thông tin gia đình, đời tư, con cái hay người thân nếu người dùng không chủ động hỏi.'
    );
  }
  if (!persona || persona.thinkingRule !== false) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildThinkingRule === 'function'
        ? window.PersonaConfig.buildThinkingRule()
        : '[QUY TẮC TRẢ LỜI CỦA MÔ HÌNH SUY LUẬN (THINKING)]: Sau khi hoàn tất suy luận nội bộ, bạn BẮT BUỘC PHẢI viết câu trả lời hoàn chỉnh cho người dùng.'
    );
  }
  const extraBlock = extraRules.filter(Boolean).join('\n\n');

  const personalBlock = window.Personalization?.buildPromptBlock?.() || '';

  const hasCustomSI = !!DOM.sysInst?.value?.trim();
  const card =
    persona && window.PersonaConfig && typeof window.PersonaConfig.buildCard === 'function'
      ? window.PersonaConfig.buildCard(persona, { hasCustomSI })
      : '';

  return `${timeInstruction ? timeInstruction + '\n\n' : ''}[CHỈ THỊ HỆ THỐNG]:\n${card ? card + '\n\n' : ''}${DOM.toggleGlob?.checked !== false && g ? '--- TOÀN CỤC: ' + g + '\n' : ''}--- RIÊNG: ${b}${memorySnippet}${pinnedSnippet}${ragBlock}${extraBlock ? '\n\n' + extraBlock : ''}${personalBlock ? '\n\n' + personalBlock : ''}`;
};

window.exportCleanArticle = () => {
  const m = chatHistory.filter(x => x.role === 'model').map(x => x.text);
  m.length
    ? window.saveOrShareBlob(
        new Blob([`# Jarvis AI - Bài viết trích xuất\n\n` + m.join('\n\n---\n\n')], {
          type: 'text/markdown',
        }),
        `JarvisAI_Export_${Date.now()}.md`
      )
    : showToast('Hội thoại trống!', 'warning');
};

window.applySnippet = p => {
  if (DOM.input) {
    DOM.input.value = p + '\n' + DOM.input.value;
    DOM.input.dispatchEvent(new Event('input'));
    DOM.input.focus();
  }
  DOM.snippetsContainer.style.display = 'none';
};
if (DOM.btnToggleSnippets?.onclick)
  DOM.btnToggleSnippets.onclick = () =>
    (DOM.snippetsContainer.style.display =
      DOM.snippetsContainer.style.display === 'flex' ? 'none' : 'flex');

// [fileUpload: đã tách sang js/attachment-intake.js (Wave C)]
// [btnAddUrl (URL/YouTube): đã tách sang js/attachment-intake.js (Wave C)]
if ($('btn-paste-clipboard'))
  $('btn-paste-clipboard').onclick = async () => {
    try {
      const is = await navigator.clipboard.read();
      let h = false;
      for (const i of is) {
        if (i.types.some(t => t.startsWith('image/'))) {
          const b = await i.getType('image/png');
          filesData.push(new File([b], 'paste.png', { type: b.type }));
          renderFiles();
          h = true;
        }
      }
      if (!h) {
        const t = await navigator.clipboard.readText();
        if (t && DOM.input) {
          DOM.input.value += (DOM.input.value ? '\n' : '') + t;
          h = true;
        }
      }
      if (h) {
        DOM.input?.dispatchEvent(new Event('input'));
        showToast('Đã dán từ Clipboard!');
      }
    } catch {
      showToast('Lỗi truy cập Clipboard', 'danger');
    }
  };

// [Đã tách sang js/modal-lifecycle.js (Wave C)]
// closeModals + close-btn/backdrop/Escape + focus trap; module tự cài listeners khi load.

// [Storage Manager: js/storage-manager.js tự khởi tạo]

// CLIPBOARD PASTE (SCREENSHOTS & IMAGES)
window.addEventListener('paste', async e => {
  const items = e.clipboardData?.items;
  if (!items) return;
  const imgs = [];
  for (const it of items) {
    if (it.type.startsWith('image/')) {
      const fl = it.getAsFile();
      if (fl) imgs.push(fl);
    }
  }
  if (imgs.length) {
    await processUploadFiles(imgs);
    showToast(`Đã dán ${imgs.length} ảnh từ Clipboard!`, 'info');
  }
});

// Expose getDynamicSI cho các module classic (send-pipeline.js, engines) dùng bare global.
if (typeof getDynamicSI !== 'undefined') window.getDynamicSI = getDynamicSI;
