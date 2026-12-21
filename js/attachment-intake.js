/* ==========================================================================
   Jarvis AI - Attachment Intake UI (Wave C split từ js/app.js)
   Gom nhóm xử lý đính kèm tệp & thư viện tệp (~281 dòng):
   - fileUpload onchange → processUploadFiles
   - btnAddUrl onclick → bóc tách URL / YouTube
   - openCameraModal + camera-file-input + btnTakePhoto
   - openFileLibraryModal + libraryUploadInput + renderLibrary + addFileFromLib
     + delegated click [data-action="add-file-from-lib"]
   Pure move, zero behavior change. Chạy sau app.js (cần DOM proxy & globals).
   ========================================================================== */

if (DOM.fileUpload)
  DOM.fileUpload.onchange = async e => {
    await processUploadFiles(Array.from(e.target.files));
    DOM.fileUpload.value = '';
  };

if (DOM.btnAddUrl)
  DOM.btnAddUrl.onclick = async () => {
    const u = await window.appPrompt('Nhập link URL website hoặc YouTube:');
    if (!u?.match(/https?:\/\//)) return;
    DOM.btnAddUrl.innerHTML = '⏳...';
    try {
      if (u.includes('youtube.com') || u.includes('youtu.be')) {
        const yt = await window.extractYouTubeContent(u);
        const k = getSessionApiKey(sessions.find(x => x.id === activeId));
        let summary = '';
        if (k) {
          if (typeof window.ensureGoogleGenAI === 'function') {
            try {
              await window.ensureGoogleGenAI();
            } catch (_) {}
          }
          if (!window.GoogleGenAI) {
            showToast('Chưa nạp thư viện GoogleGenAI.', 'danger');
            summary = `Tiêu đề: ${yt.title} (Kênh: ${yt.author})`;
          } else
            try {
              const modelsToTry = window.AUX_FALLBACK_MODELS || [FLASH_LITE_MODEL];
              let res = null;
              for (const m of modelsToTry) {
                try {
                  res = await new GoogleGenAI({ apiKey: k }).models.generateContent({
                    model: m,
                    contents: `Phân tích và tóm tắt chi tiết video YouTube sau:\n- Tiêu đề: ${yt.title}\n- Kênh: ${yt.author}\n- Link: ${u}\n${yt.content ? yt.content : ''}\nHãy nêu rõ chủ đề chính, các luận điểm nổi bật và ý nghĩa của video. Tuyệt đối KHÔNG từ chối là không xem được video.`,
                    config: {
                      safetySettings: SAFETY,
                      maxOutputTokens: 700,
                      ...(!/^gemini-3\.[15]-flash-lite/.test(m)
                        ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                        : {}),
                    },
                  });
                  if (res && res.text) break;
                } catch (e) {
                  console.warn('YouTube summary failed on', m, e?.message || e);
                }
              }
              if (res && res.text) summary = res.text;
            } catch (e) {
              summary = `Tiêu đề: ${yt.title} (Kênh: ${yt.author})`;
            }
        }
        txtContent += `\n[YouTube: ${yt.title} - ${yt.author} (${u})]:\n${summary}\n`;
        DOM.textFileList.innerHTML += `📺 YouTube: ${escapeHtml(yt.title.substring(0, 24))}...<br>`;
      } else {
        const ext = await window.extractWebPageContent(u);
        txtContent += `\n[Nội dung ${u} qua ${ext.source}]:\n${ext.content}\n`;
        DOM.textFileList.innerHTML += `🌐 ${ext.source}<br>`;
      }
      DOM.previewBox.style.display = 'block';
      DOM.fileCount.innerText = filesData.length + (txtContent ? 1 : 0);
      updateTokenCount();
      showToast('Đã bóc tách nội dung link!');
    } catch (e) {
      showToast(`Lỗi: ${e.message}`, 'danger');
    }
    DOM.btnAddUrl.innerHTML = `<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> Đọc Link/YT`;
  };

function openCameraModal() {
  const modal = $('camera-modal');
  if (!modal) return;
  if (!modal.__jarvisDialogEventsBound) {
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
  }
  window.__jarvisOpenModalDialog?.(modal);
}
window.openCameraModal = openCameraModal;

if ($('btn-camera-snap'))
  $('btn-camera-snap').onclick = async () => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch && $('camera-file-input')) {
      $('camera-file-input').click();
    } else {
      openCameraModal();
      try {
        $('camera-preview').srcObject = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
      } catch (e) {
        showToast(e.message, 'danger');
      }
    }
  };

if ($('camera-file-input')) {
  $('camera-file-input').onchange = async e => {
    if (e.target.files.length) {
      await processUploadFiles(Array.from(e.target.files));
      e.target.value = '';
      showToast('Đã chụp và đính kèm ảnh!');
    }
  };
}

const btnTakePhoto = $('btn-take-photo');
if (btnTakePhoto) {
  btnTakePhoto.onclick = () => {
    const v = $('camera-preview');
    if (!v || !v.srcObject) return;
    const c = document.createElement('canvas');
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    /** @type {any} */ (c.getContext('2d')).drawImage(v, 0, 0);
    c.toBlob(
      b => {
        processUploadFiles([new File([b], `Cam_${Date.now()}.jpg`, { type: 'image/jpeg' })]);
        v.srcObject?.getTracks().forEach(t => t.stop());
        closeModals();
        showToast('Đã chụp và đính kèm ảnh!');
      },
      'image/jpeg',
      0.85
    );
  };
}

function openFileLibraryModal() {
  const modal = $('file-library-modal');
  if (!modal) return;
  renderLibrary();
  const closeBtn = modal.querySelector('.close-btn');
  if (!modal.__jarvisDialogEventsBound) {
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (window.__jarvisTopModalDialog?.() === modal) {
          window.__jarvisCloseModalDialog?.(modal);
        }
      });
    }
  }
  window.__jarvisOpenModalDialog?.(modal);
}
window.openFileLibraryModal = openFileLibraryModal;

if (DOM.btnFileLibrary) DOM.btnFileLibrary.onclick = openFileLibraryModal;

const libraryUploadInput = $('library-upload-input');
if (libraryUploadInput) {
  libraryUploadInput.onchange = async e => {
    for (const f of e.target.files) {
      if (f.size <= 50 * 1024 * 1024) {
        await saveFileToLib({
          id: Date.now() + Math.random().toString().slice(2, 7),
          name: f.name,
          type: f.type,
          size: f.size,
          blob: f,
          added: new Date().toISOString(),
        });
      }
    }
    showToast('Đã thêm tệp vào thư viện!');
    renderLibrary();
    e.target.value = '';
  };
}

async function renderLibrary() {
  const c = $('library-files-container'),
    fs = await getAllFilesFromLib();
  c.innerHTML = fs.length
    ? fs
        .map(
          f => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-radius:var(--radius-md);background:var(--input-bg);border:1px solid var(--border);">
          <div>
            <strong>${escapeHtml(f.name)}</strong><br>
            <small style="color:var(--text-muted);">${(f.size / 1024).toFixed(1)} KB • ${new Date(f.added).toLocaleDateString('vi-VN')}</small>
          </div>
          <button class="btn primary" data-file-id="${encodeURIComponent(f.id)}" data-action="add-file-from-lib">➕ Đính</button>
        </div>
      `
        )
        .join('')
    : "<i style='color:var(--text-muted);padding:10px;'>Thư viện hiện đang trống.</i>";
}
window.renderLibrary = renderLibrary;

window.addFileFromLib = async id => {
  const f = (await getAllFilesFromLib()).find(x => x.id === id);
  if (f) {
    await processUploadFiles([new File([f.blob], f.name, { type: f.type })]);
    closeModals();
    showToast(`Đã đính: ${f.name}`);
  }
};

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action="add-file-from-lib"]');
  if (!btn) return;
  const id = decodeURIComponent(btn.dataset.fileId || '');
  if (typeof window.addFileFromLib === 'function') window.addFileFromLib(id);
});
