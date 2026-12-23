import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('TTS Studio Svelte shell preserves mobile tabs and legacy bridge', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openTTSStudioModal);
  await page.evaluate(() => window.openTTSStudioModal());

  const modal = page.locator('#tts-studio-modal');
  await expect(modal).toBeVisible();
  await expect(
    page.locator('#tts-studio-svelte-root[data-svelte-tts-studio-modal="1"]')
  ).toBeVisible();
  await expect(page.locator('#tts-tab-btn-editor')).toHaveClass(/active/);
  await expect(page.locator('#tts-key-count-info')).toContainText(/Google API Key|Sẵn sàng/);

  await page.locator('#tts-tab-btn-settings').click();
  await expect(page.locator('#tts-tab-btn-settings')).toHaveClass(/active/);
  await expect(modal).toHaveAttribute('data-mobile-tab', 'settings');

  await page.locator('#tts-tab-btn-history').click();
  await expect(page.locator('#tts-tab-btn-history')).toHaveClass(/active/);
  await expect(modal).toHaveAttribute('data-mobile-tab', 'history');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);

  await page.locator('#btn-clear-tts-history').click();
  await expect(page.locator('dialog.cm-dialog')).toBeVisible();
  await expect(modal).toBeVisible();
  await page.locator('dialog.cm-dialog .cm-btn-secondary').click();
  await expect(page.locator('dialog.cm-dialog')).toBeHidden();

  await page.locator('#btn-close-tts-studio').click();
  await expect(modal).toBeHidden();
  expect(errors).toEqual([]);
});
