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

  function defaultLayout() {
    const o = {};
    ALL_CARDS.forEach(c => (o[c.id] = true));
    return o;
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
    if (!obj || typeof obj !== 'object') return base;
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
      '<header class="home-card-head"><span class="home-card-title">' +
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

    let html = '<div class="home-bento" id="home-bento-grid">';

    // greeting
    if (layout.greeting) {
      html += cardShell(
        'greeting',
        '👋 Lời chào',
        '<div class="home-greeting">' +
          escapeHtml(greeting) +
          '</div><div class="home-date">' +
          escapeHtml(dateStr) +
          '</div>'
      );
    }

    // weather placeholder
    if (layout.weather) {
      html += cardShell(
        'weather',
        '🌤️ Thời tiết',
        '<div class="home-weather-placeholder">Chưa cập nhật thời tiết.</div>' +
          '<button type="button" class="btn btn-xs" data-home-action="open-briefing">Mở bản tin</button>'
      );
    }

    // briefing
    if (layout.briefing) {
      html += cardShell(
        'briefing',
        '📰 Bản tin ngày mới',
        (briefing
          ? '<div class="home-briefing-excerpt">' + escapeHtml(briefing) + '…</div>'
          : '<div class="home-empty-hint">Chưa có bản tin hôm nay.</div>') +
          '<button type="button" class="btn btn-xs" data-home-action="open-briefing">Mở bản tin</button>'
      );
    }

    // medication
    if (layout.medication) {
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
      html += cardShell('medication', '💊 Thuốc sắp uống', body);
    }

    // memory
    if (layout.memory) {
      html += cardShell(
        'memory',
        '🧠 Trí nhớ nổi bật',
        mem
          ? '<div class="home-memory-text">' + escapeHtml(mem) + '</div>'
          : '<div class="home-empty-hint">Chưa có trí nhớ nổi bật.</div>'
      );
    }

    // reminders
    if (layout.reminders) {
      let body = '<div class="home-empty-hint">Chưa có nhắc việc.</div>';
      if (rems.length) {
        body =
          '<ul class="home-reminders-list">' +
          rems
            .map(r => '<li>' + escapeHtml(r.text || r.title || JSON.stringify(r)) + '</li>')
            .join('') +
          '</ul>';
      }
      html += cardShell('reminders', '⏰ Nhắc việc', body);
    }

    // quick prompts
    if (layout.quickPrompts) {
      html += cardShell(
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
    }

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
  }

  window.JarvisHomeDashboard = {
    LAYOUT_KEY,
    ALL_CARDS,
    defaultLayout,
    normalizeLayout,
    loadLayout,
    saveLayout,
    render,
  };

  // auto-register? no
})();
