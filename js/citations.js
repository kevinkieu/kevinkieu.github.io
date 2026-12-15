/* ==========================================================================
   Jarvis AI - Citation helpers (Wave 2B)
   Chuẩn hoá nguồn RAG/Web đã thực sự truy xuất cho một câu trả lời, biến
   marker [1] [2] trong nội dung thành chip bấm được, mở đoạn gốc/liên kết
   trong SidePanel (tab Xem trước). Không bao giờ bịa nguồn: chỉ dùng đúng
   danh sách nguồn do send-pipeline truyền vào.
   Nạp như classic script trước chat-render.js (và trước sync-merge? không cần).
   ========================================================================== */
(function () {
  'use strict';

  const MAX_CITATIONS = 20;
  const MAX_PASSAGE_CHARS = 4000;

  function _str(v, max) {
    let s = String(v == null ? '' : v).trim();
    if (max && s.length > max) s = s.slice(0, max);
    return s;
  }

  function _isHttpUrl(url) {
    return /^https?:\/\/\S+$/i.test(String(url || '').trim());
  }

  /**
   * Chuẩn hoá danh sách nguồn trích dẫn trước khi lưu vào message hoặc render.
   * Trả về null khi không có nguồn hợp lệ (tin nhắn không có nguồn giữ nguyên).
   * Mỗi nguồn: { index, kind: 'web'|'rag', title, url, passage, source }
   */
  function normalizeCitations(list) {
    if (!Array.isArray(list)) return null;
    const out = [];
    const seen = new Set();
    for (const raw of list) {
      if (!raw || typeof raw !== 'object') continue;
      const kind = raw.kind === 'web' || raw.kind === 'url' ? 'web' : 'rag';
      let url = _str(raw.url, 1000);
      if (url && !_isHttpUrl(url)) url = '';
      if (kind === 'web' && !url) continue;
      const title = _str(raw.title || raw.name, 300) || (url ? url : 'Nguồn');
      const passage = _str(
        raw.passage != null ? raw.passage : raw.text != null ? raw.text : raw.snippet,
        MAX_PASSAGE_CHARS
      );
      const source = _str(raw.source || raw.sourceLabel, 120);
      if (kind === 'rag' && !passage && !title) continue;
      const key = (url ? 'u:' + url : 't:' + title + '|' + passage.slice(0, 80)).toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        index: out.length + 1,
        kind,
        title,
        url,
        passage,
        source,
      });
      if (out.length >= MAX_CITATIONS) break;
    }
    return out.length ? out : null;
  }

  /**
   * Tách kết quả tìm kiếm web dạng text (Tavily/Serper trong js/search.js):
   *   - **Tiêu đề**
   *     *Nội dung*: ...
   *     *Nguồn*: https://...
   * Trả về mảng nguồn { kind:'web', title, url, passage, source }.
   */
  function parseWebSearchSources(searchText) {
    const text = String(searchText == null ? '' : searchText);
    if (!text.trim()) return [];
    const blocks = text.split(/\n\s*\n/);
    const out = [];
    const seenUrls = new Set();
    for (const block of blocks) {
      const titleMatch = block.match(/^\s*-\s+\*\*(.+?)\*\*/);
      if (!titleMatch) continue;
      const urlMatch = block.match(/\*Nguồn\*:\s*(\S+)/i) || block.match(/https?:\/\/\S+/i);
      const url = urlMatch ? String(urlMatch[1] || urlMatch[0] || '').trim() : '';
      if (!_isHttpUrl(url)) continue;
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);
      const passageMatch = block.match(/\*Nội dung\*:\s*([\s\S]*?)(?:\n\s*\*Nguồn\*|$)/i);
      const title = _str(titleMatch[1], 300);
      const passage = _str(passageMatch ? passageMatch[1] : '', MAX_PASSAGE_CHARS);
      out.push({
        kind: 'web',
        title: title || url,
        url,
        passage,
        source: 'Web',
      });
      if (out.length >= 10) break;
    }
    return out;
  }

  function citationsFromRagMatches(matches) {
    const list = Array.isArray(matches) ? matches : [];
    const out = [];
    for (const m of list) {
      if (!m || typeof m !== 'object') continue;
      const item = m.item && typeof m.item === 'object' ? m.item : m;
      const type = item.type || 'memory';
      const source =
        type === 'memory' ? 'Trí nhớ Second Brain / Kho tri thức' : 'Tài liệu RAG Studio';
      const title = _str(item.title || item.docName || 'Tri thức', 300);
      const passage = _str(item.text || '', MAX_PASSAGE_CHARS);
      if (!title && !passage) continue;
      out.push({
        kind: 'rag',
        title,
        url: '',
        passage,
        source,
        similarity: typeof m.similarity === 'number' ? m.similarity : undefined,
      });
    }
    return out;
  }

  function _createChip(doc, citation, opts) {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'citation-chip';
    btn.textContent = '[' + citation.index + ']';
    btn.title = 'Nguồn [' + citation.index + ']: ' + (citation.title || 'Nguồn');
    btn.setAttribute('aria-label', btn.title);
    btn.addEventListener('click', function (ev) {
      if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
      if (typeof opts.onOpen === 'function') opts.onOpen(citation);
      else openCitationSource(citation);
    });
    return btn;
  }

  function _createFooter(doc, citations, opts) {
    const wrap = doc.createElement('div');
    wrap.className = 'citation-sources';
    const label = doc.createElement('span');
    label.className = 'citation-sources-label';
    label.textContent = 'Nguồn:';
    wrap.appendChild(label);
    for (const c of citations) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'citation-chip citation-chip-named';
      btn.textContent = '[' + c.index + '] ' + (c.title || 'Nguồn');
      btn.title = c.url ? c.title + ' — ' + c.url : c.title;
      btn.setAttribute('aria-label', 'Mở nguồn [' + c.index + ']: ' + (c.title || 'Nguồn'));
      btn.addEventListener('click', function (ev) {
        if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
        if (typeof opts.onOpen === 'function') opts.onOpen(c);
        else openCitationSource(c);
      });
      wrap.appendChild(btn);
    }
    return wrap;
  }

  /**
   * Biến các marker [n] trong text node (bỏ qua code/pre/a/button/thinking)
   * thành chip bấm được. Nếu câu trả lời có nguồn nhưng không có marker hợp lệ,
   * chèn dải "Nguồn:" để người dùng vẫn mở được nguồn đã truy xuất.
   * Trả về số chip inline đã tạo, hoặc null nếu không có nguồn.
   */
  function applyCitationChips(container, citations, opts) {
    if (!container || typeof container.querySelectorAll !== 'function') return null;
    const norm = normalizeCitations(citations);
    if (!norm || !norm.length) return null;
    if (container.querySelector('.citation-chip')) return 0;
    const doc = container.ownerDocument || (typeof document !== 'undefined' ? document : null);
    if (!doc) return null;
    const options = opts || {};
    const byIndex = new Map(norm.map(c => [c.index, c]));
    const skipTags = new Set([
      'pre',
      'code',
      'script',
      'style',
      'a',
      'button',
      'textarea',
      'input',
      'svg',
    ]);
    let chipCount = 0;

    function transform(node) {
      if (!node) return;
      if (node.nodeType === 3) {
        const text = node.nodeValue || '';
        if (text.indexOf('[') === -1) return;
        const re = /\[(\d{1,2})\]/g;
        let match;
        let last = 0;
        let frag = null;
        while ((match = re.exec(text))) {
          const n = parseInt(match[1], 10);
          const cit = byIndex.get(n);
          if (!cit) continue;
          if (!frag) frag = doc.createDocumentFragment();
          if (match.index > last)
            frag.appendChild(doc.createTextNode(text.slice(last, match.index)));
          frag.appendChild(_createChip(doc, cit, options));
          chipCount++;
          last = re.lastIndex;
        }
        if (frag) {
          if (last < text.length) frag.appendChild(doc.createTextNode(text.slice(last)));
          if (node.parentNode) node.parentNode.replaceChild(frag, node);
        }
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = String(node.tagName || '').toLowerCase();
      if (skipTags.has(tag)) return;
      if (node.classList && node.classList.contains('citation-sources')) return;
      const children = Array.prototype.slice.call(node.childNodes || []);
      children.forEach(transform);
    }

    transform(container);
    if (chipCount === 0) {
      container.appendChild(_createFooter(doc, norm, options));
    }
    return chipCount;
  }

  function _isSidePanelUsable() {
    try {
      if (
        typeof window !== 'undefined' &&
        typeof window.innerWidth === 'number' &&
        window.innerWidth <= 768
      ) {
        return false;
      }
      const root =
        typeof document !== 'undefined' ? document.getElementById('side-panel-root') : null;
      if (!root) return false;
      if (typeof window.getComputedStyle === 'function') {
        const cs = window.getComputedStyle(root);
        if (cs && cs.display === 'none') return false;
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function _removeMobileModal() {
    try {
      const old = document.getElementById('citation-mobile-modal');
      if (old) old.remove();
      const oldBg = document.getElementById('citation-mobile-backdrop');
      if (oldBg) oldBg.remove();
    } catch (_) {}
  }

  function showMobileCitationModal(citation) {
    if (typeof document === 'undefined') return;
    _removeMobileModal();
    const c = citation || {};
    const backdrop = document.createElement('div');
    backdrop.id = 'citation-mobile-backdrop';
    backdrop.className = 'citation-mobile-backdrop';

    const modal = document.createElement('div');
    modal.id = 'citation-mobile-modal';
    modal.className = 'modal-box citation-source-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Nguồn trích dẫn');

    const header = document.createElement('div');
    header.className = 'modal-header';
    const h3 = document.createElement('h3');
    h3.textContent = '🔗 Nguồn [' + (c.index || 1) + ']';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'close-btn icon-btn';
    closeBtn.setAttribute('aria-label', 'Đóng nguồn');
    closeBtn.textContent = '×';
    const close = () => {
      _removeMobileModal();
      document.removeEventListener('keydown', onKey);
    };
    const onKey = ev => {
      if (ev.key === 'Escape') close();
    };
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    header.append(h3, closeBtn);

    const body = document.createElement('div');
    body.className = 'citation-source-body';
    const title = document.createElement('div');
    title.className = 'citation-source-title';
    title.textContent = c.title || 'Nguồn';
    const meta = document.createElement('div');
    meta.className = 'citation-source-meta';
    meta.textContent = c.source || (c.kind === 'web' ? 'Web' : 'Kho tri thức');
    body.append(title, meta);
    if (c.passage) {
      const pre = document.createElement('pre');
      pre.className = 'citation-source-passage';
      pre.textContent = c.passage;
      body.appendChild(pre);
    }
    if (c.url) {
      const link = document.createElement('a');
      link.className = 'btn citation-source-link';
      link.href = c.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = '🌐 Mở liên kết gốc';
      body.appendChild(link);
    }
    modal.append(header, body);
    document.body.append(backdrop, modal);
    try {
      closeBtn.focus();
    } catch (_) {}
  }

  /**
   * Mở nguồn trong SidePanel (tab Xem trước) qua event jarvis:citation-open.
   * Trên mobile (SidePanel bị ẩn) hiện modal nguồn thay thế để vẫn xem được.
   */
  function openCitationSource(citation) {
    if (!citation || typeof citation !== 'object') return false;
    const normList = normalizeCitations([
      {
        kind: citation.kind,
        title: citation.title,
        url: citation.url,
        passage: citation.passage,
        source: citation.source,
      },
    ]);
    const c = (normList && normList[0]) || Object.assign({ index: 1, kind: 'rag' }, citation);
    const detail = {
      index: citation.index || c.index || 1,
      kind: c.kind,
      title: c.title || 'Nguồn',
      url: c.url || '',
      passage: c.passage || '',
      source: c.source || '',
    };
    try {
      if (window.JarvisUI && typeof window.JarvisUI.setPanelTab === 'function')
        window.JarvisUI.setPanelTab('preview');
      if (window.JarvisUI && typeof window.JarvisUI.setRightPanelOpen === 'function')
        window.JarvisUI.setRightPanelOpen(true);
    } catch (_) {}
    try {
      window.dispatchEvent(new CustomEvent('jarvis:citation-open', { detail: detail }));
    } catch (_) {}
    if (!_isSidePanelUsable()) showMobileCitationModal(detail);
    return true;
  }

  const api = {
    normalizeCitations,
    parseWebSearchSources,
    citationsFromRagMatches,
    applyCitationChips,
    openCitationSource,
  };

  if (typeof window !== 'undefined') {
    window.JarvisCitations = api;
    window.openCitationSource = openCitationSource;
  }
})();
