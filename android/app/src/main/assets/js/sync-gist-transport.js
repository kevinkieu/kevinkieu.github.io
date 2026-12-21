/* ==========================================================================
   Jarvis AI - Gist Cloud Sync Transport Module
   Tách khỏi js/sync.js (Wave C god-file split): lớp vận chuyển HTTP Gist
   (fetch/push với backoff, nén/giải nén gzip+base64 payload, xử lý lỗi HTTP &
   rate-limit). Dùng dependency injection qua configure() để giữ nguyên hành vi:
   callback onRateLimit(resetTimestamp) báo về sync.js để cập nhật biến
   _gistRateLimitedUntil, không thay đổi luồng kiểm soát đồng bộ.
   ========================================================================== */

(function () {
  'use strict';

  let onRateLimit = null;

  function configure(opts) {
    onRateLimit = opts && typeof opts.onRateLimit === 'function' ? opts.onRateLimit : null;
  }

  // Helper xử lý lỗi HTTP của GitHub Gist (Đặc biệt phát hiện và cảnh báo Rate Limit thông minh)
  function handleGistHttpError(res, errData) {
    if (
      res.status === 403 ||
      res.status === 429 ||
      (errData && errData.message && /rate limit/i.test(errData.message))
    ) {
      const resetHeader = res.headers ? res.headers.get('x-ratelimit-reset') : null;
      let resetTimestamp;
      if (resetHeader && !isNaN(parseInt(resetHeader, 10))) {
        resetTimestamp = parseInt(resetHeader, 10) * 1000;
      } else {
        resetTimestamp = Date.now() + 30 * 60 * 1000;
      }
      if (onRateLimit) onRateLimit(resetTimestamp);

      const resetDate = new Date(resetTimestamp);
      const minsLeft = Math.max(1, Math.round((resetTimestamp - Date.now()) / 60000));
      const hh = String(resetDate.getHours()).padStart(2, '0');
      const mm = String(resetDate.getMinutes()).padStart(2, '0');
      const timeStr = hh + ':' + mm;
      return new Error(
        'GitHub tạm thời giới hạn tần suất gọi API (do đợt trước đồng bộ liên tục). Sẽ tự động mở lại vào lúc ' +
          timeStr +
          ' (khoảng ' +
          minsLeft +
          ' phút nữa).'
      );
    }
    return new Error((errData && errData.message) || 'Lỗi HTTP ' + res.status);
  }

  // Helper fetch có backoff (exponential + jitter) cho lỗi mạng/5xx/429
  async function fetchWithBackoff(url, options, retryOpts) {
    const doFetch = async () => {
      const res = await fetch(url, options);
      if (res.status === 429 || res.status >= 500) {
        throw new Error('HTTP ' + res.status);
      }
      return res;
    };
    const backoff = window.JarvisBackoff;
    if (backoff) {
      return backoff.retry(
        doFetch,
        Object.assign({ retries: 2, base: 800, max: 8000 }, retryOpts || {})
      );
    }
    return doFetch();
  }

  // --- NÉN PAYLOAD GIST (gzip + base64) để giảm băng thông/thời gian đồng bộ ---
  // Dữ liệu cũ (JSON thuần, không có __gz) vẫn đọc được bình thường (backward compat).
  async function __compressGistPayload(str) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
      const buf = await new Response(
        new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'))
      ).arrayBuffer();
      const bytes = new Uint8Array(buf);
      let binary = '';
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      return btoa(binary);
    } catch (e) {
      console.warn('[Gist] Nén thất bại, gửi dữ liệu thô:', e);
      return null;
    }
  }
  async function __decompressGistPayload(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return await new Response(stream).text();
  }
  async function __unpackGistContent(contentStr) {
    let parsed = JSON.parse(contentStr);
    if (parsed && typeof parsed.__gz === 'string') {
      try {
        const text = await __decompressGistPayload(parsed.__gz);
        parsed = JSON.parse(text);
      } catch (e) {
        console.warn('[Gist] Giải nén thất bại, dùng dữ liệu thô:', e);
      }
    }
    return parsed;
  }

  // Helper fetch file content from GitHub Gist (supporting large files with raw_url)
  async function fetchGistData(pat, gistId) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    const res = await fetchWithBackoff('https://api.github.com/gists/' + gistId, {
      headers: {
        Authorization: 'Bearer ' + pat,
        Accept: 'application/vnd.github.v3+json',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw handleGistHttpError(res, errData);
    }
    const data = await res.json();
    const fileObj =
      data.files && (data.files['jarvis_sync_data.json'] || Object.values(data.files)[0]);
    if (!fileObj) throw new Error('Không tìm thấy tệp dữ liệu sao lưu hợp lệ trong Gist này!');

    let contentStr = fileObj.content || '';
    // Chỉ fetch raw_url nếu GitHub báo file quá lớn bị cắt ngắn (truncated) hoặc contentStr bị rỗng
    if (fileObj.truncated || !contentStr) {
      if (fileObj.raw_url) {
        try {
          const rawUrlWithBuster =
            fileObj.raw_url + (fileObj.raw_url.includes('?') ? '&' : '?') + '_t=' + Date.now();
          const rawController = new AbortController();
          const rawTimeoutId = setTimeout(() => rawController.abort(), 15000);
          let rawRes = await fetch(rawUrlWithBuster, {
            cache: 'no-store',
            signal: rawController.signal,
          });
          clearTimeout(rawTimeoutId);
          if (rawRes.ok) contentStr = await rawRes.text();
        } catch (rawErr) {
          console.warn('[Gist] Lỗi fetch raw_url, dùng inline content:', rawErr);
        }
      }
    }
    if (!contentStr) throw new Error('Nội dung tệp sao lưu trên Gist bị trống!');
    return await __unpackGistContent(contentStr);
  }

  // Helper push backupData to GitHub Gist
  async function pushGistData(pat, gistId, backupData) {
    const jsonStr = JSON.stringify(backupData);
    const gz = await __compressGistPayload(jsonStr);
    const content = gz ? JSON.stringify({ __gz: gz, __v: 1 }) : jsonStr;
    const payload = {
      description: 'Jarvis AI - Cloud Sync Personal Backup',
      public: false,
      files: {
        'jarvis_sync_data.json': {
          content: content,
        },
      },
    };
    const url = gistId ? 'https://api.github.com/gists/' + gistId : 'https://api.github.com/gists';
    const method = gistId ? 'PATCH' : 'POST';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    const res = await fetchWithBackoff(
      url,
      {
        method,
        headers: {
          Authorization: 'Bearer ' + pat,
          Accept: 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      },
      { retries: 1 }
    );
    clearTimeout(timeoutId);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw handleGistHttpError(res, errData);
    }
    const data = await res.json();
    return data.id || gistId;
  }

  window.JarvisSyncGistTransport = {
    configure,
    handleGistHttpError,
    fetchWithBackoff,
    fetchGistData,
    pushGistData,
  };
})();
