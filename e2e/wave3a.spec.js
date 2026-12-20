import { test, expect } from '@playwright/test';

// Wave 3A: Observability Dashboard, Accent Color Picker, Message Grouping, View Transitions fallback.

test('Wave 3A: accent picker lưu cục bộ + observability dashboard + message grouping', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.JarvisAccent &&
      window.JarvisObservability &&
      window.JarvisMessageGrouping
  );

  // Accent: preset + custom, lưu localStorage, áp qua design tokens
  await page.evaluate(() => window.JarvisAccent.setAccent('cyan'));
  expect(await page.evaluate(() => localStorage.getItem('jarvis_accent_color'))).toBe('cyan');
  expect(await page.evaluate(() => document.documentElement.getAttribute('data-accent'))).toBe(
    'cyan'
  );
  // Token phụ thuộc theme hiện tại (theme "auto" có thể ra light hoặc dark theo giờ máy).
  const primaryCheck = await page.evaluate(() => {
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    return {
      actual: document.documentElement.style.getPropertyValue('--primary'),
      expected: window.JarvisAccent.buildPalette('cyan', theme).vars['--primary'],
    };
  });
  expect(primaryCheck.actual).toBe(primaryCheck.expected);
  expect(primaryCheck.actual).toMatch(/^#[0-9a-f]{6}$/i);

  // Mở Settings → danh mục Giao diện → dashboard + swatch UI
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();
  await page.locator('#settings-category-list [data-category="giao-dien"]').click();
  await expect(page.locator('#settings-category-giao-dien')).toBeVisible();
  const accentLegend = page.locator('#accent-settings > legend');
  if ((await accentLegend.getAttribute('aria-expanded')) !== 'true') {
    await accentLegend.click();
    await expect(accentLegend).toHaveAttribute('aria-expanded', 'true');
  }
  await expect(page.locator('#accent-picker [data-accent-option="cyan"]')).toHaveClass(/active/);
  await page.locator('[data-accent-option="violet"]').click();
  expect(await page.evaluate(() => localStorage.getItem('jarvis_accent_color'))).toBe('violet');

  // Dashboard hiện khung chính và nhận metric local (không cần gửi mạng)
  await page.locator('#settings-modal .settings-back-btn:visible').click();
  await page.locator('#settings-category-list [data-category="he-thong"]').click();
  await expect(page.locator('#settings-category-he-thong')).toBeVisible();
  const obsLegend = page.locator('#observability-settings > legend');
  if ((await obsLegend.getAttribute('aria-expanded')) !== 'true') {
    await obsLegend.click();
    await expect(obsLegend).toHaveAttribute('aria-expanded', 'true');
  }
  await expect(page.locator('#observability-dashboard')).toContainText('Khởi động lạnh gần nhất');
  await page.evaluate(() => {
    window.JarvisObservability.recordTtft('google', 'gemini-4-flash', 850);
    window.JarvisObservability.recordError(429, 'google', 'gemini-4-flash');
    window.JarvisObservability.recordError(503, 'nvidia', 'nvidia/nemotron');
    window.JarvisObservability.recordFailover(
      'nvidia',
      'nvidia/nemotron',
      'google',
      'gemini-3.5-flash-lite',
      503
    );
    window.JarvisObservability.refreshDashboard();
  });
  await expect(page.locator('#observability-dashboard')).toContainText('gemini-4-flash');
  await expect(page.locator('.obs-pill-429')).toContainText('429 · 1');
  await expect(page.locator('.obs-pill-503')).toContainText('503 · 1');
  await expect(page.locator('.obs-pill-failover')).toContainText('Failover · 1');
  await page.locator('#obs-clear').click();
  await expect(page.locator('.obs-pill-429')).toContainText('429 · 0');
  expect(await page.evaluate(() => localStorage.getItem('jarvis_observability_v1'))).toBeNull();

  // Reload giữ accent đã chọn
  await page.reload();
  await page.waitForFunction(() => window.JarvisAccent);
  expect(await page.evaluate(() => document.documentElement.getAttribute('data-accent'))).toBe(
    'violet'
  );
  expect(await page.evaluate(() => localStorage.getItem('jarvis_accent_color'))).toBe('violet');
  await page.evaluate(() => window.JarvisAccent.setAccent('default'));

  // Message grouping: hai user liên tiếp + hai model liên tiếp, vẫn giữ action row/fact-check/chip
  await page.waitForFunction(() => window.__jarvisIslandReady && window.appendMsg);
  await page.evaluate(async () => {
    window.chatHistory = [
      { role: 'user', text: 'Câu một' },
      { role: 'user', text: 'Câu hai' },
      {
        role: 'model',
        text: 'Đáp một [1]',
        citations: [{ kind: 'rag', title: 'Tài liệu', passage: 'đoạn' }],
      },
      { role: 'model', text: 'Đáp hai' },
    ];
    await window.appendMsg('user', 'Câu một', 0, true);
    await window.appendMsg('user', 'Câu hai', 1, true);
    await window.appendMsg('model', 'Đáp một [1]', 2, true);
    await window.appendMsg('model', 'Đáp hai', 3, true);
  });
  const groups = page.locator('#chat-container .message-container');
  await expect(groups).toHaveCount(4);
  await expect(groups.nth(0)).toHaveClass(/msg-group-first/);
  await expect(groups.nth(1)).toHaveClass(/msg-group-last/);
  await expect(groups.nth(2)).toHaveClass(/msg-group-first/);
  await expect(groups.nth(3)).toHaveClass(/msg-group-last/);
  await expect(groups.nth(2).locator('.citation-chip')).toHaveCount(1);
  await expect(groups.nth(2).locator('.msg-actions')).toBeAttached();
  await expect(groups.nth(3).locator('.msg-actions')).toBeAttached();

  expect(pageErrors).toEqual([]);
});

test('Wave 3A: WebView cũ không có View Transitions vẫn đổi theme/mở panel bình thường', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  await page.addInitScript(() => {
    try {
      Object.defineProperty(Document.prototype, 'startViewTransition', {
        value: undefined,
        configurable: true,
        writable: true,
      });
    } catch (_) {}
  });
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.ThemeScheduler);
  const supported = await page.evaluate(() => typeof document.startViewTransition === 'function');
  expect(supported).toBe(false);

  await page.evaluate(() => window.ThemeScheduler.setMode('dark'));
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.evaluate(() => window.JarvisUI.setRightPanelOpen(true));
  await expect(page.locator('#side-panel-root')).toHaveClass(/panel-open/);
  await page.evaluate(() => window.JarvisUI.setRightPanelOpen(false));
  await expect(page.locator('#side-panel-root')).not.toHaveClass(/panel-open/);
  expect(pageErrors).toEqual([]);
});
