/* ==========================================================================
   Jarvis AI - Hành động trên tin nhắn + tombstone chống hồi sinh từ Cloud

   Tách khỏi js/app.js (file quá lớn) để dễ bảo trì và cache theo phần.
   Toàn bộ code chỉ dùng trạng thái công khai qua window: chatHistory, sessions,
   activeId, isProcessing, DOM, saveToDB, reRenderHistory, captureChatScroll,
   restoreChatScroll, switchSess... nên không cần import.

   Gồm: dấu vết tin đã xoá (jarvis_deleted_msgs, TTL 90 ngày), xoá/thử lại/sửa/
   ghim tin nhắn, rẽ nhánh hội thoại tại một tin.
   ========================================================================== */
window.forkSessionAt = async index => {
  const curS = sessions.find(x => x.id === activeId);
  if (!curS || index < 0 || index >= chatHistory.length) return;

  const newForkId = 's_fork_' + Date.now();
  const forkedHistory = JSON.parse(JSON.stringify(chatHistory.slice(0, index + 1)));
  const baseName = curS.name.replace(/\s*\(Nhánh.*?\)$/, '');

  const newS = {
    ...curS,
    id: newForkId,
    name: `🌿 ${baseName} (Nhánh ${index + 1})`,
    his: forkedHistory,
    lastInteractionId: null,
    assignedApiKey: null,
    orderIndex: Date.now(),
    parentSessionId: curS.id,
    forkAtIndex: index,
  };

  sessions.unshift(newS);
  await window.saveToDB(newS);
  if (typeof window.switchSess === 'function') await window.switchSess(newForkId);
  showToast(`🌿 Đã rẽ nhánh sang phiên mới từ tin #${index + 1}!`);
};

window.togglePinMsg = async i => {
  if (!chatHistory[i]) return;
  chatHistory[i].pinned = !chatHistory[i].pinned;
  const s = sessions.find(x => x.id === activeId);
  if (s) {
    s.his = chatHistory;
    await window.saveToDB(s);
  }
  await window.reRenderHistory();
  showToast(
    chatHistory[i].pinned
      ? 'Đã ghim tin nhắn! AI sẽ luôn ghi nhớ nội dung này.'
      : 'Đã bỏ ghim tin nhắn.',
    'info'
  );
};

// --- TOMBSTONE: dấu vết tin nhắn đã xóa để Smart Sync không hồi sinh từ Cloud ---
const DELETED_MSGS_KEY = 'jarvis_deleted_msgs';
const TOMBSTONE_TTL = 90 * 24 * 3600 * 1000; // giữ 90 ngày
function msgSig(m) {
  const t = String((m && m.text) || '');
  return ((m && m.role) || '') + '|' + t.length + '|' + t.slice(0, 160) + '|' + t.slice(-60);
}
function readDeletedMsgs() {
  try {
    const o = JSON.parse(ls.getItem(DELETED_MSGS_KEY) || '{}');
    return o && typeof o === 'object' ? o : {};
  } catch (_) {
    return {};
  }
}
function writeDeletedMsgs(map) {
  try {
    const str = JSON.stringify(map);
    ls.setItem(DELETED_MSGS_KEY, str);
    if (window.saveToNativeBridge) window.saveToNativeBridge(DELETED_MSGS_KEY, str);
  } catch (_) {}
}
function addDeletedMsgs(sessionId, msgs) {
  if (!sessionId || !Array.isArray(msgs) || !msgs.length) return;
  const map = readDeletedMsgs();
  const now = Date.now();
  const arr = Array.isArray(map[sessionId])
    ? map[sessionId].filter(x => x && x.t > now - TOMBSTONE_TTL)
    : [];
  msgs.forEach(m => {
    if (!m) return;
    const s = msgSig(m);
    if (s) arr.push({ s, t: now });
  });
  map[sessionId] = arr.slice(-800);
  writeDeletedMsgs(map);
}
function filterDeletedMsgs(sessionId, his) {
  const list = Array.isArray(his) ? his : [];
  const arr = readDeletedMsgs()[sessionId];
  if (!Array.isArray(arr) || !arr.length) return { his: list, removed: 0 };
  const sigs = new Set(arr.map(x => x.s));
  const out = list.filter(m => !sigs.has(msgSig(m)));
  return { his: out, removed: list.length - out.length };
}
function readAllDeletedMsgs() {
  return readDeletedMsgs();
}
function mergeAllDeletedMsgs(remote) {
  if (!remote || typeof remote !== 'object') return false;
  const map = readDeletedMsgs();
  const now = Date.now();
  let changed = false;
  Object.keys(remote).forEach(sid => {
    const incoming = Array.isArray(remote[sid]) ? remote[sid] : [];
    const arr = Array.isArray(map[sid]) ? map[sid].slice() : [];
    const seen = new Set(arr.map(x => x && x.s));
    incoming.forEach(x => {
      if (!x || !x.s) return;
      if ((x.t || 0) < now - TOMBSTONE_TTL) return;
      if (!seen.has(x.s)) {
        arr.push({ s: x.s, t: x.t || now });
        seen.add(x.s);
        changed = true;
      }
    });
    if (arr.length) map[sid] = arr.slice(-800);
  });
  if (changed) writeDeletedMsgs(map);
  return changed;
}
// Gọi lại khi Restore từ Cloud (js/sync.js)
window.jarvisMsgTombstones = {
  add: addDeletedMsgs,
  filter: filterDeletedMsgs,
  readAll: readAllDeletedMsgs,
  mergeAll: mergeAllDeletedMsgs,
  sig: msgSig,
};

window.deleteMsg = async i => {
  if (await window.appConfirm('Xóa tin nhắn này?')) {
    try {
      if (navigator.vibrate) navigator.vibrate(30);
    } catch (_) {}
    // Ghi tombstone để Smart Sync không hồi sinh tin vừa xóa từ Cloud
    if (window.jarvisMsgTombstones && chatHistory[i])
      window.jarvisMsgTombstones.add(activeId, [chatHistory[i]]);
    const keepScroll = window.captureChatScroll();
    chatHistory.splice(i, 1);
    const s = sessions.find(x => x.id === activeId);
    if (s) {
      const prevBot = chatHistory
        .slice()
        .reverse()
        .find(m => m.role === 'model' && m.interactionId);
      s.lastInteractionId = prevBot?.interactionId || null;
      await window.saveToDB(s);
    }
    await window.reRenderHistory();
    window.restoreChatScroll(keepScroll);
  }
};

window.retryMsg = async i => {
  if (isProcessing || i <= 0 || chatHistory[i - 1].role !== 'user') return;
  const up = chatHistory[i - 1].text;
  if (window.jarvisMsgTombstones)
    window.jarvisMsgTombstones.add(activeId, chatHistory.slice(Math.max(0, i - 1), i + 1));
  chatHistory.splice(i - 1, 2);
  const s = sessions.find(x => x.id === activeId);
  if (s) {
    const prevBot = chatHistory
      .slice()
      .reverse()
      .find(m => m.role === 'model' && m.interactionId);
    s.lastInteractionId = prevBot?.interactionId || null;
    await window.saveToDB(s);
  }
  await window.reRenderHistory();
  DOM.input.value = up;
  DOM.input.dispatchEvent(new Event('input'));
  window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
};

window.editMsg = async i => {
  DOM.input.value = chatHistory[i].text;
  DOM.input.dispatchEvent(new Event('input'));
  if (window.jarvisMsgTombstones) window.jarvisMsgTombstones.add(activeId, chatHistory.slice(i));
  chatHistory = chatHistory.slice(0, i);
  const s = sessions.find(x => x.id === activeId);
  if (s) {
    const prevBot = chatHistory
      .slice()
      .reverse()
      .find(m => m.role === 'model' && m.interactionId);
    s.lastInteractionId = prevBot?.interactionId || null;
    await window.saveToDB(s);
  }
  await window.reRenderHistory();
};

// Xuất qua window cho các module khác và cho inline onclick trong index.html
window.msgSig = msgSig;
window.jarvisMsgTombstones = window.jarvisMsgTombstones || {
  add: addDeletedMsgs,
  filter: filterDeletedMsgs,
  readAll: readAllDeletedMsgs,
  mergeAll: mergeAllDeletedMsgs,
  sig: msgSig,
};
window.forkSessionAt = window.forkSessionAt || forkSessionAt;

// --- ẨN HÀNG NÚT HÀNH ĐỘNG: nhấn giữ tin nhắn mới xổ menu ---
(function () {
  const LONG_PRESS_MS = 450;
  let pressTimer = null;
  let pressStart = null;
  let pressContainer = null;
  let suppressNextClick = false;
  let lastLongPressAt = 0;

  function closeAllActions(except) {
    document.querySelectorAll('.message-container.actions-open').forEach(c => {
      if (c !== except) c.classList.remove('actions-open');
    });
  }

  function toggleActions(container) {
    const willOpen = !container.classList.contains('actions-open');
    closeAllActions(container);
    container.classList.toggle('actions-open', willOpen);
    if (willOpen && navigator.vibrate) navigator.vibrate(10);
  }

  function cancelPress() {
    if (pressTimer) clearTimeout(pressTimer);
    pressTimer = null;
    pressStart = null;
    pressContainer = null;
  }

  document.addEventListener(
    'pointerdown',
    e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const container = e.target.closest?.('.message-container');
      if (!container) return;
      // Không kích hoạt khi chạm vào chính hàng nút, link, nút bấm, ô nhập
      if (e.target.closest('.msg-actions, a, button, input, textarea, select')) return;
      pressContainer = container;
      pressStart = { x: e.clientX, y: e.clientY };
      pressTimer = setTimeout(() => {
        suppressNextClick = true;
        lastLongPressAt = Date.now();
        toggleActions(container);
        cancelPress();
      }, LONG_PRESS_MS);
    },
    { passive: true }
  );

  document.addEventListener(
    'pointermove',
    e => {
      if (!pressTimer || !pressStart) return;
      if (Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > 12) cancelPress();
    },
    { passive: true }
  );
  document.addEventListener('pointerup', cancelPress, { passive: true });
  document.addEventListener('pointercancel', cancelPress, { passive: true });

  // Chuột phải trên tin nhắn cũng xổ/ẩn menu (desktop). Trên điện thoại,
  // nhấn giữ cũng bắn sự kiện contextmenu ngay sau bộ hẹn giờ — phải bỏ qua
  // lần đó, nếu không menu vừa xổ ra đã bị đóng lại ngay.
  document.addEventListener('contextmenu', e => {
    const container = e.target.closest?.('.message-container');
    if (!container || e.target.closest('.msg-actions')) return;
    e.preventDefault();
    if (Date.now() - lastLongPressAt < 1000) return;
    toggleActions(container);
  });

  // Chạm ra ngoài hoặc Esc thì đóng menu; nuốt click ngay sau nhấn giữ
  document.addEventListener(
    'click',
    e => {
      if (suppressNextClick) {
        suppressNextClick = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (!e.target.closest?.('.message-container')) closeAllActions(null);
    },
    true
  );
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllActions(null);
  });
})();
