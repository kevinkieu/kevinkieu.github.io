import { test, expect } from '@playwright/test';

const MOBILE = { width: 390, height: 844 };

async function attachScreenshot(page, testInfo, name) {
  const path = testInfo.outputPath(`${name}.png`);
  await page.screenshot({ path, fullPage: false });
  await testInfo.attach(name, { path, contentType: 'image/png' });
}

test('persona avatar image renders small in chat at mobile width', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  await page.waitForFunction(
    () => window.__jarvisIslandReady && window.JarvisPersonaStore && window.switchSess
  );

  // Seed a persona with an image avatar (generated client-side, no network).
  await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', 32, 32);
    const dataUrl = canvas.toDataURL('image/png');
    const p = window.JarvisPersonaStore.createPersona({ name: 'Avatar Test' });
    window.JarvisPersonaStore.setPersonaAvatar(p.id, dataUrl);
    window.JarvisPersonaStore.setActiveId(p.id);
    window.JarvisPersonaStore.applyActivePersonaToUI();

    // Inject a model message into the active session and re-render.
    const s = (window.sessions || []).find(x => x.id === window.activeId);
    if (s) {
      s.his = [{ role: 'model', text: 'Xin chào, tôi là persona có avatar ảnh.', time: '12:00' }];
      if (typeof window.saveToDB === 'function') await window.saveToDB(s);
      await window.switchSess(s.id);
    }
  });

  await page.waitForTimeout(1000);

  const avatar = page.locator('.persona-chat-avatar-img').first();
  await expect(avatar).toBeVisible();
  const box = await avatar.boundingBox();
  expect(box).not.toBeNull();
  expect(box.width).toBeLessThanOrEqual(24);
  expect(box.height).toBeLessThanOrEqual(24);
  expect(box.width).toBeGreaterThan(0);

  await attachScreenshot(page, testInfo, 'persona-chat-avatar-small-mobile');
  expect(errors).toEqual([]);
});
