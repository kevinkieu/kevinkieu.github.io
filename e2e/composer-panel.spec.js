import { test, expect } from '@playwright/test';

// Phase 2: Composer island + Multi-pane panel (Svelte islands)
// KHÔNG bấm Gửi thật (tránh gọi mạng/key trong smoke test) — chỉ kiểm tra
// contract: element, draft persistence, autosize, toggle panel, persistence.

test('composer island renders textarea + send button and persists draft', async ({ page }) => {
  await page.goto('/');
  const input = page.locator('#user-input');
  await expect(input).toBeVisible();
  await expect(page.locator('#send-button')).toBeVisible();
  await expect(page.locator('#user-input')).toHaveAttribute(
    'placeholder',
    'Nhắn Jarvis… (Ctrl+Enter để gửi)'
  );

  await input.fill('Xin chào Jarvis\ndòng hai\ndòng ba');
  await input.dispatchEvent('input');
  // draft lưu vào localStorage
  const draft = await page.evaluate(() => localStorage.getItem('jarvis_draft'));
  expect(draft).toBe('Xin chào Jarvis\ndòng hai\ndòng ba');

  // autosize: textarea cao hơn min-height khi có nhiều dòng
  const h = await input.evaluate(el => parseFloat(el.style.height));
  expect(h).toBeGreaterThan(42);

  // text mới dán từ bridge quay lại draft mới
  await page.evaluate(() =>
    window.dispatchEvent(new CustomEvent('jarvis:composer-set-text', { detail: 'từ bridge' }))
  );
  await expect(input).toHaveValue('từ bridge');
});

// Từ v1.1.169 nút panel nằm trong menu "…" (#header-more-panel, mặc định ẩn).
// Mở menu trước rồi mới thao tác, đúng như người dùng thật.
async function openSidePanelFromHeader(page) {
  const toggle = page.locator('#btn-toggle-side-panel');
  if (!(await toggle.isVisible())) {
    await page.click('#btn-header-more');
    await expect(page.locator('#header-more-panel')).toBeVisible();
  }
  await toggle.click();
}

test('side panel toggles from header button and persists notes', async ({ page }) => {
  await page.goto('/');
  const toggle = page.locator('#btn-toggle-side-panel');
  await expect(page.locator('#side-panel-root')).not.toHaveClass(/panel-open/);

  await openSidePanelFromHeader(page);
  await expect(page.locator('#side-panel-root')).toHaveClass(/panel-open/);
  await expect(page.locator('.side-panel')).toBeVisible();

  const notes = page.locator('.panel-notes');
  await notes.fill('ghi chú playwright');
  await expect(page.locator('.panel-count')).toHaveText('3 từ');
  expect(await page.evaluate(() => localStorage.getItem('jarvis_side_notes'))).toBe(
    'ghi chú playwright'
  );

  // reload vẫn mở (state persist qua OPEN_KEY)
  await page.reload();
  await expect(page.locator('#side-panel-root')).toHaveClass(/panel-open/);
  await expect(page.locator('.panel-notes')).toHaveValue('ghi chú playwright');

  // resize handle tồn tại (đổi cỡ qua pointer)
  await expect(page.locator('.panel-resize-handle')).toBeVisible();

  // đóng lại
  await page.locator('.panel-close').click();
  await expect(page.locator('#side-panel-root')).not.toHaveClass(/panel-open/);
});

test('agent tab lists tools and runs calculate tool', async ({ page }) => {
  await page.goto('/');
  await openSidePanelFromHeader(page);
  await page.click('.panel-tab:has-text("Agent")');
  await expect(page.locator('.agent-tools')).toContainText('calculate');
  await expect(page.locator('.agent-tools')).toContainText('get_current_time');

  const input = page.locator('.panel-input');
  await input.fill('(12*8+5)/2');
  await page.click('.agent-calc .btn.primary');
  await expect(page.locator('.agent-result')).toHaveText('= 50.5');
  await expect(page.locator('.agent-trace')).toContainText('calculate');
});

test('command palette has side panel command', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.locator('.cp-input');
  await expect(input).toBeVisible({ timeout: 5000 });
  await input.fill('panel');
  await expect(page.locator('.cp-item', { hasText: 'Panel Ghi chú' })).toBeVisible();
  await page.keyboard.press('Escape');
});
