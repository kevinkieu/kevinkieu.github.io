import { test, expect } from '@playwright/test';

const sizes = [
  { name: 'mobile', viewport: { width: 390, height: 844 } },
  { name: 'desktop', viewport: { width: 1440, height: 1000 } },
];

for (const { name, viewport } of sizes) {
  test(`Translate Svelte modal preserves geometry, bridge and nested confirm on ${name}`, async ({
    page,
  }) => {
    const errors = [];
    await page.setViewportSize(viewport);
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.waitForFunction(
      () => window.__jarvisIslandReady && typeof window.ensureModule === 'function'
    );
    await page.evaluate(() => window.ensureModule('translate'));
    await page.waitForFunction(
      () => window.openLiveTranslateModal && !window.openLiveTranslateModal.__jarvisStub
    );
    await page.evaluate(() => window.openLiveTranslateModal());

    const modal = page.locator('#live-translate-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveJSProperty('open', true);
    await expect(
      page.locator('#translate-svelte-root[data-svelte-translate-modal="1"]')
    ).toBeVisible();

    await expect(page.locator('#translate-guest-half')).toBeAttached();
    await expect(page.locator('#translate-guest-lang-select')).toBeAttached();
    await expect(page.locator('#btn-toggle-flip-guest')).toBeAttached();
    await expect(page.locator('#translate-guest-main-text')).toBeAttached();
    await expect(page.locator('#translate-guest-trans-text')).toBeAttached();
    await expect(page.locator('#translate-guest-status')).toBeAttached();
    await expect(page.locator('#btn-translate-guest-mic')).toBeAttached();
    await expect(page.locator('#translate-guest-meter')).toBeAttached();
    await expect(page.locator('#translate-model-select')).toBeAttached();
    await expect(page.locator('#translate-active-model-tag')).toBeAttached();
    await expect(page.locator('#btn-close-live-translate')).toBeAttached();
    await expect(page.locator('#translate-user-half')).toBeAttached();
    await expect(page.locator('#translate-user-main-text')).toBeAttached();
    await expect(page.locator('#translate-user-trans-text')).toBeAttached();
    await expect(page.locator('#translate-user-status')).toBeAttached();
    await expect(page.locator('#btn-translate-user-mic')).toBeAttached();
    await expect(page.locator('#translate-user-meter')).toBeAttached();
    await page.waitForTimeout(400);

    const geometry = await page.evaluate(() => {
      const dialog = document.getElementById('live-translate-modal');
      const root = document.getElementById('translate-svelte-root');
      const guest = document.getElementById('translate-guest-half');
      const divider = dialog?.querySelector('.translate-divider');
      const user = document.getElementById('translate-user-half');
      const rect = el => {
        const box = el.getBoundingClientRect();
        return {
          left: box.left,
          right: box.right,
          top: box.top,
          bottom: box.bottom,
          width: box.width,
          height: box.height,
          centerX: box.left + box.width / 2,
          centerY: box.top + box.height / 2,
        };
      };
      return {
        dialog: rect(dialog),
        root: rect(root),
        guest: rect(guest),
        divider: rect(divider),
        user: rect(user),
        rootClientHeight: root.clientHeight,
        rootScrollHeight: root.scrollHeight,
      };
    });

    expect(geometry.dialog.width).toBeGreaterThan(0);
    expect(geometry.dialog.height).toBeGreaterThan(0);
    expect(geometry.dialog.left).toBeGreaterThanOrEqual(-1);
    expect(geometry.dialog.right).toBeLessThanOrEqual(viewport.width + 1);
    expect(geometry.dialog.top).toBeGreaterThanOrEqual(-1);
    expect(geometry.dialog.bottom).toBeLessThanOrEqual(viewport.height + 1);
    expect(Math.abs(geometry.dialog.width - viewport.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(geometry.dialog.height - viewport.height)).toBeLessThanOrEqual(2);

    expect(geometry.root.width).toBeGreaterThan(0);
    expect(geometry.root.height).toBeGreaterThan(0);
    expect(geometry.root.left).toBeGreaterThanOrEqual(-1);
    expect(geometry.root.right).toBeLessThanOrEqual(viewport.width + 1);
    expect(geometry.root.top).toBeGreaterThanOrEqual(-1);
    expect(geometry.root.bottom).toBeLessThanOrEqual(viewport.height + 1);
    expect(Math.abs(geometry.root.width - geometry.dialog.width)).toBeLessThanOrEqual(2.5);
    expect(Math.abs(geometry.root.height - geometry.dialog.height)).toBeLessThanOrEqual(2.5);
    expect(Math.abs(geometry.root.centerX - viewport.width / 2)).toBeLessThanOrEqual(2);
    expect(Math.abs(geometry.root.centerY - viewport.height / 2)).toBeLessThanOrEqual(2);
    expect(geometry.rootClientHeight).toBeGreaterThan(0);
    expect(geometry.rootScrollHeight).toBeLessThanOrEqual(geometry.rootClientHeight + 1);

    expect(geometry.guest.height).toBeGreaterThan(0);
    expect(geometry.divider.height).toBeGreaterThan(0);
    expect(geometry.user.height).toBeGreaterThan(0);
    expect(geometry.guest.top).toBeGreaterThanOrEqual(geometry.dialog.top - 1);
    expect(geometry.guest.bottom).toBeLessThanOrEqual(geometry.divider.top + 1);
    expect(geometry.divider.bottom).toBeLessThanOrEqual(geometry.user.top + 1);
    expect(geometry.user.bottom).toBeLessThanOrEqual(geometry.dialog.bottom + 1);
    expect(Math.abs(geometry.guest.bottom - geometry.divider.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(geometry.divider.bottom - geometry.user.top)).toBeLessThanOrEqual(1);
    expect(geometry.guest.left).toBeGreaterThanOrEqual(geometry.dialog.left - 1);
    expect(geometry.guest.right).toBeLessThanOrEqual(geometry.dialog.right + 1);
    expect(geometry.user.left).toBeGreaterThanOrEqual(geometry.dialog.left - 1);
    expect(geometry.user.right).toBeLessThanOrEqual(geometry.dialog.right + 1);

    // Legacy bridge: selects, model badge, flip toggle and persisted model pref stay live.
    await expect(page.locator('#translate-guest-lang-select')).toHaveValue('en');
    expect(await page.locator('#translate-guest-lang-select option').count()).toBeGreaterThan(1);
    await expect(page.locator('#translate-model-select')).toHaveValue('models/gemini-4-live');
    expect(await page.locator('#translate-model-select option').count()).toBe(4);
    await expect(page.locator('#translate-active-model-tag')).toContainText('Gemini 4 Live');

    const guestHalf = page.locator('#translate-guest-half');
    await expect(guestHalf).not.toHaveClass(/unflipped/);
    await page.locator('#btn-toggle-flip-guest').click();
    await expect(guestHalf).toHaveClass(/unflipped/);
    await page.locator('#btn-toggle-flip-guest').click();
    await expect(guestHalf).not.toHaveClass(/unflipped/);

    await page.locator('#translate-model-select').selectOption('models/gemini-3.8-live');
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('jarvis_translate_model_pref')))
      .toBe('models/gemini-3.8-live');
    await page.locator('#translate-model-select').selectOption('models/gemini-4-live');

    // Nested dialog: appConfirm stacks above translate without dismissing it.
    await page.evaluate(() => {
      window.__translateConfirmResult = null;
      window.appConfirm('Kiểm tra hộp thoại lồng').then(result => {
        window.__translateConfirmResult = result;
      });
    });
    const confirm = page.locator('dialog.cm-dialog');
    await expect(confirm).toBeVisible();
    await expect(confirm).toHaveJSProperty('open', true);
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.className || ''))
      .toContain('cm-dialog');
    await confirm.locator('.cm-btn-secondary').click();
    await expect(confirm).toBeHidden();
    await expect.poll(() => page.evaluate(() => window.__translateConfirmResult)).toBe(false);
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.id || ''))
      .toBe('live-translate-modal');

    // Close via legacy button, then Escape on a reopened modal.
    await page.locator('#btn-close-live-translate').click();
    await expect(modal).toBeHidden();
    await page.evaluate(() => window.openLiveTranslateModal());
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}
