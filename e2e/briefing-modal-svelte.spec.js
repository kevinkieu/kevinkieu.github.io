import { test, expect } from '@playwright/test';

const sizes = [
  { name: 'mobile', viewport: { width: 390, height: 844 } },
  { name: 'desktop', viewport: { width: 1440, height: 1000 } },
];

for (const { name, viewport } of sizes) {
  test(`Briefing Svelte modal preserves geometry, bridge and nested prompt on ${name}`, async ({
    page,
  }) => {
    const errors = [];
    await page.setViewportSize(viewport);
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.waitForFunction(
      () => window.__jarvisIslandReady && typeof window.ensureModule === 'function'
    );
    await page.evaluate(() => {
      const todayKey = new Date().toISOString().slice(0, 10);
      localStorage.setItem('jarvis_user_city', 'TP. Hồ Chí Minh');
      localStorage.setItem(
        'jarvis_briefing_' + todayKey,
        '## Bản tin test\n\n- Thời tiết nắng đẹp.\n- Ưu tiên hoàn tất Wave C.'
      );
      return window.ensureModule('briefing');
    });
    await page.waitForFunction(
      () => window.openDailyBriefing && !window.openDailyBriefing.__jarvisStub
    );
    await page.evaluate(() => window.openDailyBriefing());

    const modal = page.locator('#daily-briefing-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveJSProperty('open', true);
    await expect(
      page.locator('#briefing-modal-svelte-root[data-svelte-briefing-modal="1"]')
    ).toBeVisible();

    for (const selector of [
      '#briefing-date-label',
      '#btn-close-briefing',
      '#btn-speak-briefing',
      '#btn-refresh-briefing',
      '#btn-copy-briefing',
      '#btn-discuss-briefing',
      '#briefing-location-label',
      '#btn-change-location',
      '#btn-gps-location',
      '#briefing-loading-state',
      '#briefing-loading-status',
      '#briefing-content-body',
    ]) {
      await expect(page.locator(selector)).toBeAttached();
    }
    await page.waitForTimeout(400);

    const geometry = await page.evaluate(() => {
      const dialog = document.getElementById('daily-briefing-modal');
      const root = document.getElementById('briefing-modal-svelte-root');
      const header = dialog?.querySelector('.modal-header');
      const body = dialog?.querySelector('.modal-scroll-body');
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

    // Legacy bridge: date label, location label and cached briefing markdown stay live.
    await expect(page.locator('#briefing-date-label')).toContainText('Báo cáo tổng hợp tự động');
    await expect(page.locator('#briefing-location-label')).toHaveText('TP. Hồ Chí Minh');
    await expect(page.locator('#briefing-content-body')).toContainText('Bản tin test');

    // Nested dialog: Change location button routes through appPrompt() ConfirmModal.
    await page.locator('#btn-change-location').click();
    const prompt = page.locator('dialog.cm-dialog');
    await expect(prompt).toBeVisible();
    await expect(prompt).toHaveJSProperty('open', true);
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.className || ''))
      .toContain('cm-dialog');
    await prompt.locator('.cm-btn-secondary').click();
    await expect(prompt).toBeHidden();
    await expect(modal).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.__jarvisTopModalDialog?.()?.id || ''))
      .toBe('daily-briefing-modal');

    // Discuss button closes via __jarvisCloseModalDialog and focuses composer.
    await page.locator('#btn-discuss-briefing').click();
    await expect(modal).toBeHidden();
    await expect(modal).toHaveJSProperty('open', false);
    await expect(page.locator('#user-input')).toHaveValue(/Bản Tin Ngày Mới/);

    // Close via legacy button, then Escape on a reopened modal.
    await page.evaluate(() => window.openDailyBriefing());
    await expect(modal).toBeVisible();
    await page.locator('#btn-close-briefing').click();
    await expect(modal).toBeHidden();
    await page.evaluate(() => window.openDailyBriefing());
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
