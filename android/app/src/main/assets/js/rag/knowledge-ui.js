/* ==========================================================================
   Jarvis AI - Knowledge Modal Panels (Wave C split: js/rag/knowledge-ui.js)
   Trích từ js/rag.js: memory dashboard (renderMemoryList), in-place memory
   editing (editMemory), persona synthesis (synthesizePersonaProfile), docs
   list (renderDocsList), escapeHtml và updateRagUI. Classic IIFE expose
   window.JarvisRAGKnowledgeUI; js/rag.js inject getAllVectorItems,
   saveVectorItem, ensureGenAI, getActiveApiKey, getEmbedding,
   PRIMARY_EMBEDDING_MODEL và getSearchKeyword qua configure() để hành vi
   giữ nguyên tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  /**
   * @typedef {Object} KnowledgeUIDeps
   * @property {(type?: string|null) => Promise<Array>} getAllVectorItems
   * @property {(item: Object) => Promise<*>} saveVectorItem
   * @property {() => Promise<*>} ensureGenAI
   * @property {() => string|null} getActiveApiKey
   * @property {(input: any, options?: Object) => Promise<Array<number>|null>} getEmbedding
   * @property {string} PRIMARY_EMBEDDING_MODEL
   * @property {() => string} getSearchKeyword
   */
  /** @type {KnowledgeUIDeps} */
  let deps = {
    getAllVectorItems: async () => [],
    saveVectorItem: async () => {},
    ensureGenAI: async () => {},
    getActiveApiKey: () => null,
    getEmbedding: async () => null,
    PRIMARY_EMBEDDING_MODEL: 'gemini-embedding-2',
    getSearchKeyword: () => '',
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  function getAllVectorItems(type) {
    return deps.getAllVectorItems(type);
  }
  function saveVectorItem(item) {
    return deps.saveVectorItem(item);
  }
  function ensureGenAI() {
    return deps.ensureGenAI();
  }
  function getActiveApiKey() {
    return deps.getActiveApiKey();
  }
  function getEmbedding(input, options) {
    return deps.getEmbedding(input, options);
  }

  // --- MEMORY DASHBOARD STATE ---
  let activeMemoryCategory = 'all';

  async function renderMemoryList() {
    const container = document.getElementById('memory-list-container');
    const countBadge = document.getElementById('memory-count-badge');
    const pillsContainer = document.getElementById('memory-category-pills');
    if (!container) return;

    try {
      const allItems = await getAllVectorItems('memory');
      if (countBadge) countBadge.innerText = `${allItems.length} mục`;

      // 1. Render Category Filter Pills with counts
      if (pillsContainer) {
        const counts = { personal: 0, work: 0, project: 0, hobbies: 0, rules: 0 };
        allItems.forEach(it => {
          const cat = it.category || 'personal';
          if (counts[cat] !== undefined) counts[cat]++;
          else counts.personal++;
        });

        pillsContainer.innerHTML = `
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'all' ? 'active' : ''}" data-cat="all">🌟 Tất cả (${allItems.length})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'personal' ? 'active' : ''}" data-cat="personal">👤 Cá nhân (${counts.personal})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'work' ? 'active' : ''}" data-cat="work">💼 Công việc (${counts.work})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'project' ? 'active' : ''}" data-cat="project">🚀 Dự án (${counts.project})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'hobbies' ? 'active' : ''}" data-cat="hobbies">🎨 Sở thích (${counts.hobbies})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'rules' ? 'active' : ''}" data-cat="rules">⚖️ Quy tắc (${counts.rules})</button>
        `;

        pillsContainer.querySelectorAll('.memory-cat-pill').forEach(pill => {
          pill.onclick = e => {
            e.preventDefault();
            activeMemoryCategory = pill.getAttribute('data-cat');
            renderMemoryList();
          };
        });
      }

      // 2. Filter items by Category & Search Keyword
      const memorySearchKeyword = deps.getSearchKeyword() || '';
      let filtered = allItems;
      if (activeMemoryCategory !== 'all') {
        filtered = filtered.filter(it => (it.category || 'personal') === activeMemoryCategory);
      }
      if (memorySearchKeyword) {
        const kw = memorySearchKeyword.toLowerCase();
        filtered = filtered.filter(
          it =>
            (it.title && it.title.toLowerCase().includes(kw)) ||
            (it.text && it.text.toLowerCase().includes(kw))
        );
      }

      if (!allItems.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:0.82rem;">
            Chưa có mẩu trí nhớ nào. Hãy thêm thông tin về bạn, sở thích hoặc quy tắc làm việc ở trên!
          </div>
        `;
        return;
      }

      if (!filtered.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:22px 12px;color:var(--text-muted);font-size:0.82rem;">
            🔍 Không tìm thấy mẩu trí nhớ nào khớp với bộ lọc hiện tại.
          </div>
        `;
        return;
      }

      const catMap = {
        personal: 'Cá nhân',
        work: 'Công việc',
        hobbies: 'Sở thích',
        project: 'Dự án',
        rules: 'Quy tắc',
      };

      container.innerHTML = filtered
        .map(item => {
          const dateStr = new Date(item.updatedAt || item.createdAt).toLocaleDateString('vi-VN');
          const catName = catMap[item.category] || item.category || 'Cá nhân';
          return `
          <div class="memory-card" id="card-${item.id}">
            <div class="memory-card-header">
              <span class="memory-card-title">
                📌 ${escapeHtml(item.title)}
              </span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="memory-tag ${item.category || 'personal'}">${catName}</span>
                <button class="icon-btn" data-memory-id="${encodeURIComponent(item.id)}" data-action="rag-edit-memory" title="Chỉnh sửa mẩu trí nhớ" style="width:24px;height:24px;font-size:0.82rem;">
                  ✏️
                </button>
                <button class="icon-btn" data-memory-id="${encodeURIComponent(item.id)}" data-action="rag-delete-memory" title="Xóa mẩu trí nhớ" style="width:24px;height:24px;color:var(--danger);font-size:0.82rem;">
                  🗑️
                </button>
              </div>
            </div>
            <div class="memory-card-body" id="body-${item.id}">${escapeHtml(item.text)}</div>
            <div class="memory-card-footer">
              <span>Đã nhúng Vector (${deps.PRIMARY_EMBEDDING_MODEL})</span>
              <span>${dateStr}</span>
            </div>
          </div>
        `;
        })
        .join('');
    } catch (e) {
      console.error('renderMemoryList error:', e);
    }
  }

  // --- IN-PLACE MEMORY EDITING ---
  async function editMemory(id) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;

    const items = await getAllVectorItems('memory');
    const item = items.find(x => x.id === id);
    if (!item) return;

    card.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;padding:4px 0;">
        <div style="display:flex;gap:8px;">
          <input type="text" id="edit-title-${id}" class="modern-input" value="${escapeHtml(item.title)}" style="flex:2;font-size:0.82rem;font-weight:700;" placeholder="Tiêu đề...">
          <select id="edit-cat-${id}" class="modern-select" style="flex:1;font-size:0.8rem;padding:4px 8px;">
            <option value="personal" ${item.category === 'personal' ? 'selected' : ''}>Cá nhân</option>
            <option value="work" ${item.category === 'work' ? 'selected' : ''}>Công việc</option>
            <option value="project" ${item.category === 'project' ? 'selected' : ''}>Dự án</option>
            <option value="hobbies" ${item.category === 'hobbies' ? 'selected' : ''}>Sở thích</option>
            <option value="rules" ${item.category === 'rules' ? 'selected' : ''}>Quy tắc</option>
          </select>
        </div>
        <textarea id="edit-text-${id}" class="modern-input" rows="3" style="width:100%;font-size:0.82rem;resize:vertical;" placeholder="Nội dung ghi nhớ...">${escapeHtml(item.text)}</textarea>
        <div style="display:flex;justify-content:flex-end;gap:6px;">
          <button type="button" class="btn" data-action="rag-render-memory-list" style="font-size:0.75rem;padding:4px 10px;">Hủy</button>
          <button type="button" id="btn-save-edit-${id}" class="btn primary" style="font-size:0.75rem;padding:4px 12px;">💾 Lưu cập nhật</button>
        </div>
      </div>
    `;

    document.getElementById(`btn-save-edit-${id}`).onclick = async () => {
      const newTitle = (document.getElementById(`edit-title-${id}`)?.value || '').trim();
      const newCat = document.getElementById(`edit-cat-${id}`)?.value || 'personal';
      const newText = (document.getElementById(`edit-text-${id}`)?.value || '').trim();

      if (!newText) {
        if (typeof window.showToast === 'function')
          window.showToast('Nội dung không được để trống!', 'warning');
        return;
      }

      const saveBtn = document.getElementById(`btn-save-edit-${id}`);
      saveBtn.disabled = true;
      saveBtn.innerText = 'Đang tải thư viện...';

      try {
        await ensureGenAI();
        saveBtn.innerText = 'Đang nhúng...';
        const key = getActiveApiKey();
        const newEmbedding = await getEmbedding(newText, {
          taskType: 'RETRIEVAL_DOCUMENT',
          title: newTitle,
          apiKey: key,
        });

        const updatedItem = {
          ...item,
          title: newTitle || 'Ghi nhớ',
          category: newCat,
          text: newText,
          vector: newEmbedding,
          updatedAt: Date.now(),
        };

        await saveVectorItem(updatedItem);

        if (typeof window.showToast === 'function')
          window.showToast('✓ Đã cập nhật trí nhớ & làm mới vector!', 'success');
        await renderMemoryList();
      } catch (err) {
        if (typeof window.showToast === 'function')
          window.showToast('Lỗi cập nhật: ' + err.message, 'danger');
        saveBtn.disabled = false;
        saveBtn.innerText = '💾 Lưu cập nhật';
      }
    };
  }

  // --- PERSONA SYNTHESIS ENGINE (GEMINI 3.6 FLASH / 3.5 FLASH-LITE) ---
  async function synthesizePersonaProfile() {
    const summaryBox = document.getElementById('persona-summary-box');
    const summaryText = document.getElementById('persona-summary-text');
    const btn = document.getElementById('btn-synthesize-persona');
    if (!summaryBox || !summaryText) return;

    summaryBox.style.display = 'block';
    summaryText.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;padding:12px;color:var(--text-muted);">
        <span class="hf-pulse-dot" style="background:var(--primary);width:10px;height:10px;"></span>
        <span>Jarvis đang dùng <strong>Gemini 3.6 Flash</strong> phân tích toàn bộ mẩu trí nhớ để phác họa chân dung cá nhân...</span>
      </div>
    `;

    try {
      const allMemories = await getAllVectorItems('memory');
      if (!allMemories.length) {
        summaryText.innerHTML = `
          <div style="color:var(--text-muted);font-style:italic;padding:8px 0;">
            Chưa có mẩu trí nhớ nào trong Second Brain. Hãy thêm thông tin về bạn (sở thích, công việc, quy tắc) hoặc kích hoạt tính năng "Tự động học & ghi nhớ" khi trò chuyện để Jarvis hiểu bạn hơn nhé!
          </div>
        `;
        return;
      }

      const key = getActiveApiKey();
      if (!key) {
        summaryText.innerHTML = `<span style="color:var(--danger)">Cần có Google API Key để tổng hợp chân dung!</span>`;
        return;
      }
      if (!window.GoogleGenAI) {
        try {
          await ensureGenAI();
        } catch (e) {
          summaryText.innerHTML = `<span style="color:var(--danger)">Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng và thử lại.</span>`;
          return;
        }
      }
      if (!window.GoogleGenAI) {
        summaryText.innerHTML = `<span style="color:var(--danger)">Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng và thử lại.</span>`;
        return;
      }

      const memorySummary = allMemories
        .map((m, idx) => `[Mục ${idx + 1}] (${m.category || 'personal'}): ${m.title} - ${m.text}`)
        .join('\n');

      const prompt = `Bạn là Jarvis - Siêu trí tuệ nhân tạo và trợ lý cá nhân tận tâm.
Dưới đây là danh sách toàn bộ các mẩu dữ liệu trí nhớ (Second Brain) mà bạn đã ghi nhớ về người dùng của mình:
${memorySummary}

Dựa trên dữ liệu trên, hãy phác họa chân dung tổng thể về người dùng (Persona Profile) một cách ngắn gọn, sâu sắc, súc tích và có cấu trúc:
1. 👤 **Tổng quan & Bản sắc:** Tên/cách xưng hô, nghề nghiệp, phong cách làm việc và giao tiếp.
2. 🎯 **Mục tiêu & Dự án trọng tâm:** Những gì người dùng đang tập trung xây dựng hoặc phát triển.
3. 🎨 **Sở thích & Phong cách sống:** Thói quen, sở thích cá nhân.
4. ⚖️ **Quy tắc vàng:** Các nguyên tắc ứng xử, cách phản hồi mà Jarvis cần tuân thủ tuyệt đối khi phục vụ người dùng này.

Giọng văn ấm áp, thông minh, tôn trọng, đúng chuẩn Jarvis. Không bịa đặt thông tin chưa có trong trí nhớ.`;

      const ai = new window.GoogleGenAI({ apiKey: key });
      // Bắt buộc dùng Flash-Lite (500 RPD) để bảo toàn quota 20 RPD
      const candidateModels =
        window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
          ? window.AUX_FALLBACK_MODELS.slice()
          : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];
      let resultText = '';
      let lastErr = null;

      for (const m of candidateModels) {
        try {
          const res = await ai.models.generateContent({
            model: m,
            contents: prompt,
            config: {
              temperature: 0.3,
              maxOutputTokens: 800,
              thinkingConfig: { thinkingLevel: 'minimal' },
            },
          });
          if (res.text) {
            resultText = res.text;
            break;
          }
        } catch (err) {
          console.warn(`Persona synthesis failed with ${m}:`, err);
          lastErr = err;
        }
      }

      if (resultText) {
        summaryText.innerHTML =
          window.marked && typeof window.marked.parse === 'function'
            ? window.marked.parse(resultText)
            : `<pre style="white-space:pre-wrap;">${escapeHtml(resultText)}</pre>`;
      } else {
        throw lastErr || new Error('Không nhận được phản hồi từ mô hình.');
      }
    } catch (e) {
      summaryText.innerHTML = `<span style="color:var(--danger)">Lỗi phác họa chân dung: ${escapeHtml(e.message)}</span>`;
    }
  }

  async function renderDocsList() {
    const container = document.getElementById('docs-list-container');
    const countBadge = document.getElementById('docs-count-badge');
    if (!container) return;

    try {
      const allDocs = await getAllVectorItems('doc');
      // Nhóm theo docName
      const docGroups = {};
      allDocs.forEach(item => {
        const name = item.docName || 'Tài liệu không tên';
        if (!docGroups[name]) {
          docGroups[name] = { name, chunks: 0, createdAt: item.createdAt };
        }
        docGroups[name].chunks++;
      });

      const docsArray = Object.values(docGroups);
      if (countBadge) countBadge.innerText = `${docsArray.length} tệp (${allDocs.length} đoạn)`;

      if (!docsArray.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:0.82rem;">
            Chưa có tài liệu nào trong RAG Studio. Hãy tải lên tệp PDF, TXT, MD hoặc dán văn bản ở trên!
          </div>
        `;
        return;
      }

      container.innerHTML = docsArray
        .map(doc => {
          const dateStr = new Date(doc.createdAt).toLocaleDateString('vi-VN');
          return `
          <div class="rag-doc-card">
            <div class="rag-doc-info">
              <span class="rag-doc-title">📄 ${escapeHtml(doc.name)}</span>
              <span class="rag-doc-meta">
                <span>📦 ${doc.chunks} đoạn vector</span>
                <span>📅 ${dateStr}</span>
              </span>
            </div>
            <button class="btn danger" style="padding:4px 10px;font-size:0.75rem;" data-doc-name="${encodeURIComponent(doc.name)}" data-action="rag-delete-doc">
              🗑️ Xóa tệp
            </button>
          </div>
        `;
        })
        .join('');
    } catch (e) {
      console.error('renderDocsList error:', e);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(
      /[&<>'"]/g,
      tag =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          "'": '&#39;',
          '"': '&quot;',
        })[tag] || tag
    );
  }

  function updateRagUI(enabled) {
    const ragStateEl = document.getElementById('rag-memory-state');
    const toggleRagSidebar = document.getElementById('toggle-rag-embedding');
    if (ragStateEl) {
      ragStateEl.innerText = enabled ? 'BẬT' : 'TẮT';
      ragStateEl.style.color = enabled ? 'var(--success)' : 'var(--text-muted)';
    }
    if (toggleRagSidebar) toggleRagSidebar.checked = enabled;
  }

  window.JarvisRAGKnowledgeUI = {
    configure,
    renderMemoryList,
    editMemory,
    synthesizePersonaProfile,
    renderDocsList,
    escapeHtml,
    updateRagUI,
  };
})();
