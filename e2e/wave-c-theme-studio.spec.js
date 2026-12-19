import { test, expect, devices } from '@playwright/test';

// Wave C slice 1: so sánh ảnh chụp Settings > Theme Studio (390x844) trước/sau khi
// hiện đại hóa CSS (@layer, oklch/color-mix, @container). Ngưỡng pixel hẹp để bắt
// mọi thay đổi trực quan dù nhỏ nhất.
test.use({ viewport: { width: 390, height: 844 }, colorScheme: 'light' });

test('wave-c: Theme Studio (Settings > Giao diện) không đổi', async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'sepia');
      localStorage.setItem('jarvis_theme_pack_v1', JSON.stringify({ pack: 'default' }));
    } catch {
      /* storage disabled */
    }
  });
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible({ timeout: 15000 });
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.evaluate(() => window.openSettingsModal());
  // Wait for the settings modal to be shown, then click the "Giao diện" category button.
  // The category items are <button data-category> inside #settings-category-list;
  // clicking the (hidden) category page div does nothing.
  await page.waitForSelector(
    '#settings-category-list .settings-category-item[data-category="giao-dien"]',
    {
      state: 'visible',
      timeout: 8000,
    }
  );
  await page.click('#settings-category-list .settings-category-item[data-category="giao-dien"]');
  // Wait until the Giao diện category page is actually visible (display != none).
  await page.waitForFunction(
    () => {
      const pg = document.querySelector('#settings-category-giao-dien');
      return !!pg && getComputedStyle(pg).display !== 'none';
    },
    null,
    { timeout: 8000 }
  );
  // Unwrap the collapsible. restoreSettingsAccordion may have re-collapsed it
  // (it runs on a 500ms timer after the settings partial is injected), so we
  // poll until the fieldset + its content are actually laid out with height > 0.
  await page.waitForFunction(
    () => {
      const fs = document.getElementById('theme-pack-settings');
      if (!fs) return false;
      const w = fs.querySelector('.collapsible-content-wrapper');
      if (w) {
        if (w.classList.contains('collapsed')) {
          w.classList.remove('collapsed');
          w.style.maxHeight = 'none';
        }
        if (w.style.maxHeight === '0px' || getComputedStyle(w).maxHeight === '0px') {
          w.style.maxHeight = 'none';
        }
      }
      const legend = fs.querySelector('legend');
      if (legend) legend.setAttribute('aria-expanded', 'true');
      const r = fs.getBoundingClientRect();
      return r.height > 50 && getComputedStyle(fs).display !== 'none';
    },
    null,
    { timeout: 10000 }
  );
  await page.waitForTimeout(300);
  await page.locator('#theme-pack-settings').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await expect(page.locator('#theme-pack-settings')).toHaveScreenshot('theme-studio.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.001,
  });
});
