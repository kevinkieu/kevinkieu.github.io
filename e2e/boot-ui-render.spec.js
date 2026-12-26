import { test, expect } from '@playwright/test';

test('boot: UI renders on normal load', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(5000);
  await expect(page.locator('#session-select')).toBeVisible();
  await expect(page.locator('#chat-container')).toBeVisible();
  const hasError = await page.evaluate(() => !!document.getElementById('jarvis-boot-error'));
  expect(hasError).toBe(false);
});

test('boot: UI renders even if IndexedDB hangs', async ({ page }) => {
  await page.addInitScript(() => {
    const orig = window.indexedDB;
    window.indexedDB = {
      open: function () {
        return { onsuccess: null, onerror: null, onupgradeneeded: null, onblocked: null };
      },
      deleteDatabase: orig && orig.deleteDatabase ? orig.deleteDatabase.bind(orig) : function () {},
      cmp:
        orig && orig.cmp
          ? orig.cmp.bind(orig)
          : function () {
              return 0;
            },
    };
  });
  await page.goto('/');
  await page.waitForTimeout(5500);
  await expect(page.locator('#session-select')).toBeVisible();
  await expect(page.locator('#chat-container')).toBeVisible();
});

test('boot: shows error + retry UI if main UI fails to render >5s', async ({ page }) => {
  await page.addInitScript(() => {
    const orig = document.getElementById.bind(document);
    document.getElementById = function (id) {
      if (id === 'session-select' || id === 'chat-container') return null;
      return orig(id);
    };
  });
  await page.goto('/');
  await page.waitForTimeout(5500);
  const hasError = await page.evaluate(() => !!document.getElementById('jarvis-boot-error'));
  expect(hasError).toBe(true);
  await expect(page.locator('#jarvis-boot-error button')).toContainText('Tải lại');
});
