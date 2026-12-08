import { test, expect } from '@playwright/test';

// Phase 3: nối agent loop vào luồng chat thật.
// Không gọi mạng: tiêm LLM giả qua hook `window.__jarvisAgentLLM` (chỉ dùng cho test).
// Kịch bản: gọi tool `calculate` → kết luận; kiểm tra bong bóng chat + trace + history.

test('agent mode chạy tool thật rồi trả kết luận trong chat', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible();

  await page.evaluate(() => {
    const w = window;
    let n = 0;
    w.__jarvisAgentLLM = async () => {
      n += 1;
      if (n === 1)
        return '{"action":"tool","name":"calculate","arguments":{"expression":"(12*8+5)/2"}}';
      return '{"action":"final","answer":"Kết quả là **50.5**."}';
    };
    w.JarvisAgentChat.setEnabled(true);
  });

  const input = page.locator('#user-input');
  await input.fill('tính giúp (12*8+5)/2');
  await input.press('Control+Enter');

  const bubble = page.locator('.message-container').last();
  await expect(bubble.locator('.agent-trace-details')).toBeVisible({ timeout: 10000 });
  await expect(bubble.locator('.agent-trace-details')).toContainText('tool:calculate');
  await expect(bubble.locator('.agent-answer')).toContainText('50.5', { timeout: 10000 });

  // History đã lưu: user + model (2 tin), model có text kết luận
  const history = await page.evaluate(() => {
    const h = window.chatHistory || [];
    return h.slice(-2).map(m => ({ role: m.role, text: m.text }));
  });
  expect(history).toHaveLength(2);
  expect(history[0].role).toBe('user');
  expect(history[1].text).toContain('50.5');

  // Trace cũng được đẩy sang tab Agent của side panel
  await page.evaluate(() => window.JarvisAgentChat.setEnabled(false));
});

test('/agent không có mục tiêu chỉ hiện hướng dẫn, không gửi tin', async ({ page }) => {
  await page.goto('/');
  const input = page.locator('#user-input');
  const before = await page.locator('.message-container').count();
  await input.fill('/agent');
  await input.press('Control+Enter');
  await expect(page.locator('.toast')).toContainText('/agent <mục tiêu>');
  expect(await page.locator('.message-container').count()).toBe(before);
});
