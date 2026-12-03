/* ==========================================================================
   Jarvis AI - Nạp HTML của modal nặng theo nhu cầu (js/modal-loader.js)

   Bốn modal lớn (TTS Studio, Phiên dịch trực tiếp, Kho tri thức/RAG, Đồng bộ
   Gist) không còn nằm trong index.html. Chúng được tách thành file partial và
   chỉ chèn vào DOM khi thật sự cần, nhờ vậy index.html nhẹ hơn ~48KB và lúc
   khởi động bớt ~700 phần tử DOM.

   Dùng:  await window.ModalLoader.ensure('tts');

   Ghi chú kỹ thuật:
   - Phần tử được chèn NGAY TRƯỚC #modal-overlay trong .app-container, đúng chỗ
     các modal tĩnh đang nằm, nên ngữ cảnh xếp lớp (z-index) và CSS không đổi.
   - Gọi nhiều lần chỉ tải một lần (cache theo tên + promise đang chờ).
   - Các module dùng modal này (tts.js, translate.js, rag.js, sync.js) đọc DOM
     ngay lúc nạp, nên js/module-loader.js gọi ensure() TRƯỚC khi chèn <script>.
   ========================================================================== */
(function () {
  'use strict';

  // ?v= chỉ để bust cache; SW xử lý /partials/ theo kiểu network-first.
  const VERSION = '1';
  const PARTIALS = {
    tts: './partials/tts.html',
    translate: './partials/translate.html',
    rag: './partials/rag.html',
    sync: './partials/sync.html',
    settings: './partials/settings.html',
    medication: './partials/medication.html',
    briefing: './partials/briefing.html',
  };
  // CSS riêng cho từng partial (chỉ nạp khi modal lần đầu mở)
  const PARTIAL_CSS = {
    tts: './css/tts.css',
    translate: './css/translate.css',
    rag: './css/rag.css',
  };

  const done = Object.create(null);
  const pending = Object.create(null);
  const cssDone = Object.create(null);
  const cssPending = Object.create(null);

  function mountTarget() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay && overlay.parentElement) return overlay.parentElement;
    return document.body;
  }

  function insert(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const frag = tpl.content;
    const target = mountTarget();
    const overlay = document.getElementById('modal-overlay');
    if (overlay && overlay.parentElement === target) target.insertBefore(frag, overlay);
    else target.appendChild(frag);
  }

  function loadCss(name) {
    if (cssDone[name]) return Promise.resolve();
    if (cssPending[name]) return cssPending[name];
    const url = PARTIAL_CSS[name];
    if (!url) return Promise.resolve();
    cssPending[name] = fetch(url + '?v=' + VERSION, { credentials: 'same-origin' })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status + ' khi tải CSS ' + url);
        return res.text();
      })
      .then(css => {
        if (!css || !css.trim()) return;
        const style = document.createElement('style');
        style.textContent = css;
        style.dataset.partialCss = name;
        document.head.appendChild(style);
        cssDone[name] = true;
        delete cssPending[name];
      })
      .catch(err => {
        delete cssPending[name];
        console.warn('[ModalLoader] Không nạp được CSS "' + name + '":', err);
      });
    return cssPending[name];
  }

  /**
   * Bảo đảm markup của modal đã có trong DOM.
   * @param {'tts'|'translate'|'rag'|'sync'} name
   * @returns {Promise<boolean>}
   */
  function ensure(name) {
    if (done[name]) return Promise.resolve(true);
    if (pending[name]) return pending[name];

    const url = PARTIALS[name];
    if (!url) return Promise.reject(new Error('Modal không hỗ trợ: ' + name));

    const started = performance.now();
    pending[name] = fetch(url + '?v=' + VERSION, { credentials: 'same-origin' })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status + ' khi tải ' + url);
        return res.text();
      })
      .then(html => {
        if (!html || !html.trim()) throw new Error('Partial rỗng: ' + url);
        insert(html);
        loadCss(name);
        done[name] = true;
        delete pending[name];
        try {
          window.JarvisPerf?.mark('partial:' + name, {
            ms: Math.round(performance.now() - started),
          });
        } catch (_) {}
        document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name } }));
        return true;
      })
      .catch(err => {
        delete pending[name];
        console.warn('[ModalLoader] Không nạp được partial "' + name + '":', err);
        throw err;
      });

    return pending[name];
  }

  /** Tải trước (không chặn) - dùng cho intent prefetch. */
  function preload(name) {
    ensure(name).catch(() => {});
  }

  window.ModalLoader = {
    PARTIALS,
    ensure,
    preload,
    isLoaded: name => !!done[name],
  };
})();
