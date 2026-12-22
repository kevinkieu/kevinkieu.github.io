/* ==========================================================================
   Jarvis AI - RAG Warning, Backup Import & File Helpers (Wave C split từ js/app.js)
   Gom nhóm khối tự chứa (~225 dòng) tách từ js/app.js:
   - ragWarning: cảnh báo ngắn khi nạp Trí nhớ RAG thất bại
   - wireImportAllInput: khôi phục backup JSON (sessions, tombstones, RAG,
     memory tiers, configs allowlist, theme/font, phiên)
   - nút xoá toàn bộ tệp đính kèm (DOM.clearFilesBtn)
   - fileToBase64 / fileToInteractionPart
   Pure move, zero behavior change. Chạy sau app.js (cần DOM proxy & globals).
   ========================================================================== */

// --- CẢNH BÁO NGẮN RAG (compact inline warning) ---
// Hiện 1 dòng nhỏ (⚠️ + văn bản) khi nạp Trí nhớ RAG thất bại do hành động của người dùng.
// Bấm để mở rộng chi tiết, có nút "Thử lại" để tải lại module rag.
const ragWarning = {
  el: null,
  textEl: null,
  detailsEl: null,
  retryBtn: null,
  init() {
    this.el = document.getElementById('rag-error-warning');
    this.textEl = document.getElementById('rag-error-warning-text');
    this.detailsEl = document.getElementById('rag-error-warning-details');
    this.retryBtn = document.getElementById('rag-error-warning-retry');
    if (this.el && this.retryBtn) {
      this.retryBtn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        this.hide();
        if (typeof window.openKnowledgeModal === 'function') window.openKnowledgeModal();
      };
      // Bấm vào dòng chính để mở rộng/thu gọn chi tiết
      this.el.addEventListener('click', e => {
        if (e.target === this.retryBtn || this.retryBtn.contains(e.target)) return;
        const showing = this.detailsEl.style.display === 'block';
        this.detailsEl.style.display = showing ? 'none' : 'block';
      });
    }
  },
  show(msg) {
    if (!this.el) return;
    if (this.textEl) this.textEl.textContent = 'Không nạp được Trí nhớ RAG';
    if (this.detailsEl) this.detailsEl.textContent = msg || '';
    this.detailsEl.style.display = 'none';
    this.el.style.display = 'block';
  },
  hide() {
    if (!this.el) return;
    this.el.style.display = 'none';
    if (this.detailsEl) this.detailsEl.style.display = 'none';
  },
};
ragWarning.init();
window.ragWarning = ragWarning;

function wireImportAllInput() {
  const imp = $('import-all-input');
  if (!imp || imp.dataset.wired) return;
  imp.dataset.wired = '1';
  imp.onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = async ev => {
      try {
        const d = JSON.parse(String(ev.target.result));
        if (d.sessions) {
          await window.clearAllDB();
          for (const s of d.sessions) await window.saveToDB(s);
          if (Array.isArray(d.deletedVectorIds) && d.deletedVectorIds.length) {
            try {
              const curList = JSON.parse(ls.getItem('jarvis_deleted_vector_ids') || '[]');
              const mergedTombstones = Array.from(
                new Set(
                  (Array.isArray(curList) ? curList : []).concat(d.deletedVectorIds.filter(Boolean))
                )
              ).slice(-500);
              ls.setItem('jarvis_deleted_vector_ids', JSON.stringify(mergedTombstones));
            } catch (e) {}
          }
          if (
            d.knowledgeBase &&
            Array.isArray(d.knowledgeBase) &&
            window.JarvisRAG &&
            typeof window.JarvisRAG.importKnowledge === 'function'
          ) {
            try {
              await window.JarvisRAG.importKnowledge(d.knowledgeBase, true);
            } catch (e) {}
          }
          // Phase 3: restore memory tiers + knowledge graph (best-effort)
          try {
            if (Array.isArray(d.memoryEpisodes) && typeof window.saveMemoryEpisode === 'function') {
              for (const it of d.memoryEpisodes)
                if (it && it.id) await window.saveMemoryEpisode(it);
            }
            if (Array.isArray(d.memoryFacts) && typeof window.saveMemoryFact === 'function') {
              for (const it of d.memoryFacts) if (it && it.id) await window.saveMemoryFact(it);
            }
            if (Array.isArray(d.kgEntities) && typeof window.saveKgEntity === 'function') {
              for (const it of d.kgEntities) if (it && it.id) await window.saveKgEntity(it);
            }
            if (Array.isArray(d.kgEdges) && typeof window.saveKgEdge === 'function') {
              for (const it of d.kgEdges) if (it && it.id) await window.saveKgEdge(it);
            }
          } catch (e) {}
          if (d.configs) {
            Object.entries(d.configs).forEach(([k, v]) => {
              // Chỉ nhận key nằm trong danh sách cho phép — chặn file backup bị làm nhọ
              // ghi đè jarvis_gist_pat / key lạ / biến hệ thống.
              const allowed =
                k === 'chat_font_size' ||
                k === 'tavily_api_key' ||
                k === 'serper_api_key' ||
                k === 'brave_api_key' ||
                k === 'groq_api_key' ||
                k === 'deepseek_api_key' ||
                k === 'jina_api_key' ||
                k === 'brave_worker_url' ||
                /^jarvis_/.test(k) ||
                /^huanmu_/.test(k) ||
                /^javiss_/.test(k);
              const blocked = k === 'jarvis_gist_pat';
              if (!allowed || blocked) {
                console.warn('[Backup] Bỏ qua key không được phép:', k);
                return;
              }
              let val = v;
              if (typeof val === 'string' && (val.startsWith('JVENC_') || val.startsWith('ENC_'))) {
                val = window.deobfuscateKey(val);
              }
              ls.setItem(k, val);
            });
            if (d.configs.jarvis_folders) {
              try {
                window.folders = JSON.parse(d.configs.jarvis_folders);
              } catch {}
            }
          }
          window.initAPIKeys?.();
          window.initExternalConfigs?.();
          // Nạp lại registry provider/model động từ cấu hình vừa khôi phục để select
          // và gateway nhận ngay provider/model tự thêm (không cần reload trang).
          try {
            window.DynamicProviders?.init?.();
          } catch (e) {
            console.warn('[Backup] DynamicProviders init lỗi:', e);
          }
          // Theme Studio: áp dụng lại config đầy đủ (preset/dynamic palette/ wallpaper prefs)
          try {
            if (
              window.JarvisThemePack &&
              typeof window.JarvisThemePack.applyStored === 'function'
            ) {
              window.JarvisThemePack.applyStored(false);
            } else if (
              window.JarvisThemePack &&
              typeof window.JarvisThemePack.applyConfig === 'function' &&
              d.configs.jarvis_theme_pack_v1
            ) {
              window.JarvisThemePack.applyConfig(d.configs.jarvis_theme_pack_v1, false);
            }
          } catch (_) {}
          window.__jarvisApplyFontSize(parseInt(ls.getItem('chat_font_size') || '16', 10));
          try {
            if (
              window.JarvisReadingPrefs &&
              typeof window.JarvisReadingPrefs.applyAll === 'function'
            ) {
              window.JarvisReadingPrefs.applyAll();
            }
          } catch (_) {}
          if (typeof window.reloadMaxMedicationsFromStorage === 'function') {
            window.reloadMaxMedicationsFromStorage();
          }
          await window.loadSess();
          window.showToast('🎉 Đã khôi phục toàn bộ dữ liệu Jarvis AI thành công!');
        }
      } catch {
        window.showToast('Lỗi: Tệp JSON sao lưu không hợp lệ', 'danger');
      }
    };
    rd.readAsText(f);
  };
}
wireImportAllInput();
// Bridge cho js/settings-modal-controller.js (Wave C split): hydrate gọi lại khi partial settings chèn.
window.__jarvisWireImportAllInput = wireImportAllInput;

const appDOM = window.DOM;
if (appDOM.clearFilesBtn)
  appDOM.clearFilesBtn.onclick = () => {
    window.filesData = [];
    window.txtContent = '';
    appDOM.textFileList.innerHTML = '';
    window.renderFiles();
    window.updateTokenCount();
  };

const fileToBase64 = f =>
  new Promise(r => {
    const rd = new FileReader();
    rd.onloadend = () => {
      const b64 = String(rd.result || '').split(',')[1] || '';
      r({ mimeType: f.type || 'image/jpeg', data: b64 });
    };
    rd.readAsDataURL(f);
  });
const fileToInteractionPart = fileToBase64;
window.fileToBase64 = fileToBase64;
