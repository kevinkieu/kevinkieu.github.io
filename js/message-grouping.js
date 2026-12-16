/* ==========================================================================
   Jarvis AI - Message Grouping (Wave 3A)
   Gom các tin nhắn liên tiếp cùng vai trò (user/model) thành nhóm thị giác.
   Chỉ thêm class/dataset lên .message-container, KHÔNG đụng nội dung, action
   row, long-press, fact-check badge hay citation chips (những thứ đó vẫn nằm
   trong container hoặc msg-content như cũ).
   ========================================================================== */
(function () {
  'use strict';

  const GROUP_CLASSES = [
    'msg-group-single',
    'msg-group-first',
    'msg-group-middle',
    'msg-group-last',
  ];
  const ROLE_CLASSES = ['msg-role-user', 'msg-role-model'];

  function normalizeRole(role) {
    const r = String(role == null ? '' : role)
      .trim()
      .toLowerCase();
    if (r === 'user' || r === 'human' || r === 'nguoi-dung') return 'user';
    return 'model';
  }

  function positionFor(prevRole, role, nextRole) {
    const hasPrev = !!prevRole && prevRole === role;
    const hasNext = !!nextRole && nextRole === role;
    if (hasPrev && hasNext) return 'middle';
    if (hasPrev) return 'last';
    if (hasNext) return 'first';
    return 'single';
  }

  function getElementRole(el) {
    if (!el) return '';
    if (el.dataset && el.dataset.role) return normalizeRole(el.dataset.role);
    if (el.classList && el.classList.contains('msg-role-user')) return 'user';
    if (el.classList && el.classList.contains('msg-role-model')) return 'model';
    if (el.querySelector) {
      if (el.querySelector('.user-message')) return 'user';
      if (el.querySelector('.bot-message')) return 'model';
    }
    return '';
  }

  function setElementRole(el, role) {
    if (!el || !el.classList) return '';
    const normalized = normalizeRole(role);
    ROLE_CLASSES.forEach(c => el.classList.remove(c));
    el.classList.add(normalized === 'user' ? 'msg-role-user' : 'msg-role-model');
    if (el.dataset) el.dataset.role = normalized;
    return normalized;
  }

  function applyGroupClass(el, position) {
    if (!el || !el.classList) return;
    GROUP_CLASSES.forEach(c => el.classList.remove(c));
    const pos = position || 'single';
    el.classList.add('msg-group-' + pos);
    if (el.dataset) el.dataset.group = pos;
  }

  function messageSibling(el, dir) {
    let node = dir === 'prev' ? el.previousElementSibling : el.nextElementSibling;
    while (node) {
      if (node.classList && node.classList.contains('message-container')) return node;
      node = dir === 'prev' ? node.previousElementSibling : node.nextElementSibling;
    }
    return null;
  }

  function refreshElement(el) {
    if (!el || !el.classList || !el.classList.contains('message-container')) return;
    const role = getElementRole(el) || 'model';
    setElementRole(el, role);
    const prev = messageSibling(el, 'prev');
    const next = messageSibling(el, 'next');
    const prevRole = prev ? getElementRole(prev) : '';
    const nextRole = next ? getElementRole(next) : '';
    applyGroupClass(el, positionFor(prevRole, role, nextRole));
  }

  /** Cập nhật nhóm cho một container và các container kế cận (append/remove). */
  function refreshAdjacent(el) {
    if (!el) return;
    const prev = messageSibling(el, 'prev');
    const next = messageSibling(el, 'next');
    if (prev) refreshElement(prev);
    refreshElement(el);
    if (next) refreshElement(next);
  }

  /** Cập nhật toàn bộ danh sách tin trong một root (dùng khi re-render). */
  function refreshAll(root) {
    const scope = root || (typeof document !== 'undefined' ? document : null);
    if (!scope || !scope.querySelectorAll) return;
    const nodes = scope.querySelectorAll('.message-container');
    for (let i = 0; i < nodes.length; i++) refreshElement(nodes[i]);
  }

  /** Đánh dấu role cho container mới tạo (gọi trước khi gắn vào DOM nếu muốn). */
  function markMessage(el, role) {
    if (!el) return '';
    return setElementRole(el, role);
  }

  const api = {
    normalizeRole,
    positionFor,
    getElementRole,
    setElementRole,
    applyGroupClass,
    refreshElement,
    refreshAdjacent,
    refreshAll,
    markMessage,
    GROUP_CLASSES,
    ROLE_CLASSES,
  };
  if (typeof window !== 'undefined') window.JarvisMessageGrouping = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
