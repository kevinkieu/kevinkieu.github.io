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
      typeof globalThis !== 'undefined' &&
      typeof window.ResizeObserver === 'function' &&
      typeof window.IntersectionObserver === 'function' &&
      typeof window.AbortController === 'function'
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

test('boot: old WebView (deleted APIs) still mounts, no pageerror', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  await page.addInitScript(() => {
    try {
      delete window.queueMicrotask;
    } catch (e) {
      window.queueMicrotask = undefined;
    }
    try {
      delete String.prototype.replaceAll;
    } catch (e) {
      String.prototype.replaceAll = undefined;
    }
    try {
      window.ResizeObserver = undefined;
    } catch (e) {}
    try {
      window.IntersectionObserver = undefined;
    } catch (e) {}
    try {
      window.AbortController = undefined;
    } catch (e) {}
  });
  await page.goto('/');
  await page.waitForTimeout(3000);
  expect(pageErrors).toEqual([]);
  const polyfilled = await page.evaluate(() => {
    return (
      typeof window.queueMicrotask === 'function' &&
      typeof String.prototype.replaceAll === 'function' &&
      typeof window.ResizeObserver === 'function' &&
      typeof window.IntersectionObserver === 'function' &&
      typeof window.AbortController === 'function'
    );
  });
  expect(polyfilled).toBe(true);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(splashDisplay).toBe('none');
  await expect(page.locator('#session-select')).toBeVisible();
  await expect(page.locator('#chat-container')).toBeVisible();
  await expect(page.locator('#model-select')).toBeVisible();
});

test('boot: splash hidden within 1s even if requestAnimationFrame never fires', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.requestAnimationFrame = function () {
      return 0; // never invoke callback
    };
  });
  await page.goto('/');
  await page.waitForTimeout(300);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(splashDisplay).toBe('none');
});

test('boot: splash hidden on resume (visibilitychange visible)', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(300);
  // Giả lập splash bị kẹt hiển thị sau resume
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'flex';
  });
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => 'visible',
    });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(100);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(splashDisplay).toBe('none');
});

test('boot: splash hidden within 3s even if requestIdleCallback never fires', async ({ page }) => {
  await page.addInitScript(() => {
    window.requestIdleCallback = function () {
      return 0; // never invoke callback
    };
  });
  await page.goto('/');
  await page.waitForTimeout(3200);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(['none', 'missing']).toContain(splashDisplay);
});

test('boot: splash hidden within 3s even if IndexedDB open hangs', async ({ page }) => {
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
  await page.waitForTimeout(3200);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(['none', 'missing']).toContain(splashDisplay);
});

test('boot: splash hidden within 3s even if global initDB throws', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    window.initDB = function () {
      throw new Error('initDB boom');
    };
  });
  await page.waitForTimeout(3200);
  const splashDisplay = await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    return sp ? sp.style.display : 'missing';
  });
  expect(['none', 'missing']).toContain(splashDisplay);
});
