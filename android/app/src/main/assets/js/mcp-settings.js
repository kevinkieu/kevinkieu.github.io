/* ==========================================================================
   Jarvis AI - MCP Servers Settings UI
   Quản lý dialog thêm/sửa/xoá/kiểm tra kết nối MCP servers.
   ========================================================================== */

const MCP_STORAGE_KEY = 'jarvis_mcp_servers';

/** Đọc danh sách server từ localStorage */
function loadMcpServers() {
  try {
    const raw = localStorage.getItem(MCP_STORAGE_KEY);
    const list = JSON.parse(raw || '[]');
    return Array.isArray(list) ? list.filter(s => s && s.url) : [];
  } catch {
    return [];
  }
}

/** Lưu danh sách server vào localStorage */
function saveMcpServers(list) {
  try {
    localStorage.setItem(MCP_STORAGE_KEY, JSON.stringify(Array.isArray(list) ? list : []));
    return true;
  } catch {
    return false;
  }
}

/** Mở dialog MCP servers */
export function openMcpServersModal() {
  const modal = document.getElementById('mcp-servers-modal');
  if (!modal) return;

  // Bind events once
  if (!modal.__mcpEventsBound) {
    modal.__mcpEventsBound = true;

    // Close button
    const closeBtn = modal.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeMcpServersModal());
    }

    // Backdrop click
    modal.addEventListener('click', e => {
      if (e.target === modal) closeMcpServersModal();
    });

    // Cancel event (ESC)
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      closeMcpServersModal();
    });

    // Add server button
    const addBtn = document.getElementById('mcp-add-server-btn');
    if (addBtn) {
      addBtn.addEventListener('click', handleAddServer);
    }

    // Clear form button
    const clearBtn = document.getElementById('mcp-clear-form-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', clearForm);
    }
  }

  // Render list
  renderServerList();
  updateServerCount();

  // Show modal
  if (typeof window.__jarvisOpenModalDialog === 'function') {
    window.__jarvisOpenModalDialog(modal);
  } else if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
    modal.style.display = 'flex';
  }
}

/** Đóng dialog */
export function closeMcpServersModal() {
  const modal = document.getElementById('mcp-servers-modal');
  if (!modal) return false;

  if (typeof window.__jarvisCloseModalDialog === 'function') {
    return window.__jarvisCloseModalDialog(modal);
  }

  if (typeof modal.close === 'function' && modal.open) {
    modal.close();
  }
  modal.removeAttribute('open');
  modal.style.display = 'none';
  return true;
}

/** Xử lý thêm server */
function handleAddServer() {
  const nameInput = document.getElementById('mcp-server-name');
  const urlInput = document.getElementById('mcp-server-url');
  const headersInput = document.getElementById('mcp-server-headers');
  const statusEl = document.getElementById('mcp-status-msg');

  const name = nameInput?.value?.trim() || '';
  const url = urlInput?.value?.trim() || '';
  const headersText = headersInput?.value?.trim() || '';

  // Validate
  if (!url) {
    showStatus('❌ URL không được để trống.', 'error');
    return;
  }

  // Parse headers
  let headers = {};
  if (headersText) {
    try {
      headers = JSON.parse(headersText);
      if (typeof headers !== 'object' || headers === null) {
        showStatus('❌ Headers phải là JSON object hợp lệ.', 'error');
        return;
      }
    } catch {
      showStatus('❌ Headers JSON không hợp lệ.', 'error');
      return;
    }
  }

  // Add server
  const servers = loadMcpServers();
  const newServer = {
    name: name || url,
    url,
    headers,
    enabled: true,
    addedAt: Date.now(),
  };

  servers.push(newServer);
  if (!saveMcpServers(servers)) {
    showStatus('❌ Không lưu được cấu hình.', 'error');
    return;
  }

  // Success
  showStatus('✅ Đã thêm server: ' + (name || url), 'success');
  clearForm();
  renderServerList();
  updateServerCount();
}

/** Xoá form */
function clearForm() {
  const nameInput = document.getElementById('mcp-server-name');
  const urlInput = document.getElementById('mcp-server-url');
  const headersInput = document.getElementById('mcp-server-headers');

  if (nameInput) nameInput.value = '';
  if (urlInput) urlInput.value = '';
  if (headersInput) headersInput.value = '';

  hideStatus();
}

/** Hiển thị danh sách server */
function renderServerList() {
  const listEl = document.getElementById('mcp-server-list');
  if (!listEl) return;

  const servers = loadMcpServers();

  if (!servers.length) {
    listEl.innerHTML = '<p class="settings-hint">Chưa có server nào. Thêm server ở form trên.</p>';
    return;
  }

  listEl.innerHTML = servers
    .map((server, idx) => {
      const isDisabled = server.enabled === false;
      const displayName = server.name || server.url;
      return `
        <div class="mcp-server-item ${isDisabled ? 'mcp-disabled' : ''}" data-mcp-idx="${idx}">
          <div class="mcp-server-info">
            <div class="mcp-server-name">${window.escapeHtml(displayName)}</div>
            <div class="mcp-server-url">${window.escapeHtml(server.url)}</div>
          </div>
          <div class="mcp-server-actions">
            <button class="btn ${isDisabled ? 'primary' : ''}" data-mcp-action="toggle" title="${isDisabled ? 'Bật' : 'Tắt'}">
              ${isDisabled ? '🔌 Bật' : '⏸ Tắt'}
            </button>
            <button class="btn" data-mcp-action="test" title="Kiểm tra kết nối">🔌 Test</button>
            <button class="btn danger" data-mcp-action="remove" title="Xoá">🗑 Xoá</button>
          </div>
        </div>
      `;
    })
    .join('');

  // Bind action buttons
  listEl.querySelectorAll('[data-mcp-action]').forEach(btn => {
    btn.addEventListener('click', handleServerAction);
  });
}

/** Xử lý action trên server item */
function handleServerAction(e) {
  const btn = e.currentTarget;
  const item = btn.closest('.mcp-server-item');
  const idx = Number(item?.dataset?.mcpIdx ?? -1);
  const action = btn.dataset.mcpAction;

  if (idx < 0) return;

  const servers = loadMcpServers();
  const server = servers[idx];
  if (!server) return;

  switch (action) {
    case 'toggle':
      server.enabled = server.enabled === false;
      if (saveMcpServers(servers)) {
        renderServerList();
        updateServerCount();
      }
      break;

    case 'remove':
      if (confirm(`Xoá server "${server.name || server.url}"?`)) {
        servers.splice(idx, 1);
        if (saveMcpServers(servers)) {
          showStatus('✅ Đã xoá server.', 'success');
          renderServerList();
          updateServerCount();
        }
      }
      break;

    case 'test':
      testServerConnection(server, idx);
      break;
  }
}

/** Kiểm tra kết nối server */
async function testServerConnection(server, idx) {
  const statusEl = document.getElementById('mcp-status-msg');
  const displayName = server.name || server.url;

  showStatus('🔌 Đang kết nối tới ' + displayName + '...', 'success');

  try {
    const { McpClient } = await import('./mcp-client.js');
    const client = new McpClient({ url: server.url, headers: server.headers || {} });
    const tools = await client.listTools();
    const count = tools?.length ?? 0;
    showStatus(`✅ ${displayName}: kết nối thành công, tìm thấy ${count} tool.`, 'success');
  } catch (err) {
    const msg = err?.message || String(err);
    showStatus(`❌ ${displayName}: ${msg}`, 'error');
  }
}

/** Cập nhật số server hiển thị trong settings */
function updateServerCount() {
  const servers = loadMcpServers();
  const countEl = document.getElementById('mcp-server-count');
  const displayEl = document.getElementById('mcp-server-count-display');

  if (countEl) countEl.textContent = String(servers.length);
  if (displayEl) {
    displayEl.style.display = servers.length ? 'block' : 'none';
  }
}

/** Hiển thị status message */
function showStatus(message, type) {
  const statusEl = document.getElementById('mcp-status-msg');
  if (!statusEl) return;

  statusEl.textContent = message;
  statusEl.style.display = 'block';
  statusEl.className =
    'mcp-status ' + (type === 'success' ? 'mcp-success' : type === 'error' ? 'mcp-error' : '');

  // Auto-hide after 5s
  clearTimeout(window._mcpStatusTO);
  window._mcpStatusTO = setTimeout(hideStatus, 5000);
}

/** Ẩn status message */
function hideStatus() {
  const statusEl = document.getElementById('mcp-status-msg');
  if (statusEl) {
    statusEl.style.display = 'none';
    statusEl.className = 'mcp-status';
  }
}

// Expose globals
if (typeof window !== 'undefined') {
  window.openMcpServersModal = openMcpServersModal;
  window.closeMcpServersModal = closeMcpServersModal;
}

export default { openMcpServersModal, closeMcpServersModal, loadMcpServers, saveMcpServers };
