/* ==========================================================================
   Jarvis AI - Home Dashboard (Bento) slice 1 (P6)
   Màn hình phiên mới: lưới thẻ đọc dữ liệu local, không gọi API lúc boot.
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls =
    window.ls ||
    (window.ls = (function () {
      try {
        return localStorage;
      } catch (e) {
        return null;
      }
    })());
  const escapeHtml =
    typeof window.escapeHtml === 'function'
      ? window.escapeHtml
      : str =>
          String(str || '').replace(
            /[&<>"']/g,
            m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]
          );

  const LAYOUT_KEY = 'jarvis_home_layout_v1';
  const ALL_CARDS = [
    { id: 'greeting', label: 'Lời chào theo giờ' },
    { id: 'weather', label: 'Thời tiết (placeholder)' },
    { id: 'briefing', label: 'Bản tin ngày mới' },
    { id: 'medication', label: 'Thuốc sắp uống' },
    { id: 'memory', label: 'Trí nhớ nổi bật' },
    { id: 'reminders', label: 'Nhắc việc' },
    { id: 'quickPrompts', label: 'Gợi ý nhanh' },
  ];

  const DEFAULT_CARD_ORDER = ALL_CARDS.map(c => c.id);

  function defaultLayout() {
    const o = { order: DEFAULT_CARD_ORDER.slice() };
    ALL_CARDS.forEach(c => (o[c.id] = true));
    return o;
  }

  function _normalizeOrder(rawOrder, fallback) {
    const seen = new Set();
    const out = [];
    const src = Array.isArray(rawOrder) ? rawOrder : fallback;
    (src || []).forEach(id => {
      if (typeof id !== 'string') return;
      if (!ALL_CARDS.some(c => c.id === id)) return;
      if (seen.has(id)) return;
      seen.add(id);
      out.push(id);
    });
    ALL_CARDS.forEach(c => {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        out.push(c.id);
      }
    });
    return out.length ? out : DEFAULT_CARD_ORDER.slice();
  }

  function normalizeLayout(raw) {
    const base = defaultLayout();
    if (!raw) return base;
    let obj = raw;
    if (typeof raw === 'string') {
      try {
        obj = JSON.parse(raw);
      } catch (e) {
        obj = null;
      }
    }
    // Support array shorthand: treat as order, all cards visible.
    if (Array.isArray(obj)) {
      base.order = _normalizeOrder(obj, DEFAULT_CARD_ORDER);
      return base;
    }
    if (!obj || typeof obj !== 'object') return base;
    if (Object.prototype.hasOwnProperty.call(obj, 'order')) {
      base.order = _normalizeOrder(obj.order, base.order);
    }
    ALL_CARDS.forEach(c => {
      if (Object.prototype.hasOwnProperty.call(obj, c.id)) {
        base[c.id] = obj[c.id] !== false && obj[c.id] !== 'false' && obj[c.id] !== 0;
      }
    });
    return base;
  }

  function loadLayout() {
    try {
      return normalizeLayout(ls ? ls.getItem(LAYOUT_KEY) : null);
    } catch (e) {
      return defaultLayout();
    }
  }

  function saveLayout(layout) {
    try {
      if (ls) ls.setItem(LAYOUT_KEY, JSON.stringify(normalizeLayout(layout)));
    } catch (e) {}
  }

  function readProfileName() {
    try {
      const p = JSON.parse(ls.getItem('jarvis_persona_profile') || '{}');
      if (p && p.name) return p.name;
    } catch (e) {}
    try {
      const personas = JSON.parse(ls.getItem('jarvis_personas_v1') || '{}');
      const activeId = ls.getItem('jarvis_active_persona_id') || 'default';
      const list = Array.isArray(personas) ? personas : (personas && personas.personas) || [];
      const active = list.find(x => x && x.id === activeId);
      if (active && active.name) return active.name;
    } catch (e) {}
    return '';
  }

  function greetingByHour(h) {
    if (h < 5) return 'Khuya rồi';
    if (h < 11) return 'Chào buổi sáng';
    if (h < 13) return 'Chào buổi trưa';
    if (h < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }

  function cachedBriefingExcerpt() {
    try {
      const key = 'jarvis_briefing_' + new Date().toISOString().slice(0, 10);
      const cached = ls.getItem(key);
      if (!cached) return '';
      const text = String(cached)
        .replace(/[#*_`>\-]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      return text.slice(0, 180);
    } catch (e) {
      return '';
    }
  }

  function nextMedication() {
    try {
      const meds = JSON.parse(ls.getItem('jarvis_medications') || '[]');
      if (!Array.isArray(meds) || !meds.length) return null;
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      let best = null;
      meds.forEach(m => {
        if (!m || m.active === false) return;
        const times = Array.isArray(m.times) ? m.times : [];
        times.forEach(t => {
          const parts = String(t).split(':');
          const h = parseInt(parts[0], 10);
          const min = parseInt(parts[1], 10);
          if (isNaN(h) || isNaN(min)) return;
          const mins = h * 60 + min;
          if (mins >= nowMin && (!best || mins < best.mins)) {
            best = { name: m.name || 'Thuốc', dosage: m.dosage || '', time: t, mins };
          }
        });
      });
      if (!best) {
        // fallback: earliest tomorrow
        meds.forEach(m => {
          if (!m || m.active === false) return;
          const times = Array.isArray(m.times) ? m.times : [];
          times.forEach(t => {
            const parts = String(t).split(':');
            const h = parseInt(parts[0], 10);
            const min = parseInt(parts[1], 10);
            if (isNaN(h) || isNaN(min)) return;
            const mins = h * 60 + min;
            if (!best || mins < best.mins) {
              best = {
                name: m.name || 'Thuốc',
                dosage: m.dosage || '',
                time: t,
                mins,
                tomorrow: true,
              };
            }
          });
        });
      }
      return best;
    } catch (e) {
      return null;
    }
  }

  function highlightedMemory() {
    try {
      const facts = JSON.parse(ls.getItem('jarvis_facts') || '[]');
      if (Array.isArray(facts) && facts.length) {
        return facts[0].text || facts[0].content || '';
      }
    } catch (e) {}
    return '';
  }

  function remindersList() {
    try {
      const r = JSON.parse(ls.getItem('jarvis_reminders') || '[]');
      return Array.isArray(r) ? r.slice(0, 5) : [];
    } catch (e) {
      return [];
    }
  }

  const QUICK_PROMPTS = [
    { icon: '📰', text: 'Tóm tắt tin hôm nay' },
    { icon: '💊', text: 'Nhắc uống thuốc' },
    { icon: '🌐', text: 'Dịch câu này sang tiếng Anh' },
    { icon: '💡', text: 'Gợi ý việc cần làm hôm nay' },
  ];

  function cardShell(id, title, bodyHtml, opts) {
    opts = opts || {};
    const hidden = opts.hidden ? ' style="display:none"' : '';
    return (
      '<section class="home-card home-card-' +
      id +
      '" data-card="' +
      id +
      '"' +
      hidden +
      '>' +
      '<header class="home-card-head">' +
      '<span class="home-card-drag-handle" data-drag-handle="1" title="Kéo để sắp xếp" aria-label="Kéo để sắp xếp">⋮⋮</span>' +
      '<span class="home-card-title">' +
      escapeHtml(title) +
      '</span></header>' +
      '<div class="home-card-body">' +
      bodyHtml +
      '</div></section>'
    );
  }

  function render(container) {
    if (!container) return;
    const layout = loadLayout();
    const now = new Date();
    const name = readProfileName();
    const greeting = greetingByHour(now.getHours()) + (name ? ', ' + escapeHtml(name) : '');
    const dateStr = now.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    });

    const med = nextMedication();
    const mem = highlightedMemory();
    const briefing = cachedBriefingExcerpt();
    const rems = remindersList();

    function cardHtml(id) {
      switch (id) {
        case 'greeting':
          return cardShell(
            'greeting',
            '👋 Lời chào',
            '<div class="home-greeting">' +
              escapeHtml(greeting) +
              '</div><div class="home-date">' +
              escapeHtml(dateStr) +
              '</div>'
          );
        case 'weather':
          return cardShell(
            'weather',
            '🌤️ Thời tiết',
            '<div class="home-weather-placeholder">Chưa cập nhật thời tiết.</div>' +
              '<button type="button" class="btn btn-xs" data-home-action="open-briefing">Mở bản tin</button>'
          );
        case 'briefing':
          return cardShell(
            'briefing',
            '📰 Bản tin ngày mới',
            (briefing
              ? '<div class="home-briefing-excerpt">' + escapeHtml(briefing) + '…</div>'
              : '<div class="home-empty-hint">Chưa có bản tin hôm nay.</div>') +
              '<button type="button" class="btn btn-xs" data-home-action="open-briefing">Mở bản tin</button>'
          );
        case 'medication': {
          let body = '<div class="home-empty-hint">Không có thuốc sắp uống.</div>';
          if (med) {
            body =
              '<div class="home-med-name">' +
              escapeHtml(med.name) +
              (med.dosage ? ' · ' + escapeHtml(med.dosage) : '') +
              '</div>' +
              '<div class="home-med-time">' +
              escapeHtml(med.time) +
              (med.tomorrow ? ' (ngày mai)' : '') +
              '</div>';
          }
          return cardShell('medication', '💊 Thuốc sắp uống', body);
        }
        case 'memory':
          return cardShell(
            'memory',
            '🧠 Trí nhớ nổi bật',
            mem
              ? '<div class="home-memory-text">' + escapeHtml(mem) + '</div>'
              : '<div class="home-empty-hint">Chưa có trí nhớ nổi bật.</div>'
          );
        case 'reminders': {
          let body = '<div class="home-empty-hint">Chưa có nhắc việc.</div>';
          if (rems.length) {
            body =
              '<ul class="home-reminders-list">' +
              rems
                .map(r => '<li>' + escapeHtml(r.text || r.title || JSON.stringify(r)) + '</li>')
                .join('') +
              '</ul>';
          }
          return cardShell('reminders', '⏰ Nhắc việc', body);
        }
        case 'quickPrompts':
          return cardShell(
            'quickPrompts',
            '⚡ Gợi ý nhanh',
            '<div class="home-quick-prompts">' +
              QUICK_PROMPTS.map(
                (q, i) =>
                  '<button type="button" class="home-qp-btn" data-home-qp="' +
                  i +
                  '"><span>' +
                  q.icon +
                  '</span>' +
                  escapeHtml(q.text) +
                  '</button>'
              ).join('') +
              '</div>'
          );
        default:
          return '';
      }
    }

    const order = Array.isArray(layout.order) ? layout.order : DEFAULT_CARD_ORDER.slice();
    let html = '<div class="home-bento" id="home-bento-grid">';
    order.forEach(id => {
      if (!layout[id]) return;
      const chtml = cardHtml(id);
      if (chtml) html += chtml;
    });
    html += '</div>';

    // toggle panel
    html +=
      '<div class="home-customize">' +
      '<button type="button" class="btn btn-xs" id="home-customize-toggle">⚙️ Tùy chỉnh thẻ</button>' +
      '<div class="home-customize-panel" id="home-customize-panel" style="display:none">' +
      ALL_CARDS.map(
        c =>
          '<label class="home-toggle"><input type="checkbox" data-home-card-toggle="' +
          c.id +
          '" ' +
          (layout[c.id] ? 'checked' : '') +
          '> ' +
          escapeHtml(c.label) +
          '</label>'
      ).join('') +
      '</div></div>';

    container.innerHTML = html;

    // wire actions
    container.querySelectorAll('[data-home-action="open-briefing"]').forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        if (typeof window.openDailyBriefing === 'function') window.openDailyBriefing();
      };
    });
    container.querySelectorAll('[data-home-qp]').forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        const idx = parseInt(btn.getAttribute('data-home-qp'), 10);
        const q = QUICK_PROMPTS[idx];
        if (!q) return;
        const input = $('user-input');
        if (input) {
          input.value = q.text;
          input.dispatchEvent(new Event('input'));
          input.focus();
        }
        try {
          window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
        } catch (err) {}
      };
    });
    const toggleBtn = container.querySelector('#home-customize-toggle');
    const panel = container.querySelector('#home-customize-panel');
    if (toggleBtn && panel) {
      toggleBtn.onclick = e => {
        e.preventDefault();
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      };
    }
    container.querySelectorAll('[data-home-card-toggle]').forEach(cb => {
      cb.onchange = () => {
        const id = cb.getAttribute('data-home-card-toggle');
        const l = loadLayout();
        l[id] = !!cb.checked;
        saveLayout(l);
        render(container);
      };
    });

    attachDrag(container);
  }

  function getOrder() {
    const l = loadLayout();
    return Array.isArray(l.order) ? l.order.slice() : DEFAULT_CARD_ORDER.slice();
  }

  function reorderCards(newOrder) {
    const l = loadLayout();
    l.order = _normalizeOrder(newOrder, l.order || DEFAULT_CARD_ORDER);
    saveLayout(l);
    return l.order.slice();
  }

  function moveCard(fromId, toId) {
    const order = getOrder().slice();
    const fromIdx = order.indexOf(fromId);
    const toIdx = order.indexOf(toId);
    if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return order;
    order.splice(fromIdx, 1);
    order.splice(toIdx, 0, fromId);
    return reorderCards(order);
  }

  function attachDrag(container) {
    const grid = container.querySelector('#home-bento-grid');
    if (!grid) return;
    const st = {
      timer: null,
      card: null,
      pid: null,
      startX: 0,
      startY: 0,
      moved: false,
      dragging: false,
      handle: false,
    };
    grid.addEventListener(
      'contextmenu',
      e => {
        if (st.card) e.preventDefault();
      },
      true
    );

    function clearTimer() {
      if (st.timer) {
        clearTimeout(st.timer);
        st.timer = null;
      }
    }

    grid.addEventListener('pointerdown', e => {
      const card = e.target && e.target.closest ? e.target.closest('.home-card') : null;
      if (!card) return;
      if (
        e.target.closest &&
        e.target.closest('button, input, textarea, select, a, [data-home-qp], [data-home-action]')
      ) {
        return;
      }
      const handle = !!(e.target.closest && e.target.closest('.home-card-drag-handle'));
      st.startX = e.clientX;
      st.startY = e.clientY;
      st.moved = false;
      st.card = card;
      st.pid = e.pointerId;
      st.dragging = false;
      st.handle = handle;
      if (handle) {
        // drag starts after a small movement threshold
      } else {
        st.timer = setTimeout(() => {
          if (st.moved) return;
          st.dragging = true;
          try {
            card.setPointerCapture(st.pid);
          } catch (err) {}
          card.classList.add('home-card-dragging');
          if (navigator.vibrate) {
            try {
              navigator.vibrate(8);
            } catch (err) {}
          }
        }, 450);
      }
    });

    grid.addEventListener(
      'pointermove',
      e => {
        if (st.pid !== e.pointerId || !st.card) return;
        const dx = e.clientX - st.startX;
        const dy = e.clientY - st.startY;
        if (Math.hypot(dx, dy) > 8) st.moved = true;

        // long-press cancelled by movement -> allow scroll
        if (!st.dragging && !st.handle && st.timer && st.moved) {
          clearTimer();
          st.card = null;
          st.pid = null;
          return;
        }

        // handle drag starts after movement threshold
        if (!st.dragging && st.handle && st.moved) {
          st.dragging = true;
          try {
            st.card.setPointerCapture(st.pid);
          } catch (err) {}
          st.card.classList.add('home-card-dragging');
        }

        if (!st.dragging) return;
        try {
          e.preventDefault();
        } catch (err) {}

        grid
          .querySelectorAll('.home-card')
          .forEach(c => c.classList.remove('home-card-drop-target'));
        const target = document.elementFromPoint
          ? document.elementFromPoint(e.clientX, e.clientY)
          : null;
        const targetCard = target && target.closest ? target.closest('.home-card') : null;
        if (targetCard && targetCard !== st.card) {
          targetCard.classList.add('home-card-drop-target');
          const rect = targetCard.getBoundingClientRect();
          const midY = rect.top + rect.height / 2;
          if (e.clientY < midY) {
            grid.insertBefore(st.card, targetCard);
          } else {
            grid.insertBefore(st.card, targetCard.nextSibling);
          }
        }
      },
      { passive: false }
    );

    function finish(e) {
      if (st.pid !== e.pointerId) return;
      clearTimer();
      if (st.dragging && st.card) {
        st.card.classList.remove('home-card-dragging');
        grid
          .querySelectorAll('.home-card')
          .forEach(c => c.classList.remove('home-card-drop-target'));
        // persist new order, preserving hidden cards positions
        try {
          const visibleOrder = Array.from(grid.querySelectorAll('.home-card')).map(c =>
            c.getAttribute('data-card')
          );
          const layout = loadLayout();
          const oldOrder = Array.isArray(layout.order)
            ? layout.order.slice()
            : DEFAULT_CARD_ORDER.slice();
          const seen = new Set();
          const newFull = [];
          let vi = 0;
          oldOrder.forEach(id => {
            if (visibleOrder.indexOf(id) !== -1) {
              if (vi < visibleOrder.length) {
                const v = visibleOrder[vi++];
                if (!seen.has(v)) {
                  seen.add(v);
                  newFull.push(v);
                }
              }
            } else {
              if (!seen.has(id)) {
                seen.add(id);
                newFull.push(id);
              }
            }
          });
          while (vi < visibleOrder.length) {
            const v = visibleOrder[vi++];
            if (!seen.has(v)) {
              seen.add(v);
              newFull.push(v);
            }
          }
          ALL_CARDS.forEach(c => {
            if (!seen.has(c.id)) {
              seen.add(c.id);
              newFull.push(c.id);
            }
          });
          layout.order = _normalizeOrder(newFull, oldOrder);
          saveLayout(layout);
        } catch (err) {}
      }
      st.card = null;
      st.pid = null;
      st.dragging = false;
      st.handle = false;
      st.moved = false;
    }

    grid.addEventListener('pointerup', finish);
    grid.addEventListener('pointercancel', finish);
  }

  window.JarvisHomeDashboard = {
    LAYOUT_KEY,
    ALL_CARDS,
    DEFAULT_CARD_ORDER,
    defaultLayout,
    normalizeLayout,
    loadLayout,
    saveLayout,
    render,
    getOrder,
    reorderCards,
    moveCard,
  };

  // auto-register? no
})();
