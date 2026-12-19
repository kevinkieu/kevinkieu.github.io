/* ==========================================================================
   Jarvis AI - Web Share Target & Shortcuts Controller
   ========================================================================== */

(function () {
  'use strict';

  const $ = id => document.getElementById(id);

  // --- WEB SHARE TARGET MODAL ---
  function closeShareTargetModal() {
    const modal = $('share-target-modal');
    if (!modal) return false;
    if (modal.open && window.__jarvisTopModalDialog?.() !== modal) return false;
    return window.__jarvisCloseModalDialog?.(modal) || false;
  }

  function bindShareTargetDialogEvents(modal) {
    if (modal.__jarvisDialogEventsBound) return;
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        closeShareTargetModal();
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) closeShareTargetModal();
    });
    const closeBtn = modal.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (window.__jarvisTopModalDialog?.() === modal) closeShareTargetModal();
      });
    }
  }

  function openShareTargetModal(content, detectedUrl) {
    const modal = $('share-target-modal');
    const prevBox = $('share-preview-content');
    const urlInd = $('share-url-indicator');
    const urlTxt = $('share-detected-url');
    const btnExtract = $('btn-share-extract-now');
    const btnInsert = $('btn-share-insert-input');
    const showToast = window.showToast;

    if (!modal) return;
    bindShareTargetDialogEvents(modal);
    prevBox.innerText = content;

    if (detectedUrl) {
      urlInd.style.display = 'block';
      urlTxt.innerText = detectedUrl;
      btnExtract.style.display = 'block';
      btnExtract.onclick = async () => {
        closeShareTargetModal();
        await processSharedUrl(detectedUrl);
      };
    } else {
      urlInd.style.display = 'none';
      btnExtract.style.display = 'none';
    }

    btnInsert.onclick = () => {
      closeShareTargetModal();
      const input = $('user-input');
      if (input) {
        input.value = (input.value ? input.value + '\n\n' : '') + content;
        input.focus();
      }
      if (showToast) showToast('💬 Đã đưa nội dung vào ô nhập liệu!');
    };

    window.__jarvisOpenModalDialog?.(modal);
  }

  // --- PROCESS SHARED URL ---
  async function processSharedUrl(url) {
    const showToast = window.showToast;
    if (showToast) showToast('⏳ Đang bóc tách nội dung liên kết...', 'warning');
    try {
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const yt = await window.extractYouTubeContent(url);
        const sessions = window.sessions || [];
        const activeId = window.activeId;
        const getSessionApiKey = window.getSessionApiKey;
        const FLASH_LITE_MODEL = window.FLASH_LITE_MODEL;
        const SAFETY = window.SAFETY;
        const txtContent = window.txtContent;
        const DOM = window.DOM;
        const escapeHtml = window.escapeHtml;
        const updateTokenCount = window.updateTokenCount;

        const cs = sessions.find(x => x.id === activeId);
        const k = typeof getSessionApiKey === 'function' ? getSessionApiKey(cs) : null;
        let summary = '';
        if (typeof window.ensureGoogleGenAI === 'function') {
          try {
            await window.ensureGoogleGenAI();
          } catch (_) {}
        }
        if (k && window.GoogleGenAI) {
          try {
            const modelsToTry = window.AUX_FALLBACK_MODELS || [FLASH_LITE_MODEL];
            let res = null;
            for (const m of modelsToTry) {
              try {
                res = await new window.GoogleGenAI({ apiKey: k }).models.generateContent({
                  model: m,
                  contents:
                    'Phân tích và tóm tắt chi tiết video YouTube sau:\n- Tiêu đề: ' +
                    yt.title +
                    '\n- Kênh: ' +
                    yt.author +
                    '\n- Link: ' +
                    url +
                    '\n' +
                    (yt.content ? yt.content : '') +
                    '\nHãy nêu rõ chủ đề chính, các luận điểm nổi bật và ý nghĩa của video. Tuyệt đối KHÔNG từ chối là không xem được video.',
                  config: {
                    safetySettings: SAFETY,
                    maxOutputTokens: 700,
                    thinkingConfig: { thinkingLevel: 'minimal' },
                  },
                });
                if (res && res.text) break;
              } catch (e) {
                console.warn('YouTube summary (share) failed on', m, e?.message || e);
              }
            }
            if (res && res.text) summary = res.text;
            else summary = 'Tiêu đề: ' + yt.title + ' (Kênh: ' + yt.author + ')';
          } catch (e) {
            summary = 'Tiêu đề: ' + yt.title + ' (Kênh: ' + yt.author + ')';
          }
        }
        window.txtContent +=
          '\n[YouTube: ' + yt.title + ' - ' + yt.author + ' (' + url + ')]:\n' + summary + '\n';
        if (DOM.textFileList)
          DOM.textFileList.innerHTML +=
            '📺 YouTube: ' + escapeHtml(yt.title.substring(0, 24)) + '...<br>';
      } else {
        const ext = await window.extractWebPageContent(url);
        window.txtContent +=
          '\n[Nội dung ' + url + ' qua ' + ext.source + ']:\n' + ext.content + '\n';
        const DOM = window.DOM;
        if (DOM.textFileList)
          DOM.textFileList.innerHTML +=
            '🌐 ' + ext.source + ' (' + url.substring(0, 30) + '...)<br>';
      }
      const DOM = window.DOM;
      const filesData = window.filesData || [];
      if (DOM.previewBox) DOM.previewBox.style.display = 'block';
      if (DOM.fileCount) DOM.fileCount.innerText = filesData.length + (window.txtContent ? 1 : 0);
      if (typeof updateTokenCount === 'function') updateTokenCount();
      if (showToast) showToast('✅ Đã bóc tách nội dung liên kết chia sẻ!', 'success');
    } catch (e) {
      if (showToast) showToast('Lỗi bóc tách: ' + e.message, 'danger');
    }
  }

  // --- HANDLE INCOMING WEB SHARE ---
  function handleIncomingWebShare() {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('action');

    if (action === 'live') {
      window.history.replaceState({}, document.title, window.location.pathname);
      if (typeof window.startLiveVoiceCall === 'function') {
        setTimeout(() => window.startLiveVoiceCall(), 300);
      }
      return;
    }
    if (action === 'tts') {
      window.history.replaceState({}, document.title, window.location.pathname);
      if (typeof window.openTTSStudioModal === 'function') {
        setTimeout(() => window.openTTSStudioModal(), 300);
      }
      return;
    }

    const shareTitle = params.get('share_title') || '';
    const shareText = params.get('share_text') || '';
    const shareUrl = params.get('share_url') || '';

    if (shareTitle || shareText || shareUrl) {
      window.history.replaceState({}, document.title, window.location.pathname);

      const parts = [];
      if (shareTitle) parts.push(shareTitle);
      if (shareText && shareText !== shareTitle) parts.push(shareText);
      if (shareUrl && !shareText.includes(shareUrl)) parts.push(shareUrl);
      const full = parts.join('\n\n').trim();

      const match = full.match(/https?:\/\/[^\s]+/i);
      const detUrl = match ? match[0] : shareUrl ? shareUrl.trim() : '';

      setTimeout(() => openShareTargetModal(full, detUrl), 400);
    }
  }

  // Expose for external access
  window.openShareTargetModal = openShareTargetModal;
  window.processSharedUrl = processSharedUrl;
  window.handleIncomingWebShare = handleIncomingWebShare;

  document.addEventListener('click', e => {
    if (!e.target.closest('[data-action="close-share-target-modal"]')) return;
    const modal = $('share-target-modal');
    if (modal && window.__jarvisTopModalDialog?.() === modal) closeShareTargetModal();
  });
})();
