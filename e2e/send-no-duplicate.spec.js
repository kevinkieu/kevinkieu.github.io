import { test, expect } from '@playwright/test';

// Regression: after extracting js/send-turn-resilience.js, duplicate composer-send
// events / a double listener could run two turns and render each user+assistant
// pair twice. Mobile viewport, single turn must render exactly one pair.
async function setup(page) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    if (!localStorage.getItem('__seeded_no_dup')) {
      localStorage.setItem('jarvis_api_1', 'AIzaFAKEKEY1234567890');
      localStorage.setItem('jarvis_api_name_1', 'test');
      localStorage.setItem('__seeded_no_dup', '1');
    }
  });
  await page.route('**/generativelanguage.googleapis.com/**', async route => {
    const url = route.request().url();
    if (url.includes('streamGenerateContent')) {
      const body = 'data: {"candidates":[{"content":{"parts":[{"text":"Xin chào từ test"}]}}]}\n\n';
      await route.fulfill({ status: 200, headers: { 'content-type': 'text/event-stream' }, body });
    } else {
      await route.fulfill({
        status: 200,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }),
      });
    }
  });
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.appendMsg, null, {
    timeout: 20000,
  });
}

test('mobile: một lượt gửi chỉ render đúng 1 cặp user+assistant', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  await setup(page);
  await page.locator('#user-input').fill('hello test');
  await page.locator('#send-button').click();
  await page.waitForFunction(() => (window.chatHistory || []).length === 2, null, {
    timeout: 15000,
  });
  await page.waitForTimeout(500);
  await expect(page.locator('#chat-container .message-container')).toHaveCount(2);
  const state = await page.evaluate(() => ({
    containers: document.querySelectorAll('#chat-container .message-container').length,
    hist: (window.chatHistory || []).map(m => ({ role: m.role, text: m.text })),
  }));
  expect(state.containers).toBe(2);
  expect(state.hist).toEqual([
    { role: 'user', text: 'hello test' },
    { role: 'model', text: 'Xin chào từ test' },
  ]);
  expect(pageErrors).toEqual([]);
});

test('mobile: hai event jarvis:composer-send cùng task không nhân đôi tin nhắn', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  await setup(page);
  await page.locator('#user-input').fill('hello test');
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
    window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
  });
  await page.waitForFunction(() => (window.chatHistory || []).length === 2, null, {
    timeout: 15000,
  });
  await page.waitForTimeout(500);
  const state = await page.evaluate(() => ({
    containers: document.querySelectorAll('#chat-container .message-container').length,
    hist: (window.chatHistory || []).map(m => ({ role: m.role, text: m.text })),
  }));
  expect(state.containers).toBe(2);
  expect(state.hist).toEqual([
    { role: 'user', text: 'hello test' },
    { role: 'model', text: 'Xin chào từ test' },
  ]);
  expect(pageErrors).toEqual([]);
});
