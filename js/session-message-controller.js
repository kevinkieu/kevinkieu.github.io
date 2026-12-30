/* ==========================================================================
   Jarvis AI - Session & Message Controller (Wave C split từ js/app.js)
   Gom nhóm quản lý phiên & tin nhắn (~229 dòng):
   - nút new/rename/delete/move session
   - continueMsg
   - openBulkEditModal + chọn/xóa tin nhắn hàng loạt
   - toggleMemory change handler
   - openMsgInTTSStudio (mở tin nhắn trong TTS Studio)
   - clearActiveSession
   Pure move, zero behavior change. Chạy sau app.js (cần DOM proxy & globals).
   ========================================================================== */

// --- SESSIONS & TABS CONTROLLER ---
// Use window.$ directly (globals.js exposes $ on window) to avoid TS redeclare in global scope
if (window.window.$('btn-new-session'))
  window.window.$('btn-new-session').onclick = () => window.newSess?.();

if (window.$('btn-rename-session'))
  window.$('btn-rename-session').onclick = async () => {
    const s = window.sessions?.find(x => x.id === window.activeId);
    if (!s) return;
    const n = await window.appPrompt('Nhập tên mới cho phiên:', s.name);
    if (n && n.trim()) {
      s.name = n.trim();
      s.isCustomNamed = true;
      await window.saveToDB?.(s);
      window.renderSel?.();
      window.renderTabs?.();
      window.showToast?.('✏️ Đã đổi tên phiên!');
    }
  };

window.continueMsg = () => {
  if (window.isProcessing) return;
  const input = window.DOM?.input;
  if (input) {
    input.value =
      'Hãy tiếp tục viết tiếp phần nội dung còn dang dở ở trên, không lặp lại các đoạn đã viết.';
    input.dispatchEvent(new Event('input'));
  }
  window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
};

if (window.$('btn-delete-session'))
  window.$('btn-delete-session').onclick = async () => {
    console.log('[session-message-controller] delete button clicked');
    if ((window.sessions?.length ?? 0) <= 1)
      return window.showToast?.('Cần giữ lại ít nhất 1 phiên!', 'warning');
    const s = window.sessions?.find(x => x.id === window.activeId);
    if (await window.appConfirm?.(`Bạn có chắc muốn xóa phiên "${s?.name || ''}"?`)) {
      try {
        if (navigator.vibrate) navigator.vibrate(40);
      } catch (_) {}
      // Ghi tombstone phiên đã xóa để Cloud không tải lại phiên này
      try {
        const ids = JSON.parse(window.ls?.getItem('jarvis_deleted_session_ids') || '[]');
        if (!ids.includes(window.activeId)) ids.push(window.activeId);
        const str = JSON.stringify(ids.slice(-500));
        window.ls?.setItem('jarvis_deleted_session_ids', str);
        if (window.saveToNativeBridge) window.saveToNativeBridge('jarvis_deleted_session_ids', str);
      } catch (_) {}
      await window.deleteFromDB?.(window.activeId);
      window.sessions = window.sessions?.filter(x => x.id !== window.activeId) ?? [];
      window.openTabs = window.openTabs?.filter(x => x !== window.activeId) ?? [];
      await window.switchSess?.(window.sessions[0]?.id);
      window.showToast?.('🗑️ Đã xóa phiên!');
    }
  };

if (window.$('btn-move-up'))
  window.$('btn-move-up').onclick = async () => {
    const idx = window.sessions?.findIndex(x => x.id === window.activeId) ?? -1;
    if (idx > 0) {
      const temp = window.sessions[idx];
      window.sessions[idx] = window.sessions[idx - 1];
      window.sessions[idx - 1] = temp;
      for (let i = 0; i < window.sessions.length; i++) {
        window.sessions[i].orderIndex = i;
        await window.saveToDB?.(window.sessions[i]);
      }
      window.renderSel?.();
      window.showToast?.('⬆️ Đã di chuyển phiên lên!');
    } else {
      window.showToast?.('Phiên đã ở vị trí trên cùng!', 'info');
    }
  };

if (window.$('btn-move-down'))
  window.$('btn-move-down').onclick = async () => {
    const idx = window.sessions?.findIndex(x => x.id === window.activeId) ?? -1;
    if (idx >= 0 && idx < (window.sessions?.length ?? 0) - 1) {
      const temp = window.sessions[idx];
      window.sessions[idx] = window.sessions[idx + 1];
      window.sessions[idx + 1] = temp;
      for (let i = 0; i < window.sessions.length; i++) {
        window.sessions[i].orderIndex = i;
        await window.saveToDB?.(window.sessions[i]);
      }
      window.renderSel?.();
      window.showToast?.('⬇️ Đã di chuyển phiên xuống!');
    } else {
      window.showToast?.('Phiên đã ở vị trí dưới cùng!', 'info');
    }
  };

function openBulkEditModal() {
  const modal = window.$('bulk-edit-modal');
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
window.openBulkEditModal = openBulkEditModal;

if (window.$('btn-bulk-edit'))
  window.$('btn-bulk-edit').onclick = () => {
    const list = window.$('bulk-edit-list');
    if (!window.chatHistory?.length)
      return window.showToast?.('Phiên này chưa có tin nhắn nào!', 'warning');
    list.innerHTML = window.chatHistory
      .map(
        (m, i) => `
        <label style="display:flex;align-items:flex-start;gap:10px;padding:8px;border-radius:var(--radius-sm);background:var(--input-bg);border:1px solid var(--border);cursor:pointer;">
          <input type="checkbox" class="bulk-check" value="${i}" style="margin-top:3px;">
          <div style="flex:1;overflow:hidden;">
            <strong style="color:var(--primary);font-size:0.78rem;">${m.role === 'user' ? '👤 Bạn' : '✨ Jarvis AI'} [${m.time || ''}]</strong>
            <p style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:0.82rem;color:var(--text-muted);margin:0;">${(m.text || '').replace(/<[^>]+>/g, '').substring(0, 70)}</p>
          </div>
        </label>
      `
      )
      .join('');
    openBulkEditModal();
  };

let allChecked = false;
if (window.$('btn-select-all-bulk'))
  window.$('btn-select-all-bulk').onclick = () => {
    allChecked = !allChecked;
    document.querySelectorAll('.bulk-check').forEach(ck => (ck.checked = allChecked));
    window.$('btn-select-all-bulk').innerText = allChecked ? '✖️ Bỏ chọn hết' : '☑️ Chọn tất cả';
  };

if (window.$('btn-delete-selected-bulk'))
  window.$('btn-delete-selected-bulk').onclick = async () => {
    const selected = Array.from(document.querySelectorAll('.bulk-check:checked'))
      .map(ck => parseInt(ck.value))
      .sort((a, b) => b - a);
    if (!selected.length) return window.showToast?.('Chưa chọn tin nhắn nào!', 'warning');
    if (await window.appConfirm?.(`Bạn có chắc muốn xóa ${selected.length} tin nhắn đã chọn?`)) {
      selected.forEach(idx => window.chatHistory?.splice(idx, 1));
      const s = window.sessions?.find(x => x.id === window.activeId);
      if (s) {
        s.lastInteractionId = null;
        await window.saveToDB?.(s);
      }
      await window.reRenderHistory?.();
      window.closeModals?.();
      window.showToast?.(`🗑️ Đã xóa ${selected.length} tin nhắn!`);
    }
  };

window.DOM?.toggleMemory?.addEventListener('change', () => {
  const next = window.DOM?.toggleMemory?.checked;
  if (window.DOM?.sessionMemState) {
    window.DOM.sessionMemState.innerText = next ? 'BẬT' : 'TẮT';
    window.DOM.sessionMemState.style.color = next ? 'var(--success)' : 'var(--text-muted)';
  }
  window.updateConfig?.();
  window.showToast?.(
    `Ngữ cảnh trò chuyện [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
    next ? 'success' : 'warning'
  );
});
// [wireSettingsSlidersAndInputs: đã tách sang js/settings-modal-controller.js (Wave C)]

let currentSpeechUtterance = null;

window.openMsgInTTSStudio = (btnOrIdx, directIdx) => {
  let raw = '';
  let idx = directIdx;
  if (typeof btnOrIdx === 'number') {
    idx = btnOrIdx;
  }
  if (idx !== undefined && idx !== null && window.chatHistory && window.chatHistory[idx]) {
    raw = window.chatHistory[idx].text || '';
  }
  if (!raw && btnOrIdx instanceof Element) {
    const container = btnOrIdx.closest('.message-container');
    const msgEl = container?.querySelector('.bot-message, .msg-content');
    raw = msgEl?.getAttribute('data-raw') || msgEl?.innerText || '';
  }
  if (!raw && window.chatHistory && window.chatHistory.length > 0) {
    const lastBot = [...window.chatHistory].reverse().find(m => m.role === 'model');
    if (lastBot) raw = lastBot.text || '';
  }
  const cleanRaw = window.stripThinkingForCopy?.(raw) || raw;
  const clean = window.sanitizeTranscript?.(cleanRaw) || cleanRaw;
  const textToSend = clean || cleanRaw;
  if (!textToSend.trim()) {
    window.showToast?.('Không tìm thấy nội dung tin nhắn để mở Studio!', 'warning');
    return;
  }
  if (typeof window.openTTSStudioModal === 'function') {
    window.openTTSStudioModal(textToSend);
  } else {
    window.showToast?.('Đang mở TTS Studio...', 'info');
    setTimeout(() => {
      if (typeof window.openTTSStudioModal === 'function') {
        window.openTTSStudioModal(textToSend);
      }
    }, 200);
  }
};

window.clearActiveSession = async () => {
  if (await window.appConfirm?.('Bạn có chắc muốn xóa sạch toàn bộ tin nhắn trong phiên này?')) {
    if (window.jarvisMsgTombstones)
      window.jarvisMsgTombstones.add(window.activeId, window.chatHistory?.slice());
    window.chatHistory = [];
    const s = window.sessions?.find(x => x.id === window.activeId);
    if (s) {
      s.his = [];
      s.lastInteractionId = null;
      s.summaryMemory = '';
      await window.saveToDB?.(s);
    }
    await window.reRenderHistory?.();
    window.showToast?.('Đã dọn sạch hội thoại phiên này!');
  }
};
