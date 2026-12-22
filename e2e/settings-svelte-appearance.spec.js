import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Giao diện preserves appearance controls and theme bridges on mobile', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await page.locator('#settings-category-list [data-category="giao-dien"]').click();

  const appearancePage = page.locator('#settings-category-giao-dien');
  await expect(appearancePage).toBeVisible();
  await expect(appearancePage).toHaveAttribute('data-svelte-settings-appearance', '1');
  for (const id of [
    'chat-font-size-slider',
    'reading-density',
    'bubble-style-group',
    'focus-mode-toggle',
    'accent-picker',
    'theme-pack-settings',
    'wallpaper-file-input',
    'wallpaper-blur-slider',
  ]) {
    await expect(appearancePage.locator(`#${id}`)).toBeAttached();
  }

  const accordions = appearancePage.locator('fieldset.collapsible-section > legend');
  await expect(accordions).toHaveCount(5);

  const accentLegend = appearancePage.locator('#accent-settings > legend');
  await accentLegend.click();
  await expect(accentLegend).toHaveAttribute('aria-expanded', 'true');
  await appearancePage.locator('[data-accent-option="violet"]').click();
  await expect(appearancePage.locator('[data-accent-option="violet"]')).toHaveClass(/active/);
  await expect(appearancePage.locator('#accent-current-label')).toContainText('Tím');

  const themePackLegend = appearancePage.locator('#theme-pack-settings > legend');
  await themePackLegend.click();
  await expect(themePackLegend).toHaveAttribute('aria-expanded', 'true');
  await appearancePage.locator('[data-theme-pack-option="minimal"]').click();
  await expect(appearancePage.locator('[data-theme-pack-option="minimal"]')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect
    .poll(() => page.evaluate(() => window.JarvisThemePack?.getConfig?.().pack))
    .toBe('minimal');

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
