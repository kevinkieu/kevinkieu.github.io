<script lang="ts">
  // Sidebar island (Phase 2, strangler): giữ NGUYÊN markup/ID của bản vanilla
  // (index.html cũ) để toàn bộ module JS khác không phải đổi. Island chỉ sở hữu DOM.
</script>

<aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <div class="brand-box">
            <div class="brand-logo-badge">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <span class="brand-name">Jarvis AI</span>
          </div>
          <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu">
            <svg class="icon" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div class="sidebar-scroll-content">
          <!-- SIDEBAR QUICK SEARCH -->
          <div class="sidebar-search-box">
            <div class="sidebar-search-input-wrap">
              <svg class="icon icon-sm search-icon" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                id="sidebar-search-input"
                placeholder="Lọc phiên…"
                title="Enter để tìm sâu trong toàn bộ phiên"
                class="modern-input"
              />
            </div>
            <div class="sidebar-search-actions" style="display: flex; gap: 6px; margin-top: 6px; align-items: center">
              <button id="sidebar-search-btn" class="btn" style="flex: 1; font-size: 0.8rem; padding: 6px 8px">
                🔍 Tìm sâu
              </button>
              <span
                id="sidebar-search-count"
                style="font-size: 0.75rem; color: var(--text-muted); min-width: 24px; text-align: right"
              ></span>
            </div>
          </div>

          <!-- SESSIONS & PARAMETERS -->
          <div class="sidebar-section" style="flex: 1">
            <div class="section-title">
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Phiên Hội Thoại
            </div>
            <select id="session-select" class="modern-select"></select>

            <!-- COLOR TAG SELECTOR ROW -->
            <div
              style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4px 6px;
                background: var(--bg-card);
                border-radius: var(--radius-md);
                border: 1px solid var(--border);
              "
            >
              <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted)">Màu nhãn:</span>
              <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên">
                <button type="button" class="color-chip-btn" data-color="#2563eb" style="background: #2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button>
                <button type="button" class="color-chip-btn" data-color="#10b981" style="background: #10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button>
                <button type="button" class="color-chip-btn" data-color="#f59e0b" style="background: #f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button>
                <button type="button" class="color-chip-btn" data-color="#ef4444" style="background: #ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button>
                <button type="button" class="color-chip-btn" data-color="#8b5cf6" style="background: #8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button>
                <button
                  type="button"
                  class="color-chip-btn"
                  data-color="none"
                  style="background: transparent; border: 1px dashed var(--border); position: relative"
                  title="Không màu"
                  aria-label="Bỏ nhãn màu"
                  >×</button
                >
              </div>
            </div>

            <!-- CONTEXT & SEARCH TOGGLES -->
            <div
              style="
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin-top: 6px;
                padding: 10px;
                background: var(--bg-card);
                border-radius: var(--radius-md);
                border: 1px solid var(--border);
              "
            >
              <label
                style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
              >
                <input type="checkbox" id="toggle-global-context" checked /> 🌍 Ngữ cảnh Toàn cục
              </label>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--primary);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
              >
                <input type="checkbox" id="toggle-search" /> 🌐 Tìm kiếm Web
              </label>
              <div id="search-engine-box" style="margin-left: 22px; display: none">
                <select id="search-engine-select" class="modern-select" style="font-size: 0.75rem; padding: 4px 8px">
                  <option value="tavily" selected>⚡ Tavily AI Search (Tối ưu nhất)</option>
                  <option value="serper">🔎 Serper.dev Google</option>
                </select>
              </div>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model"
              >
                <input type="checkbox" id="toggle-url-scrape" /> 🔗 Tự bóc tách Link trong chat
              </label>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--primary);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)"
              >
                <input type="checkbox" id="toggle-fact-check" checked /> ✅ Kiểm chứng thông tin
              </label>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.8rem;
                  font-weight: 600;
                  color: var(--success);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
              >
                <input type="checkbox" id="toggle-memory" checked /> 🧠 Bộ nhớ ngữ cảnh
              </label>
              <div
                id="context-count-row"
                style="
                  margin-left: 22px;
                  font-size: 0.78rem;
                  color: var(--text-muted);
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
              >
                <span>💬 Số tin nhắn ngữ cảnh:</span>
                <input
                  type="number"
                  id="context-message-count"
                  min="1"
                  max="200"
                  value="10"
                  style="
                    width: 56px;
                    padding: 3px 6px;
                    font-size: 0.75rem;
                    background: var(--input-bg);
                    border: 1px solid var(--border);
                    color: var(--text-main);
                    border-radius: 4px;
                  "
                />
                <span style="font-size: 0.72rem">tin nhắn gần nhất</span>
              </div>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.78rem;
                  font-weight: 600;
                  color: #8b5cf6;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn"
              >
                <input type="checkbox" id="toggle-auto-summary" checked /> 🧬 Nén trí nhớ dài hạn
              </label>
              <label
                style="
                  cursor: pointer;
                  font-size: 0.78rem;
                  font-weight: 600;
                  color: #10b981;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                "
                title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2"
              >
                <input type="checkbox" id="toggle-rag-embedding" checked /> 🧠 Trí nhớ Vector RAG
              </label>
            </div>
            <button
              id="btn-open-knowledge-sidebar"
              class="btn"
              onclick={() => window.openKnowledgeModal?.()}
              style="
                width: 100%;
                margin-top: 8px;
                background: var(--bg-card);
                border: 1px solid var(--border);
                font-size: 0.8rem;
                gap: 6px;
                justify-content: center;
                font-weight: 600;
              "
              title="Quản lý Kho Tri Thức Cá Nhân & RAG Studio"
            >
              📚 Kho tri thức
            </button>

            <!-- GEMINI MODEL SELECT -->
            <div style="margin-top: 6px">
              <span class="field-label">🤖 Model chat chính:</span>
              <select id="model-select" class="modern-select" aria-label="Model chat chính">
                <!-- Options được render động bởi js/dynamic-providers.js từ model-registry.js -->
              </select>
            </div>

            <!-- ENGINE & THINKING -->
            <div style="margin-top: 6px">
              <span class="field-label">⚡ Động cơ AI (Engine):</span>
              <select id="engine-select" class="modern-select">
                <option value="stream" selected>🔄 Chuẩn — tự xoay key &amp; thử lại</option>
                <option value="interactions">🌐 Nâng cao — giữ phiên phía Google</option>
              </select>
            </div>

            <div style="margin-top: 6px">
              <span class="field-label">🧠 Mức suy luận:</span>
              <select id="thinking-level" class="modern-select">
                <option value="minimal" selected>Min (Tối thiểu)</option>
                <option value="low">Low (Thấp)</option>
                <option value="medium">Med (Chuẩn)</option>
                <option value="high">High (Sâu)</option>
              </select>
            </div>

            <!-- KEY POOL: 1 menu dùng chung, tự đổi danh sách key theo nền tảng của model đang chọn -->
            <div style="margin-top: 6px">
              <span class="field-label" id="key-pool-label">🔑 Google API Key:</span>
              <select id="key-pool-select" class="modern-select">
                <option value="auto">🔄 Tự động xoay tua</option>
              </select>
              <div id="key-pool-hint" style="font-size: 0.7rem; color: var(--text-muted); margin-top: 3px">
                Chưa có key
              </div>
            </div>

            <!-- SESSION ACTIONS (GRID & ROWS) -->
            <div class="side-btn-grid" style="margin-top: 10px">
              <button id="btn-new-session" class="btn primary" style="grid-column: span 2">➕ Thêm phiên mới</button>
              <button id="btn-rename-session" class="btn">✏️ Đổi tên</button>
              <button id="btn-delete-session" class="btn danger">🗑️ Xóa</button>
            </div>
            <div class="side-btn-row" style="margin-top: 6px">
              <button id="btn-move-up" class="btn" style="flex: 1">⬆️ Lên</button>
              <button id="btn-move-down" class="btn" style="flex: 1">⬇️ Xuống</button>
            </div>
            <button id="btn-bulk-edit" class="btn warning" style="margin-top: 6px; width: 100%">
              🛠️ Quản lý Lịch sử
            </button>
          </div>
        </div>

        <div class="sidebar-footer">
          <div id="session-msg-count" style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500">
            0 tin nhắn
          </div>
          <div class="sidebar-action-row">
            <button
              id="btn-open-cloud-sync"
              class="btn btn-circle-action"
              onclick={() => window.openCloudSyncModal?.()}
              style="
                background: linear-gradient(135deg, #0284c7, #2563eb);
                border: none;
                box-shadow: 0 2px 6px rgba(2, 132, 199, 0.35);
              "
              title="Đồng bộ Cloud (Gist)"
              aria-label="Đồng bộ Cloud (Gist)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
              </svg>
            </button>
            <!-- NÚT NHẮC THUỐC MAX (CHỈ HIỆN KHI CHẠY TRONG ANDROID APP) -->
            <button
              id="btn-sidebar-max-medication"
              class="btn btn-circle-action"
              onclick={() => { if (window.openMedicationTab) window.openMedicationTab(); }}
              style="
                display: none;
                background: linear-gradient(135deg, #ec4899, #f43f5e);
                border: none;
                box-shadow: 0 2px 6px rgba(244, 63, 94, 0.35);
              "
              title="Nhắc nhở uống thuốc Max Care"
              aria-label="Nhắc uống thuốc Max"
            >
              🐶 💊
            </button>
            <button
              id="btn-open-settings"
              class="btn btn-circle-action primary"
              title="Hệ thống & Cấu hình"
              aria-label="Hệ thống & Cấu hình"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" />
                <path
                  d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                />
              </svg>
            </button>
          </div>
        </div>
      </aside>

<style>
  /* Sidebar dùng global CSS (css/style.css); không thêm scoped style. */
</style>
