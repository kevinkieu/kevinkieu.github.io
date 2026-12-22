/* App lifecycle and action wiring extracted from app.js. */
(function () {
  'use strict';

  const DOM = window.DOM;
  const appSwitchSess = window.switchSess;

  // Init Web Share Target & Shortcuts listener and Storage estimation
  handleIncomingWebShare();

  // [Quản lý Key Quota Modal & Events đã được chuyển sang js/quota.js]

  // Auto-sync & refresh quota when switching back to tab (Mobile / Desktop)
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      updateKeyQuotaUI();
      const lastSync = Number(ls.getItem('jarvis_gist_last_sync_timestamp') || 0);
      if (Date.now() - lastSync > 30000 && ls.getItem('jarvis_auto_sync_cloud') !== 'false') {
        if (typeof window.JarvisSync?.performSmartSync === 'function') {
          window.JarvisSync.performSmartSync({ silent: true }).catch(() => {});
        }
      }
    }
  });

  // Đảm bảo cuộn chuột & kéo thả ngang PC được gắn đầy đủ
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.enableHorizontalScrollAndDrag($('tabs-container'));
      window.enableHorizontalScrollAndDrag(document.querySelector('.input-tools-scroll'));
      window.enableHorizontalScrollAndDrag($('image-preview-grid'));
    });
  } else {
    window.enableHorizontalScrollAndDrag($('tabs-container'));
    window.enableHorizontalScrollAndDrag(document.querySelector('.input-tools-scroll'));
    window.enableHorizontalScrollAndDrag($('image-preview-grid'));
  }

  // ==========================================
  // KHỐI: MAX CARE • NHẮC UỐNG THUỐC (Đã tách sang js/medication.js)
  // ==========================================

  // [Đã tách sang js/modal-lifecycle.js (Wave C)]
  // closeActiveModal — phím Back Android; module tự gắn window.closeActiveModal khi load.

  // ==========================================================================
  // OFFLINE QUEUE FLUSH HANDLER
  // Được gọi bởi js/offline-queue.js khi SW báo có mạng trở lại (FLUSH_OFFLINE_QUEUE)
  // ==========================================================================
  window.__jarvisSendQueuedMessage = async function (item) {
    // Gọi lại luồng gửi tin nhắn chính với nội dung từ hàng đợi
    const { text, txtContent, model, engine, sessionId } = item;
    if (!text && !txtContent) return;

    // Tạm thời chuyển sang phiên đó nếu khác
    const wasActive = activeId === sessionId;
    if (!wasActive && sessions.some(s => s.id === sessionId)) {
      appSwitchSess(sessionId);
    }

    // Set model/engine
    if (model) DOM.model.value = model;
    if (engine) DOM.engineSel.value = engine;

    // Điền nội dung vào input
    DOM.input.value = text;
    if (txtContent) {
      // Gắn nội dung văn bản (từ file) - giả định processUploadFiles có thể xử lý
      // Ở đây chỉ ghi nhận để sendMessage dùng
      window.__jarvisQueuedTxtContent = txtContent;
    }

    // Gửi tin nhắn (gọi hàm sendMessage nội bộ)
    // sendMessage là handler chính của nút Gửi (DOM.sendBtn.onclick)
    // Ta gọi trực tiếp logic gửi thay vì click nút để tránh double-trigger
    await sendMessage();

    // Khôi phục input
    DOM.input.value = '';
    window.__jarvisQueuedTxtContent = null;

    // Trở về phiên cũ nếu cần
    if (!wasActive && sessions.some(s => s.id === activeId)) {
      appSwitchSess(activeId);
    }
  };

  // Hàm gửi tin nhắn nội bộ (trích xuất từ DOM.sendBtn.onclick)
  async function sendMessage() {
    // Logic gửi tin nhắn - gọi lại handler của nút Gửi
    // Phải tạo AbortController mới
    abortController = new AbortController();
    isProcessing = true;

    try {
      // Lấy nội dung từ input (đã được set ở __jarvisSendQueuedMessage)
      const rawMsg = DOM.input.value.trim();
      const msg = rawMsg;
      const txtContent = window.__jarvisQueuedTxtContent || '';
      const filesData = []; // Offline queue chỉ lưu tin nhắn văn bản

      if (!msg && !filesData.length && !txtContent) return;

      // Gọi lại logic sendMessage từ send-pipeline.js
      // send-pipeline.js là module riêng, ta phải gọi hàm export của nó
      // Vì send-pipeline.js gán DOM.sendBtn.onclick, ta trigger click đó
      window.dispatchEvent(new CustomEvent('jarvis:composer-send'));

      // Đợi cho đến khi isProcessing = false
      while (isProcessing) {
        await new Promise(r => setTimeout(r, 50));
      }
    } catch (e) {
      console.warn('[Offline flush] sendMessage error:', e);
      isProcessing = false;
      throw e;
    }
  }

  // P4: populate #live-voice-select từ GEMINI_TTS_VOICES (tts-voices.js — static, luôn có mặt)
  // Giữ giọng đang chọn (từ ls 'live_voice_name'); fallback nếu danh sách chưa load.
  const populateLiveVoiceSelect = () => {
    const sel = $('live-voice-select');
    if (!sel) return;
    const current = ls.getItem('live_voice_name') || sel.value || 'Charon';
    const voices =
      window.GEMINI_TTS_VOICES ||
      (window.JarvisTTS && window.JarvisTTS.getVoices ? window.JarvisTTS.getVoices() : null);
    if (!voices || !voices.length) return;
    sel.innerHTML = '';
    const maleGroup = document.createElement('optgroup');
    maleGroup.label = 'Nam';
    const femaleGroup = document.createElement('optgroup');
    femaleGroup.label = 'Nữ';
    voices.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = v.label || v.name;
      if (v.gender === 'female') femaleGroup.appendChild(opt);
      else maleGroup.appendChild(opt);
      if (v.name === current) opt.selected = true;
    });
    sel.appendChild(maleGroup);
    sel.appendChild(femaleGroup);
    if (sel.value !== current) sel.value = current;
  };

  // Khởi tạo Max Medication Reminder khi DOM sẵn sàng (defer sau first paint để không chặn render)
  const launchAppInits = () => {
    const run = () => {
      populateLiveVoiceSelect();
      if (typeof window.initMaxMedicationReminder === 'function')
        window.initMaxMedicationReminder();
      if (window.JarvisNativeBridge && typeof window.JarvisNativeBridge.onAppReady === 'function') {
        try {
          window.JarvisNativeBridge.onAppReady();
        } catch (e) {}
      }
    };
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 300);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', launchAppInits);
  } else {
    setTimeout(launchAppInits, 80);
  }

  // Phase D: File Handling API — nhận file do OS mở bằng app
  if ('launchQueue' in window && typeof window.launchQueue.setConsumer === 'function') {
    try {
      window.launchQueue.setConsumer(async launchParams => {
        const files = launchParams && launchParams.files ? launchParams.files : [];
        if (!files.length) return;
        try {
          const fileHandles = await Promise.all(files.map(f => f.getFile()));
          if (typeof window.processUploadFiles === 'function') {
            await window.processUploadFiles(fileHandles);
          } else {
            console.warn('[FileHandling] processUploadFiles chưa sẵn sàng');
          }
        } catch (e) {
          console.warn('[FileHandling] lỗi:', e);
          if (typeof window.showToast === 'function')
            window.showToast('Không mở được tệp.', 'danger');
        }
      });
    } catch (e) {
      console.warn('[FileHandling] setConsumer lỗi:', e);
    }
  }

  document.addEventListener('click', e => {
    const toggleDp = e.target.closest('[data-action="toggle-dp-section"]');
    if (toggleDp) {
      if (typeof window.toggleDpSection === 'function') window.toggleDpSection();
      return;
    }
    const exportClean = e.target.closest('[data-action="export-clean-article"]');
    if (exportClean) {
      if (typeof window.exportCleanArticle === 'function') window.exportCleanArticle();
      return;
    }
    const exportPdf = e.target.closest('[data-action="export-chat-pdf"]');
    if (exportPdf) {
      if (typeof window.exportChatPDF === 'function') window.exportChatPDF();
      return;
    }
    const exportDoc = e.target.closest('[data-action="export-chat-doc"]');
    if (exportDoc) {
      if (typeof window.exportChatDoc === 'function') window.exportChatDoc();
      return;
    }
    const exportAll = e.target.closest('[data-action="export-all-sessions"]');
    if (exportAll) {
      if (typeof window.exportAllSessions === 'function') window.exportAllSessions();
      return;
    }
    const triggerImport = e.target.closest('[data-action="trigger-import-all"]');
    if (triggerImport) {
      const input = document.getElementById('import-all-input');
      if (input) input.click();
      return;
    }
    const clearActive = e.target.closest('[data-action="clear-active-session"]');
    if (clearActive) {
      if (typeof window.clearActiveSession === 'function') window.clearActiveSession();
    }
  });
  window.JarvisPerf?.mark('app-ready');
})();
