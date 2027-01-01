import { test, expect } from '@playwright/test';

test('app loads and key session buttons exist', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Jarvis AI/);
  await expect(page.locator('#btn-new-session')).toBeVisible();
  await page.click('#btn-new-session');
  await page.waitForTimeout(300);
  await page.locator('.session-list-item').first().click({ button: 'right' });
  await expect(page.locator('#btn-rename-session')).toBeVisible();
  await expect(page.locator('#btn-delete-session')).toBeVisible();
});

test('rename session flow works', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady);
  // Wait for all modules to execute and attach event handlers
  await page.waitForTimeout(1000);
  await page.locator('.session-list-item').first().click({ button: 'right' });
  await page.click('#btn-rename-session');
  // Wait for Svelte confirm modal to appear (Svelte batches updates)
  await page.waitForTimeout(1000);
  await expect(page.locator('.cm-box')).toBeVisible({ timeout: 5000 });
  const modalInput = page.locator('.cm-input');
  await expect(modalInput).toBeVisible({ timeout: 5000 });
  await modalInput.fill('Phiên Playwright');
  await page.click('button:has-text("OK")');
  await expect(page.locator('select').first()).toContainText('Phiên Playwright');
});

test('command palette opens with Ctrl+K and closes with Esc', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.locator('.cp-input');
  await expect(input).toBeVisible({ timeout: 5000 });
  await expect(input).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(input).not.toBeVisible();
});

test('delete session flow works', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady);
  // Wait for all modules to execute and attach event handlers
  await page.waitForTimeout(1000);
  await page.click('#btn-new-session');
  await page.waitForTimeout(300);
  const sessionSelect = page.locator('select').first();
  const before = await sessionSelect.locator('option').count();
  await page.locator('.session-list-item').first().click({ button: 'right' });
  await page.click('#btn-delete-session');
  // Wait for Svelte confirm modal to appear (Svelte batches updates)
  await page.waitForTimeout(1000);
  const cmBox = page.locator('.cm-box');
  await expect(cmBox).toBeVisible({ timeout: 5000 });
  const okBtn = page.locator('.cm-btn-primary').last();
  await expect(okBtn).toBeVisible({ timeout: 5000 });
  await okBtn.click();
  await page.waitForTimeout(500);
  const after = await sessionSelect.locator('option').count();
  expect(after).toBeLessThan(before);
});

test('copy button copies message text', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.waitForTimeout(2000);
  await page.evaluate(async () => {
    await window.appendMsg('user', 'Tin test copy abc123', 999, true);
  });
  const msg = page.locator('.message-container').last();
  await msg.hover();
  const btn = page.locator('.action-btn[data-action="copy-msg"]').last();
  await btn.click({ timeout: 5000 });
  await page.waitForTimeout(300);
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('Tin test copy abc123');
});
