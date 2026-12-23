import { test, expect } from '@playwright/test';

const sizes = [
  { name: 'mobile', viewport: { width: 390, height: 844 } },
  { name: 'desktop', viewport: { width: 1440, height: 1000 } },
];

for (const { name, viewport } of sizes) {
  test(`Sync Svelte modal preserves geometry, bridge and nested confirm on ${name}`, async ({
    page,
  }) => {
    const errors = [];
    await page.setViewportSize(viewport);
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.waitForFunction(() => window.__jarvisIslandReady && window.openCloudSyncModal);
    await page.evaluate(() => window.openCloudSyncModal());

    const modal = page.locator('#cloud-sync-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveJSProperty('open', true);
    await expect(page.locator('#sync-modal-svelte-root[data-svelte-sync-modal="1"]')).toBeVisible();
    await expect(page.locator('#gist-pat-input')).toBeAttached();
    await expect(page.locator('#gist-id-input')).toBeAttached();
    await expect(page.locator('#btn-gist-sync')).toBeAttached();
    await expect(page.locator('#btn-gist-push')).toBeAttached();
    await expect(page.locator('#btn-gist-pull')).toBeAttached();
    await expect(page.locator('#gist-auto-sync-toggle')).toBeAttached();
    await page.waitForTimeout(400);

    const geometry = await page.evaluate(() => {
      const dialog = document.getElementById('cloud-sync-modal');
      const root = document.getElementById('sync-modal-svelte-root');
      const body = dialog?.querySelector('.modal-scroll-body');
      const header = dialog?.querySelector('.modal-header');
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
        body: {
          ...rect(body),
          clientHeight: body.clientHeight,
          scrollHeight: body.scrollHeight,
          overflowY: getComputedStyle(body).overflowY,
        },
        headerHeight: header.getBoundingClientRect().height,
        rootClientHeight: root.clientHeight,
        rootScrollHeight: root.scrollHeight,
      };
    });

    expect(geometry.root.width).toBeGreaterThan(0);
    expect(geometry.root.height).toBeGreaterThan(0);
    expect(geometry.root.left).toBeGreaterThanOrEqual(0);
    expect(geometry.root.right).toBeLessThanOrEqual(viewport.width + 1);
    expect(geometry.root.top).toBeGreaterThanOrEqual(0);
    expect(geometry.root.bottom).toBeLessThanOrEqual(viewport.height + 1);
    expect(Math.abs(geometry.root.width - geometry.dialog.width)).toBeLessThanOrEqual(2.5);
    expect(Math.abs(geometry.root.height - geometry.dialog.height)).toBeLessThanOrEqual(2.5);
    expect(Math.abs(geometry.root.centerX - viewport.width / 2)).toBeLessThanOrEqual(2);
    expect(geometry.rootScrollHeight).toBeLessThanOrEqual(geometry.rootClientHeight + 1);
    expect(geometry.headerHeight).toBeGreaterThan(0);
    expect(geometry.body.height).toBeGreaterThan(0);
    expect(geometry.body.overflowY).toBe('auto');
    expect(geometry.body.scrollHeight).toBeGreaterThanOrEqual(geometry.body.clientHeight);
    expect(geometry.body.bottom).toBeLessThanOrEqual(geometry.dialog.bottom + 1);

    if (name === 'mobile') {
      expect(Math.abs(geometry.dialog.top)).toBeLessThanOrEqual(1);
      expect(Math.abs(geometry.dialog.left)).toBeLessThanOrEqual(1);
      expect(Math.abs(geometry.dialog.width - viewport.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(geometry.dialog.height - viewport.height)).toBeLessThanOrEqual(2);
    } else {
      expect(Math.abs(geometry.dialog.width - 640)).toBeLessThanOrEqual(1);
      expect(Math.abs(geometry.dialog.centerX - viewport.width / 2)).toBeLessThanOrEqual(2);
      expect(geometry.dialog.height).toBeLessThanOrEqual(viewport.height * 0.85 + 1);
      expect(geometry.dialog.top).toBeGreaterThanOrEqual(0);
      expect(geometry.dialog.bottom).toBeLessThanOrEqual(viewport.height + 1);
    }

    // Bridge: legacy inputs, status, last time and auto-sync toggle stay live.
    await page.evaluate(() => {
      ls.setItem('jarvis_gist_pat', 'ghp_test_pat');
      ls.setItem('jarvis_gist_id', 'gist_test_id');
      ls.setItem('jarvis_gist_last_sync', '23/12/2026 09:30');
      ls.setItem('jarvis_auto_sync_cloud', 'true');
      window.closeCloudSyncModal();
      window.openCloudSyncModal();
    });
    await expect(page.locator('#gist-pat-input')).toHaveValue('ghp_test_pat');
    await expect(page.locator('#gist-id-input')).toHaveValue('gist_test_id');
    await expect(page.locator('#gist-status-text')).toHaveText('Đã kết nối Gist');
    await expect(page.locator('#gist-last-time')).toHaveText('Lần cuối: 23/12/2026 09:30');
    await expect(page.locator('#gist-auto-sync-toggle')).toBeChecked();
    await page.locator('#gist-auto-sync-toggle').uncheck();
    expect(await page.evaluate(() => localStorage.getItem('jarvis_auto_sync_cloud'))).toBe('false');
    await page.locator('#gist-auto-sync-toggle').check();
    expect(await page.evaluate(() => localStorage.getItem('jarvis_auto_sync_cloud'))).toBe('true');

    // Nested dialog: Restore button routes through appConfirm() ConfirmModal.
    await page.locator('#btn-gist-pull').click();
    const confirm = page.locator('dialog.cm-dialog');
    await expect(confirm).toBeVisible();
    await expect(confirm).toHaveJSProperty('open', true);
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.className || ''))
      .toContain('cm-dialog');
    await confirm.locator('.cm-btn-secondary').click();
    await expect(confirm).toBeHidden();
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.id || ''))
      .toBe('cloud-sync-modal');

    // Close via legacy button, then Escape on a reopened modal.
    await modal.locator('.close-btn').click();
    await expect(modal).toBeHidden();
    await page.evaluate(() => window.openCloudSyncModal());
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
