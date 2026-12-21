/* ==========================================================================
   Jarvis AI - API Key Check/Diagnostics Handlers (js/api-key-checks.js)
   Tách khỏi js/api-keys.js (Wave C god-file split): các handler kiểm tra key
   (Google/OpenRouter/duplicates/trùng lặp/NVIDIA connection). Classic IIFE
   expose window.JarvisApiKeyChecks; nhận deps qua configure() từ
   js/api-keys.js để giữ nguyên hành vi cũ. Không đụng logic lưu key, JVENC_
   obfuscation, Gist/backup sync (vẫn ở js/api-keys.js).
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function getDeps() {
    if (!deps) throw new Error('[ApiKeyChecks] chưa được configure từ js/api-keys.js');
    return deps;
  }

  // --- CHECK KEYS BUTTON HANDLER ---
  async function handleCheckKeys() {
    const { $, showToast } = getDeps();
    const b = $('btn-check-keys');
    b.innerText = '⏳ Đang kiểm tra...';
    b.disabled = true;
    if (typeof window.ensureGoogleGenAI === 'function') {
      try {
        await window.ensureGoogleGenAI();
      } catch (_) {}
    }
    const GoogleGenAI = window.GoogleGenAI;
    if (!GoogleGenAI) {
      b.innerText = '❌ Chưa tải được thư viện GoogleGenAI';
      b.disabled = false;
      return;
    }
    let ok = 0,
      leaked = 0,
      quota = 0,
      invalid = 0,
      tot = 0;
    const FLASH_LITE_MODEL = 'gemini-3.5-flash-lite';

    for (let i = 1; i <= 10; i++) {
      const el = $(`api-key-${i}`),
        k = el?.value.trim();
      const nameEl = $(`api-key-name-${i}`);
      const kn = nameEl?.value.trim() || `Key ${i}`;
      if (!k) continue;
      tot++;
      try {
        await new GoogleGenAI({ apiKey: k }).models.generateContent({
          model: FLASH_LITE_MODEL,
          contents: 'hi',
          config: { maxOutputTokens: 1, thinkingConfig: { thinkingLevel: 'minimal' } },
        });
        el.style.border = '2px solid var(--success)';
        if (nameEl) nameEl.style.border = '2px solid var(--success)';
        el.title = `${kn}: ✅ Hoạt động tốt`;
        ok++;
      } catch (err) {
        const errStr = (err.message || String(err)).toLowerCase();
        if (
          errStr.includes('leak') ||
          errStr.includes('403') ||
          errStr.includes('permission_denied')
        ) {
          el.style.border = '2px solid #ef4444';
          if (nameEl) nameEl.style.border = '2px solid #ef4444';
          el.title = `${kn}: 🚫 BỊ GOOGLE KHÓA (Reported as leaked - 403). Cần xóa và tạo key mới!`;
          leaked++;
        } else if (
          errStr.includes('quota') ||
          errStr.includes('429') ||
          errStr.includes('rate') ||
          errStr.includes('resource_exhausted')
        ) {
          el.style.border = '2px solid #f59e0b';
          if (nameEl) nameEl.style.border = '2px solid #f59e0b';
          el.title = `${kn}: ⚠️ Hết Quota tạm thời (429). Key vẫn sống!`;
          quota++;
        } else {
          el.style.border = '2px solid var(--danger)';
          if (nameEl) nameEl.style.border = '2px solid var(--danger)';
          el.title = `${kn}: ❌ Lỗi (${err.message || 'Không hợp lệ'})`;
          invalid++;
        }
      }
    }
    b.innerText = '🔍 Kiểm tra Keys';
    b.disabled = false;

    let msg = `Hoạt động: ${ok}/${tot} Keys.`;
    if (leaked > 0) msg += ` 🚫 ${leaked} key bị Google khóa (Leaked 403).`;
    if (quota > 0) msg += ` ⚠️ ${quota} key hết quota tạm thời.`;
    showToast(msg, ok > 0 ? (leaked > 0 ? 'warning' : 'success') : 'danger');
  }

  async function handleCheckOpenRouterKeys() {
    const { $, OR_META, showToast } = getDeps();
    const b = $('btn-check-openrouter-keys');
    if (!b) return;
    b.innerText = '⏳ Đang kiểm tra...';
    b.disabled = true;
    let ok = 0,
      invalid = 0,
      tot = 0;
    for (let i = 1; i <= OR_META.keyCount; i++) {
      const el = $(`openrouter-key-${i}`),
        k = el?.value.trim();
      const nameEl = $(`openrouter-key-name-${i}`);
      const kn = nameEl?.value.trim() || `OR Key ${i}`;
      if (!k) continue;
      tot++;
      try {
        const res = await fetch('https://openrouter.ai/api/v1/auth/key', {
          headers: { Authorization: 'Bearer ' + k },
        });
        if (res.ok) {
          el.style.border = '2px solid var(--success)';
          if (nameEl) nameEl.style.border = '2px solid var(--success)';
          el.title = `${kn}: ✅ Hoạt động tốt`;
          ok++;
        } else {
          el.style.border = '2px solid var(--danger)';
          if (nameEl) nameEl.style.border = '2px solid var(--danger)';
          el.title = `${kn}: ❌ Lỗi (HTTP ${res.status})`;
          invalid++;
        }
      } catch (err) {
        el.style.border = '2px solid var(--danger)';
        if (nameEl) nameEl.style.border = '2px solid var(--danger)';
        el.title = `${kn}: ❌ Lỗi (${err.message || 'Không hợp lệ'})`;
        invalid++;
      }
    }
    b.innerText = '🔍 Kiểm tra OpenRouter';
    b.disabled = false;
    showToast(
      `OpenRouter: Hoạt động ${ok}/${tot} Keys.${invalid ? ' ❌ ' + invalid + ' lỗi' : ''}`,
      ok > 0 ? 'success' : 'danger'
    );
  }

  function handleCheckOpenRouterDuplicates() {
    const { $, OR_META, showToast } = getDeps();
    const m = {},
      dups = [];
    for (let i = 1; i <= OR_META.keyCount; i++) {
      const v = $(`openrouter-key-${i}`)?.value.trim();
      const kn = $(`openrouter-key-name-${i}`)?.value.trim() || `OR Key ${i}`;
      if (v) m[v] ? dups.push(`${kn} trùng với ${m[v]}`) : (m[v] = kn);
    }
    showToast(
      dups.length ? `⚠️ OpenRouter trùng: ${dups.join(', ')}!` : '✅ OpenRouter không có key trùng.'
    );
  }

  function handleCheckNvidiaDuplicates() {
    const { $, NV_META, showToast } = getDeps();
    const m = {},
      dups = [];
    for (let i = 1; i <= NV_META.keyCount; i++) {
      const v = $(`nvidia-key-${i}`)?.value.trim();
      const kn = $(`nvidia-key-name-${i}`)?.value.trim() || `NV Key ${i}`;
      if (v) m[v] ? dups.push(`${kn} trùng với ${m[v]}`) : (m[v] = kn);
    }
    showToast(
      dups.length ? `⚠️ NVIDIA trùng: ${dups.join(', ')}!` : '✅ NVIDIA không có key trùng.'
    );
  }

  function handleCheckExplabsDuplicates() {
    const { $, EL_META, showToast } = getDeps();
    const m = {},
      dups = [];
    for (let i = 1; i <= EL_META.keyCount; i++) {
      const v = $(`explabs-key-${i}`)?.value.trim();
      const kn = $(`explabs-key-name-${i}`)?.value.trim() || `EL Key ${i}`;
      if (v) m[v] ? dups.push(`${kn} trùng với ${m[v]}`) : (m[v] = kn);
    }
    showToast(
      dups.length
        ? `⚠️ Experiential Labs trùng: ${dups.join(', ')}!`
        : '✅ Experiential Labs không có key trùng.'
    );
  }

  function handleCheckCohereDuplicates() {
    const { $, CO_META, showToast } = getDeps();
    const m = {},
      dups = [];
    for (let i = 1; i <= CO_META.keyCount; i++) {
      const v = $(`cohere-key-${i}`)?.value.trim();
      const kn = $(`cohere-key-name-${i}`)?.value.trim() || `CO Key ${i}`;
      if (v) m[v] ? dups.push(`${kn} trùng với ${m[v]}`) : (m[v] = kn);
    }
    showToast(
      dups.length ? `⚠️ Cohere trùng: ${dups.join(', ')}!` : '✅ Cohere không có key trùng.'
    );
  }

  // --- CHECK DUPLICATES BUTTON HANDLER ---
  function handleCheckDuplicates() {
    const { $, showToast } = getDeps();
    const m = {},
      dups = [];
    for (let i = 1; i <= 10; i++) {
      const v = $(`api-key-${i}`)?.value.trim();
      const kn = $(`api-key-name-${i}`)?.value.trim() || `Key ${i}`;
      if (v) m[v] ? dups.push(`${kn} trùng với ${m[v]}`) : (m[v] = kn);
    }
    showToast(dups.length ? `⚠️ Phát hiện trùng: ${dups.join(', ')}!` : '✅ Không có key trùng.');
  }

  // --- TEST NVIDIA CONNECTION ---
  async function testNvidiaConnection() {
    const { $, ls, NV_META, deobfuscateKey } = getDeps();
    const s = $('nvidia-key-status-msg');
    const setMsg = (t, color) => {
      if (s) {
        s.innerText = t;
        s.style.color = color;
      }
    };
    const typedProxy = (($('nvidia-proxy-url') && $('nvidia-proxy-url').value) || '')
      .trim()
      .replace(/\/+$/, '');
    const base =
      typedProxy ||
      (window.COMPAT_PROVIDERS?.nvidia?.getBaseUrl
        ? window.COMPAT_PROVIDERS.nvidia.getBaseUrl()
        : '');
    let key = (ls.getItem(`${NV_META.keyPrefix}_1`) || '').trim();
    if (key.startsWith('JVENC_') || key.startsWith('ENC_')) key = deobfuscateKey(key);
    if (!key) return setMsg('❌ Chưa có NVIDIA Key ở ô #1', 'var(--danger)');
    setMsg('⏳ Đang kiểm tra proxy + key...', 'var(--text-muted)');
    const started = performance.now();
    try {
      const r = await fetch(base + '/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'nvidia/nemotron-3.5-bolt-e4b',
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 8,
          stream: false,
        }),
      });
      const ms = Math.round(performance.now() - started);
      if ([401, 403].includes(r.status)) {
        return setMsg(
          `❌ Proxy OK nhưng NVIDIA từ chối key (HTTP ${r.status}): key sai/hết hạn hoặc không có quyền. (${ms}ms)`,
          'var(--danger)'
        );
      }
      if (!r.ok)
        return setMsg(
          `❌ Kết nối được nhưng NVIDIA trả HTTP ${r.status} (${ms}ms)`,
          'var(--danger)'
        );
      return setMsg(`✅ Kết nối OK: proxy + key hợp lệ (${ms}ms)`, 'var(--success)');
    } catch (e) {
      return setMsg(
        `❌ Không kết nối được proxy: ${e.message}. Kiểm tra URL/mạng.`,
        'var(--danger)'
      );
    }
  }

  window.JarvisApiKeyChecks = {
    configure,
    handleCheckKeys,
    handleCheckOpenRouterKeys,
    handleCheckOpenRouterDuplicates,
    handleCheckNvidiaDuplicates,
    handleCheckExplabsDuplicates,
    handleCheckCohereDuplicates,
    handleCheckDuplicates,
    testNvidiaConnection,
  };
})();
