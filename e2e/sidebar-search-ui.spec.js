import { test, expect } from '@playwright/test';

// Sidebar quick search: no stray search icon above the filter input; "Tìm sâu"
// is an icon-only square button on the same row and still opens deep search.
test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2.75,
  isMobile: true,
  hasTouch: true,
  colorScheme: 'light',
});

test('sidebar search row is aligned, icon-only deep-search works on mobile', async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'light');
    } catch {
      /* storage disabled */
    }
  });

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      window.openSearchModalWithQuery &&
      !!document.getElementById('sidebar-search-input'),
    null,
    { timeout: 15000 }
  );
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.waitForFunction(() => !document.getElementById('jarvis-chat-skeleton'), null, {
    timeout: 10000,
  });

  await page.locator('#toggle-sidebar-btn').click();
  await expect(page.locator('#sidebar')).toHaveClass(/active/);

  const input = page.locator('#sidebar-search-input');
  const button = page.locator('#sidebar-search-btn');

  // Stray search icon is gone entirely; the only search icon lives in the button.
  await expect(page.locator('.sidebar-search-box .search-icon')).toHaveCount(0);
  await expect(page.locator('.sidebar-search-box svg')).toHaveCount(1);
  await expect(button.locator('svg')).toHaveCount(1);

  // Button is icon-only, square/short, labeled for accessibility.
  await expect(button).toHaveText('');
  await expect(button).toHaveAttribute('aria-label', /Tìm sâu/);
  await expect(button).toHaveAttribute('title', /Tìm sâu/);

  const layout = await page.evaluate(() => {
    const i = document.getElementById('sidebar-search-input').getBoundingClientRect();
    const b = document.getElementById('sidebar-search-btn').getBoundingClientRect();
    const box = document.querySelector('.sidebar-search-box').getBoundingClientRect();
    return {
      input: {
        x: i.x,
        y: i.y,
        right: i.right,
        width: i.width,
        height: i.height,
        cy: i.y + i.height / 2,
      },
      button: {
        x: b.x,
        y: b.y,
        right: b.right,
        width: b.width,
        height: b.height,
        cy: b.y + b.height / 2,
      },
      box: { x: box.x, right: box.right },
    };
  });

  // Same row: input on the left, short square button on the right.
  expect(layout.button.x).toBeGreaterThanOrEqual(layout.input.right);
  expect(Math.abs(layout.button.cy - layout.input.cy)).toBeLessThanOrEqual(2);
  expect(layout.button.width).toBeLessThanOrEqual(48);
  expect(layout.button.height).toBeLessThanOrEqual(48);
  expect(Math.abs(layout.button.width - layout.button.height)).toBeLessThanOrEqual(1);
  expect(layout.button.right).toBeLessThanOrEqual(layout.box.right + 1);
  expect(layout.input.width).toBeGreaterThan(layout.button.width * 3);

  // Filtering and deep-search behavior are unchanged.
  await input.fill('Jarvis');
  expect(await page.evaluate(() => window.sessionFilter)).toBe('Jarvis');
  await expect(page.locator('#sidebar-search-count')).not.toHaveText('');
  await button.click();
  const modal = page.locator('#search-modal');
  await expect(modal).toBeVisible();
  await expect(page.locator('#global-search-input')).toHaveValue('Jarvis');
  await modal.locator('>.modal-header .close-btn').click();
  await expect(modal).toBeHidden();

  // Escape clears the filter as before.
  await input.focus();
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
  expect(await page.evaluate(() => window.sessionFilter)).toBe('');

  const shot = testInfo.outputPath('sidebar-search-mobile.png');
  await page.screenshot({ path: shot });
  await testInfo.attach('sidebar-search-mobile', { path: shot, contentType: 'image/png' });

  expect(errors).toEqual([]);
});
