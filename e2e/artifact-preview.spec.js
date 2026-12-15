import { test, expect } from '@playwright/test';

// Wave 2A: Live Artifacts preview tab trong SidePanel (iframe sandbox)
// + nút "Xem trước" trên tin nhắn có khối code HTML/SVG.

async function openSidePanelFromHeader(page) {
  const toggle = page.locator('#btn-toggle-side-panel');
  if (!(await toggle.isVisible())) {
    await page.click('#btn-header-more');
    await expect(page.locator('#header-more-panel')).toBeVisible();
  }
  await toggle.click();
}

test('preview tab dán HTML/CSS/JS chạy trong iframe sandbox allow-scripts', async ({ page }) => {
  await page.goto('/');
  await openSidePanelFromHeader(page);
  await page.click('.panel-tab:has-text("Xem trước")');

  const code = `<!doctype html>
<html><body>
<div id="demo">ban đầu</div>
<script>
  document.getElementById('demo').textContent = 'đã chạy';
  try { parent.document.body; document.body.dataset.dom = 'leak'; }
  catch (e) { document.body.dataset.dom = 'blocked'; }
  try { localStorage.setItem('leak', '1'); document.body.dataset.storage = 'leak'; }
  catch (e) { document.body.dataset.storage = 'blocked'; }
</script>
</body></html>`;

  await page.locator('.artifact-editor').fill(code);
  await page.locator('.artifact-apply').click();

  const frameEl = page.locator('iframe.artifact-frame');
  await expect(frameEl).toBeVisible();
  await expect(frameEl).toHaveAttribute('sandbox', 'allow-scripts');
  const sandbox = await frameEl.getAttribute('sandbox');
  expect(sandbox).not.toContain('allow-same-origin');
  expect(await frameEl.getAttribute('srcdoc')).toContain('đã chạy');

  const frame = page.frameLocator('iframe.artifact-frame');
  await expect(frame.locator('#demo')).toHaveText('đã chạy');
  await expect(frame.locator('body')).toHaveAttribute('data-dom', 'blocked');
  await expect(frame.locator('body')).toHaveAttribute('data-storage', 'blocked');

  // Notes tab vẫn hoạt động bình thường sau khi thêm tab mới
  await page.click('.panel-tab:has-text("Ghi chú")');
  await expect(page.locator('.panel-notes')).toBeVisible();
  await page.click('.panel-tab:has-text("Xem trước")');
  await expect(frameEl).toBeVisible();
});

test('tin nhắn có code block HTML có nút Xem trước mở artifact trong panel', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible();
  // Chờ boot xong (loadSess/newSess chạy idle) để không bị reset lịch sử khi appendMsg.
  await expect(page.locator('#chat-empty-state')).toBeVisible({ timeout: 5000 });

  const md =
    'Trang minh hoạ:\n```html\n<h1 id="artifact-title">Xin chào artifact</h1>\n<script>document.getElementById("artifact-title").dataset.ran = "1";</script>\n```';
  await page.evaluate(async text => {
    window.chatHistory = [{ role: 'model', text }];
    await window.appendMsg('model', text, 0, true);
  }, md);

  const msg = page.locator('.message-container').last();
  await expect(msg.locator('.code-preview-btn')).toBeVisible();
  await msg.hover();
  const btn = msg.locator('.artifact-btn');
  await expect(btn).toBeVisible();
  await btn.click();

  await expect(page.locator('#side-panel-root')).toHaveClass(/panel-open/);
  await expect(page.locator('.panel-tab:has-text("Xem trước")')).toHaveClass(/active/);
  const frameEl = page.locator('iframe.artifact-frame');
  await expect(frameEl).toBeVisible();
  await expect(frameEl).toHaveAttribute('sandbox', 'allow-scripts');
  const frame = page.frameLocator('iframe.artifact-frame');
  await expect(frame.locator('#artifact-title')).toHaveText('Xin chào artifact');
  await expect(frame.locator('#artifact-title')).toHaveAttribute('data-ran', '1');
});
