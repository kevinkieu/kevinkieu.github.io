/* ==========================================================================
   Jarvis AI - Reader Mode (P2)
   Trích từ js/app.js (lines ~100-167): overlay "Chế độ đọc" cho tin nhắn,
   đóng bằng Esc hoặc bấm nút ✕ / backdrop. Nạp theo nhu cầu qua module-loader.
   Pure move, zero behavior change.
   ========================================================================== */

function closeReaderMode() {
  const overlay = document.getElementById('reader-mode-overlay');
  if (overlay) overlay.style.display = 'none';
  document.body.classList.remove('reader-open');
}
window.closeReaderMode = closeReaderMode;

window.openReaderMode = function (i) {
  const chatHistoryAny = /** @type {any} */ (window.chatHistory);
  const history =
    typeof chatHistoryAny === 'function'
      ? chatHistoryAny()
      : Array.isArray(chatHistoryAny)
        ? chatHistoryAny
        : [];
  const msg = history && history[i];
  if (!msg || msg.role !== 'model') return;
  let overlay = document.getElementById('reader-mode-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'reader-mode-overlay';
    overlay.className = 'reader-overlay';
    overlay.innerHTML = `
      <div class="reader-backdrop" data-close="1"></div>
      <div class="reader-panel" role="dialog" aria-modal="true" aria-label="Chế độ đọc">
        <div class="reader-toolbar">
          <span class="reader-title">📖 Chế độ đọc</span>
          <button class="reader-close" aria-label="Đóng" title="Đóng (Esc)">✕</button>
        </div>
        <div class="reader-content"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    const closeBtn = overlay.querySelector('.reader-close');
    if (closeBtn) closeBtn.onclick = closeReaderMode;
    const backdrop = overlay.querySelector('.reader-backdrop');
    if (backdrop) backdrop.onclick = closeReaderMode;
  }
  const contentEl = overlay.querySelector('.reader-content');
  if (contentEl) {
    contentEl.innerHTML = '';
    const text = msg.text || '';
    if (typeof window.renderMsgContent === 'function') {
      window.renderMsgContent(contentEl, text).catch(() => {
        contentEl.innerHTML =
          typeof window.escapeHtml === 'function'
            ? window.escapeHtml(text).replace(/\n/g, '<br>')
            : text;
      });
    } else {
      contentEl.innerHTML =
        typeof window.escapeHtml === 'function'
          ? window.escapeHtml(text).replace(/\n/g, '<br>')
          : text;
    }
  }
  overlay.style.display = 'flex';
  document.body.classList.add('reader-open');
  setTimeout(() => {
    const cb = overlay.querySelector('.reader-close');
    if (cb) cb.focus();
  }, 0);
};

// Esc đóng reader mode (chỉ active khi overlay đang hiển thị).
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('reader-mode-overlay');
    if (overlay && overlay.style.display !== 'none') closeReaderMode();
  }
});
