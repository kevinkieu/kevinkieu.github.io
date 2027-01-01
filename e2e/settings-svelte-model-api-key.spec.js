import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Model & API Key preserves key/provider bridges on mobile', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await page.locator('#settings-category-list [data-category="model-api-key"]').click();

  const settingsPage = page.locator('#settings-category-model-api-key');
  await expect(settingsPage).toBeVisible();
  await expect(settingsPage).toHaveAttribute('data-svelte-settings-model-api-key', '1');
  for (const id of [
    'api-keys-container',
    'btn-save-keys',
    'dp-provider-id',
    'dp-save-provider',
    'openrouter-keys-container',
    'explabs-keys-container',
    'nvidia-keys-container',
    'cohere-keys-container',
    'keystore-passphrase-input',
  ]) {
    await expect(settingsPage.locator(`#${id}`)).toBeAttached();
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await page.locator('#settings-modal .settings-back-btn:visible').click();
  await expect(page.locator('#settings-category-list')).toBeVisible();
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});

test('provider keys autosave 500ms after typing stops; per-provider Save buttons are gone', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await page.locator('#settings-category-list [data-category="model-api-key"]').click();
  const settingsPage = page.locator('#settings-category-model-api-key');
  await expect(settingsPage).toBeVisible();
  await page.evaluate(() => {
    window.__syncCalls = [];
    window.JarvisSync = window.JarvisSync || {};
    window.JarvisSync.scheduleAutoSync = ms => window.__syncCalls.push(ms);
  });

  for (const id of [
    'btn-save-openrouter-keys',
    'btn-save-explabs-keys',
    'btn-save-nvidia-keys',
    'btn-save-cohere-keys',
    'btn-save-sensenova-keys',
  ]) {
    await expect(settingsPage.locator(`#${id}`)).toHaveCount(0);
  }

  const input = settingsPage.locator('#sensenova-key-1');
  await expect(input).toBeVisible();
  await input.fill('sn-e2e-autosave');
  await expect(settingsPage.locator('[data-autosave-status="sensenova"]')).toHaveText('Đã lưu', {
    timeout: 3000,
  });
  expect(await page.evaluate(() => localStorage.getItem('jarvis_sensenova_keys_1'))).toBe(
    'sn-e2e-autosave'
  );
  expect(await page.evaluate(() => window.__syncCalls.length)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});
