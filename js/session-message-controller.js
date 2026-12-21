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

if ($('btn-new-session')) $('btn-new-session').onclick = () => appNewSess();

if ($('btn-rename-session'))
  $('btn-rename-session').onclick = async () => {
    const s = sessions.find(x => x.id === activeId);
    if (!s) return;
    const n = await window.appPrompt('Nhập tên mới cho phiên:', s.name);
    if (n && n.trim()) {
      s.name = n.trim();
      s.isCustomNamed = true;
      await saveToDB(s);
      appRenderSel();
      appRenderTabs();
      showToast('✏️ Đã đổi tên phiên!');
    }
  };

window.continueMsg = () => {
  if (isProcessing) return;
  DOM.input.value =
    'Hãy tiếp tục viết tiếp phần nội dung còn dang dở ở trên, không lặp lại các đoạn đã viết.';
  DOM.input.dispatchEvent(new Event('input'));
  window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
};

if ($('btn-delete-session'))
  $('btn-delete-session').onclick = async () => {
    if (sessions.length <= 1) return showToast('Cần giữ lại ít nhất 1 phiên!', 'warning');
    const s = sessions.find(x => x.id === activeId);
    if (await window.appConfirm(`Bạn có chắc muốn xóa phiên "${s?.name || ''}"?`)) {
      try {
        if (navigator.vibrate) navigator.vibrate(40);
      } catch (_) {}
      // Ghi tombstone phiên đã xóa để Cloud không tải lại phiên này
      try {
        const ids = JSON.parse(ls.getItem('jarvis_deleted_session_ids') || '[]');
        if (!ids.includes(activeId)) ids.push(activeId);
        const str = JSON.stringify(ids.slice(-500));
        ls.setItem('jarvis_deleted_session_ids', str);
        if (window.saveToNativeBridge) window.saveToNativeBridge('jarvis_deleted_session_ids', str);
      } catch (_) {}
      await deleteFromDB(activeId);
      sessions = sessions.filter(x => x.id !== activeId);
      openTabs = openTabs.filter(x => x !== activeId);
      await appSwitchSess(sessions[0].id);
      showToast('🗑️ Đã xóa phiên!');
    }
  };

if ($('btn-move-up'))
  $('btn-move-up').onclick = async () => {
    const idx = sessions.findIndex(x => x.id === activeId);
    if (idx > 0) {
      const temp = sessions[idx];
      sessions[idx] = sessions[idx - 1];
      sessions[idx - 1] = temp;
      for (let i = 0; i < sessions.length; i++) {
        sessions[i].orderIndex = i;
        await saveToDB(sessions[i]);
      }
      appRenderSel();
      showToast('⬆️ Đã di chuyển phiên lên!');
    } else {
      showToast('Phiên đã ở vị trí trên cùng!', 'info');
    }
  };

if ($('btn-move-down'))
  $('btn-move-down').onclick = async () => {
    const idx = sessions.findIndex(x => x.id === activeId);
    if (idx >= 0 && idx < sessions.length - 1) {
      const temp = sessions[idx];
      sessions[idx] = sessions[idx + 1];
      sessions[idx + 1] = temp;
      for (let i = 0; i < sessions.length; i++) {
        sessions[i].orderIndex = i;
        await saveToDB(sessions[i]);
      }
      appRenderSel();
      showToast('⬇️ Đã di chuyển phiên xuống!');
    } else {
      showToast('Phiên đã ở vị trí dưới cùng!', 'info');
    }
  };

function openBulkEditModal() {
  const modal = $('bulk-edit-modal');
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

if ($('btn-bulk-edit'))
  $('btn-bulk-edit').onclick = () => {
    const list = $('bulk-edit-list');
    if (!chatHistory.length) return showToast('Phiên này chưa có tin nhắn nào!', 'warning');
    list.innerHTML = chatHistory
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
if ($('btn-select-all-bulk'))
  $('btn-select-all-bulk').onclick = () => {
    allChecked = !allChecked;
    document.querySelectorAll('.bulk-check').forEach(ck => (ck.checked = allChecked));
    $('btn-select-all-bulk').innerText = allChecked ? '✖️ Bỏ chọn hết' : '☑️ Chọn tất cả';
  };

if ($('btn-delete-selected-bulk'))
  $('btn-delete-selected-bulk').onclick = async () => {
    const selected = Array.from(document.querySelectorAll('.bulk-check:checked'))
      .map(ck => parseInt(ck.value))
      .sort((a, b) => b - a);
    if (!selected.length) return showToast('Chưa chọn tin nhắn nào!', 'warning');
    if (await window.appConfirm(`Bạn có chắc muốn xóa ${selected.length} tin nhắn đã chọn?`)) {
      selected.forEach(idx => chatHistory.splice(idx, 1));
      const s = sessions.find(x => x.id === activeId);
      if (s) {
        s.lastInteractionId = null;
        await saveToDB(s);
      }
      await reRenderHistory();
      closeModals();
      showToast(`🗑️ Đã xóa ${selected.length} tin nhắn!`);
    }
  };

DOM.toggleMemory?.addEventListener('change', () => {
  const next = DOM.toggleMemory.checked;
  if (DOM.sessionMemState) {
    DOM.sessionMemState.innerText = next ? 'BẬT' : 'TẮT';
    DOM.sessionMemState.style.color = next ? 'var(--success)' : 'var(--text-muted)';
  }
  appUpdateConfig();
  showToast(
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
  if (idx !== undefined && idx !== null && chatHistory && chatHistory[idx]) {
    raw = chatHistory[idx].text || '';
  }
  if (!raw && btnOrIdx instanceof Element) {
    const container = btnOrIdx.closest('.message-container');
    const msgEl = container?.querySelector('.bot-message, .msg-content');
    raw = msgEl?.getAttribute('data-raw') || msgEl?.innerText || '';
  }
  if (!raw && chatHistory && chatHistory.length > 0) {
    const lastBot = [...chatHistory].reverse().find(m => m.role === 'model');
    if (lastBot) raw = lastBot.text || '';
  }
  const cleanRaw = stripThinkingForCopy(raw);
  const clean = window.sanitizeTranscript(cleanRaw);
  const textToSend = clean || cleanRaw;
  if (!textToSend.trim()) {
    showToast('Không tìm thấy nội dung tin nhắn để mở Studio!', 'warning');
    return;
  }
  if (typeof window.openTTSStudioModal === 'function') {
    window.openTTSStudioModal(textToSend);
  } else {
    showToast('Đang mở TTS Studio...', 'info');
    setTimeout(() => {
      if (typeof window.openTTSStudioModal === 'function') {
        window.openTTSStudioModal(textToSend);
      }
    }, 200);
  }
};

window.clearActiveSession = async () => {
  if (await window.appConfirm('Bạn có chắc muốn xóa sạch toàn bộ tin nhắn trong phiên này?')) {
    if (window.jarvisMsgTombstones) window.jarvisMsgTombstones.add(activeId, chatHistory.slice());
    chatHistory = [];
    const s = sessions.find(x => x.id === activeId);
    if (s) {
      s.his = [];
      s.lastInteractionId = null;
      s.summaryMemory = '';
      await saveToDB(s);
    }
    await reRenderHistory();
    showToast('Đã dọn sạch hội thoại phiên này!');
  }
};
