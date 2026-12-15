import { test, expect } from '@playwright/test';

test('boot: splash hidden and no boot error on load', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(3000);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(splashDisplay).toBe('none');
  const bootError = await page.evaluate(() => !!document.getElementById('jarvis-boot-error'));
  expect(bootError).toBe(false);
});

test('boot: polyfills for older WebView are present', async ({ page }) => {
  await page.goto('/');
  const ok = await page.evaluate(() => {
    return (
      typeof window.queueMicrotask === 'function' &&
      typeof String.prototype.replaceAll === 'function' &&
      typeof globalThis !== 'undefined'
    );
  });
  expect(ok).toBe(true);
});

test('boot: Svelte island mounts sidebar and chat view', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2000);
  await expect(page.locator('#session-select')).toBeVisible();
  await expect(page.locator('#chat-container')).toBeVisible();
  await expect(page.locator('#model-select')).toBeVisible();
});
