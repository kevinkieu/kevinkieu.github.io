/* ==========================================================================
   Jarvis AI - LLM Offline (WebLLM / WebGPU) (js/local-llm.js)
   Chạy LLM ngay trong trình duyệt bằng WebGPU. Chỉ nạp khi người dùng bật/
   tải model. Nguồn model: MLC (mlc-ai). Cache tự quản lý bởi web-llm.
   ========================================================================== */
(function () {
  'use strict';

  const ls = window.ls || localStorage;

  const MODEL_LABELS = {
    'Qwen2.5-0.5B-Instruct-q4f16_1-MLC': 'Qwen 2.5 0.5B (siêu nhẹ, ~0.5GB)',
    'Qwen2.5-1.5B-Instruct-q4f16_1-MLC': 'Qwen 2.5 1.5B',
    'Qwen2.5-3B-Instruct-q4f16_1-MLC': 'Qwen 2.5 3B',
    'Qwen2.5-7B-Instruct-q4f16_1-MLC': 'Qwen 2.5 7B',
  };

  let engine = null;
  let currentModel = null;
  let loading = false;
  let webllmModule = null;

  function isEnabled() {
    return ls.getItem('jarvis_local_llm_enabled') === 'true';
  }
  function setEnabled(v) {
    ls.setItem('jarvis_local_llm_enabled', v ? 'true' : 'false');
  }
  function getSelectedModel() {
    return ls.getItem('jarvis_local_llm_model') || 'Qwen2.5-3B-Instruct-q4f16_1-MLC';
  }
  function setSelectedModel(m) {
    ls.setItem('jarvis_local_llm_model', m);
  }

  async function isWebGPUSupported() {
    try {
      const nav = /** @type {any} */ (navigator);
      if (typeof navigator === 'undefined' || !nav.gpu) return false;
      const adapter = await nav.gpu.requestAdapter();
      return !!adapter;
    } catch (_) {
      return false;
    }
  }

  async function loadWebLLM() {
    if (webllmModule) return webllmModule;
    // Lazy load from CDN (ES module)
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore - dynamic import from CDN, no type declarations
    webllmModule = await import('https://esm.run/@mlc-ai/web-llm');
    return webllmModule;
  }

  async function downloadModel(modelId, onProgress) {
    if (loading) throw new Error('Đang tải model, vui lòng chờ.');
    // isWebGPUSupported() là async: thiếu await thì điều kiện luôn sai (Promise luôn truthy)
    // và model sẽ được "tải" dù máy không có WebGPU.
    if (!(await isWebGPUSupported())) throw new Error('Thiết bị/trình duyệt không hỗ trợ WebGPU.');
    loading = true;
    try {
      const mod = await loadWebLLM();
      const createMLCEngine =
        mod.CreateMLCEngine ||
        mod.createMLCEngine ||
        mod.default?.CreateMLCEngine ||
        mod.default?.createMLCEngine;
      if (!createMLCEngine) throw new Error('Không tải được web-llm module.');
      engine = await createMLCEngine(modelId, {}, report => {
        if (onProgress) {
          const pct = Math.round((report.progress || 0) * 100);
          onProgress(pct, report.text || '');
        }
      });
      currentModel = modelId;
      setSelectedModel(modelId);
      return true;
    } finally {
      loading = false;
    }
  }

  function isReady() {
    return !!engine && !!currentModel;
  }

  function getCurrentModel() {
    return currentModel;
  }

  async function chat(messages, onChunk, signal) {
    if (!engine) throw new Error('Model chưa được tải. Vào Cài đặt → LLM Offline để tải.');
    const stream = await engine.chat.completions.create({
      messages: messages,
      temperature: 0.7,
      max_tokens: 256,
      stream: true,
    });
    let full = '';
    for await (const chunk of stream) {
      if (signal && signal.aborted) break;
      const delta = chunk?.choices?.[0]?.delta?.content || '';
      if (delta) {
        full += delta;
        if (onChunk) onChunk(delta, full);
      }
    }
    return full;
  }

  async function deleteCache() {
    // Best-effort: xoá cache web-llm (Cache API) và IndexedDB liên quan.
    try {
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        for (const k of keys) {
          if (/webllm|mlc|web-llm/i.test(k)) await caches.delete(k);
        }
      }
    } catch (_) {}
    try {
      if (typeof indexedDB !== 'undefined' && indexedDB.databases) {
        const dbs = await indexedDB.databases();
        for (const d of dbs) {
          if (d.name && /webllm|mlc|web-llm/i.test(d.name)) {
            indexedDB.deleteDatabase(d.name);
          }
        }
      }
    } catch (_) {}
    engine = null;
    currentModel = null;
  }

  function dispose() {
    try {
      if (engine && typeof engine.unload === 'function') engine.unload();
    } catch (_) {}
    engine = null;
    currentModel = null;
  }

  window.LocalLLM = {
    isEnabled,
    setEnabled,
    getSelectedModel,
    setSelectedModel,
    isWebGPUSupported,
    downloadModel,
    isReady,
    getCurrentModel,
    chat,
    deleteCache,
    dispose,
    MODEL_LABELS,
  };

  // --- UI WIRING (settings panel) ---
  function wireUI() {
    const enabledEl = document.getElementById('local-llm-enabled');
    const modelEl = document.getElementById('local-llm-model');
    const downloadBtn = document.getElementById('btn-local-llm-download');
    const deleteBtn = document.getElementById('btn-local-llm-delete');
    const statusEl = document.getElementById('local-llm-status');
    const progressEl = document.getElementById('local-llm-progress');
    const progressText = document.getElementById('local-llm-progress-text');
    const webgpuEl = document.getElementById('local-llm-webgpu-status');

    if (webgpuEl) {
      isWebGPUSupported().then(ok => {
        webgpuEl.textContent = ok ? '✅ Có hỗ trợ' : '❌ Không hỗ trợ (cần GPU hiện đại)';
        webgpuEl.style.color = ok ? 'var(--success)' : 'var(--danger)';
      });
    }
    if (enabledEl) {
      enabledEl.checked = isEnabled();
      enabledEl.addEventListener('change', () => {
        setEnabled(enabledEl.checked);
        if (statusEl) statusEl.textContent = enabledEl.checked ? '✅ Đã bật' : '⚪ Đã tắt';
      });
    }
    if (modelEl) {
      modelEl.value = getSelectedModel();
      modelEl.addEventListener('change', () => setSelectedModel(modelEl.value));
    }
    function setStatus(msg, color) {
      if (statusEl) {
        statusEl.textContent = msg;
        if (color) statusEl.style.color = color;
      }
    }
    if (downloadBtn) {
      downloadBtn.addEventListener('click', async () => {
        const m = modelEl ? modelEl.value : getSelectedModel();
        if (!(await isWebGPUSupported())) {
          setStatus(
            '❌ Thiết bị/trình duyệt không hỗ trợ WebGPU (cần GPU hiện đại)',
            'var(--danger)'
          );
          return;
        }
        downloadBtn.disabled = true;
        if (progressEl) {
          progressEl.style.display = 'block';
          progressEl.value = 0;
        }
        setStatus('⏳ Đang tải model...', 'var(--text-muted)');
        try {
          await downloadModel(m, (pct, text) => {
            if (progressEl) progressEl.value = pct;
            if (progressText) progressText.textContent = pct + '% ' + (text || '');
          });
          setStatus('✅ Model đã sẵn sàng', 'var(--success)');
          if (progressText) progressText.textContent = 'Hoàn tất';
        } catch (e) {
          setStatus('❌ ' + (e?.message || e), 'var(--danger)');
          if (progressText) progressText.textContent = '';
        } finally {
          downloadBtn.disabled = false;
        }
      });
    }
    if (deleteBtn) {
      deleteBtn.addEventListener('click', async () => {
        if (!confirm('Xóa cache model offline?')) return;
        await deleteCache();
        setStatus('🗑️ Đã xóa cache', 'var(--text-muted)');
        if (progressEl) {
          progressEl.style.display = 'none';
          progressEl.value = 0;
        }
        if (progressText) progressText.textContent = '';
      });
    }
    // Initial status
    if (statusEl) {
      setStatus(
        isReady() ? '✅ Model đã sẵn sàng' : '⚪ Chưa tải model',
        isReady() ? 'var(--success)' : 'var(--text-muted)'
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireUI);
  } else {
    wireUI();
  }
  document.addEventListener('jarvis:partial-injected', e => {
    if (e.detail?.name === 'settings') wireUI();
  });
})();
