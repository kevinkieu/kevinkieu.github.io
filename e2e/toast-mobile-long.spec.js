import { test, expect } from '@playwright/test';

// Regression: toast lỗi dài không được tràn viewport trên mobile và phải vẽ
// LÊN TRÊN native <dialog> (Popover API top layer). Văn bản đầy đủ còn lại trong
// `title` attribute; raw error được giữ trong console (không hiển thị lên UI).

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2.75,
  isMobile: true,
  hasTouch: true,
  colorScheme: 'light',
});

test('toast lỗi dài mobile: trong viewport, trên dialog, title chứa toàn bộ văn bản', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'light');
    } catch {
      /* storage disabled */
    }
  });

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      window.__jarvisBootRender === false &&
      !!document.getElementById('sidebar'),
    null,
    { timeout: 15000 }
  );
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.waitForFunction(() => !document.getElementById('jarvis-chat-skeleton'), null, {
    timeout: 10000,
  });
  await page.waitForTimeout(300);

  // Mở native <dialog> Settings để kiểm tra toast vẽ LÊN TRÊN dialog.
  await page.evaluate(() => {
    if (typeof window.openSettingsModal === 'function') window.openSettingsModal();
  });
  await page.waitForFunction(
    () => {
      const d = document.getElementById('settings-modal');
      return d && d.hasAttribute && d.hasAttribute('open');
    },
    { timeout: 10000 }
  );

  // Lỗi Gemini 403 "free tier" kèm thêm nội dung dài để ép toast tràn nếu CSS sai.
  const raw =
    `Lỗi Google GenAI: free tier is not available for this project. ` +
    `Chi tiết kỹ thuật rất dài: enable billing on the project or switch to a paid plan. ` +
    `Mã lỗi: 403, trạng thái: PERMISSION_DENIED, dự án: jarvis-demo-12345, vùng: asia-southeast1. ` +
    `Xem thêm tại https://cloud.google.com/generative-ai/pricing#free-tier chi tiết quota và hạn mức miễn phí. ` +
    `Thao tác khắc phục: tạo tài khoản thanh toán, gán project vào tài khoản đó, hoặc dùng API Key khác có gói trả phí. ` +
    `Lỗi gốc (raw) KHÔNG được hiển thị trên giao diện, chỉ giữ trong console.`;

  await page.evaluate(raw => {
    window.showToast(raw, 'danger');
  }, raw);

  // Đợi toast hiện ra (top layer / popover).
  await page.waitForFunction(
    () => {
      const t = document.getElementById('toast');
      return t && t.classList.contains('show') && t.matches(':popover-open');
    },
    { timeout: 10000 }
  );

  // Chụp ảnh toàn màn hình để minh họa.
  await page.screenshot({ fullPage: true });

  const toastCheck = await page.evaluate(() => {
    const t = document.getElementById('toast');
    const d = document.getElementById('settings-modal');
    const rect = t.getBoundingClientRect();
    const { innerWidth, innerHeight } = window;
    // Top layer (Popover API) xếp theo thứ tự tài liệu: toast được appendCuối body,
    // nên nếu toast nằm SAU dialog trong tài liệu => toast vẽ LÊN TRÊN dialog.
    const dialogAfterToast =
      d && t && !!(d.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING);
    return {
      id: t.id,
      visible: t.classList.contains('show') && t.matches(':popover-open'),
      rect: {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      },
      innerWidth,
      innerHeight,
      leftOk: rect.left >= 0,
      rightOk: rect.right <= innerWidth + 1,
      topOk: rect.top >= 0,
      bottomOk: rect.bottom <= innerHeight + 1,
      maxWidthOk: rect.width <= Math.min(0.92 * innerWidth, 560) + 1,
      dialogAfterToast,
      title: t.title,
      innerText: t.innerText,
    };
  });

  expect(toastCheck.visible).toBe(true);
  expect(toastCheck.leftOk).toBe(true);
  expect(toastCheck.rightOk).toBe(true);
  expect(toastCheck.topOk).toBe(true);
  expect(toastCheck.bottomOk).toBe(true);
  expect(toastCheck.maxWidthOk).toBe(true);
  // Toast ở trên top layer và nằm sau dialog trong tài liệu => vẽ LÊN TRÊN dialog.
  expect(toastCheck.dialogAfterToast).toBe(true);
  // Title giữ toàn bộ văn bản thô (dài); innerText là bản friendly ngắn gọn (mapped theo mã 403).
  expect(toastCheck.title).toContain('free tier is not available for this project');
  expect(toastCheck.title.length).toBeGreaterThan(200);
  expect(toastCheck.innerText).toContain('Lỗi 403, key không có quyền.');
  expect(toastCheck.innerText.length).toBeLessThan(120);

  // Đóng dialog sau khi verify.
  await page.evaluate(() => {
    if (typeof window.closeSettingsModal === 'function') window.closeSettingsModal();
  });

  expect(pageErrors).toEqual([]);
  // Không có console error do trang bị vỡ (lưu ý: raw error được log ý định trong [Gemini API], để trống).
});

test('toast lỗi mã 400/429/500: hiện mã lỗi + câu ngắn tiếng Việt, giữ raw trong title', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'light');
    } catch {
      /* storage disabled */
    }
  });

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      window.__jarvisBootRender === false &&
      !!document.getElementById('sidebar'),
    null,
    { timeout: 15000 }
  );
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.waitForFunction(() => !document.getElementById('jarvis-chat-skeleton'), null, {
    timeout: 10000,
  });
  await page.waitForTimeout(300);

  const cases = [
    { code: 400, text: 'yêu cầu không hợp lệ' },
    { code: 429, text: 'quá giới hạn, thử lại sau' },
    { code: 500, text: 'máy chủ lỗi' },
  ];

  for (const { code, text } of cases) {
    const raw =
      `Lỗi Giao dịch API: Mã lỗi: ${code}. ` +
      `Chi tiết kỹ thuật rất dài: `.repeat(6) +
      `Xem thêm tại https://example.com/docs#error-${code}.`;

    await page.evaluate(raw => {
      window.showToast(raw, 'danger');
    }, raw);

    await page.waitForFunction(
      () => {
        const t = document.getElementById('toast');
        return t && t.classList.contains('show') && t.matches(':popover-open');
      },
      { timeout: 10000 }
    );

    const check = await page.evaluate(
      ({ code, text }) => {
        const t = document.getElementById('toast');
        return {
          innerText: t.innerText,
          title: t.title,
        };
      },
      { code, text }
    );

    expect(check.innerText).toContain(`Lỗi ${code}, ${text}.`);
    expect(check.innerText.length).toBeLessThan(120);
    expect(check.title).toContain(`Mã lỗi: ${code}`);
    expect(check.title.length).toBeGreaterThan(80);
  }

  expect(pageErrors).toEqual([]);
});
