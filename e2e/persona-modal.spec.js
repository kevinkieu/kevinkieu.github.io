import { test, expect } from '@playwright/test';

test('Persona modal: mở/đóng không làm đơ app (regression Wave B slice 2)', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(
    () => window.__jarvisIslandReady && window.openSettingsModal && window.JarvisPersonaStore
  );

  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();

  // Quản lý Nhân vật
  await page.evaluate(() => window.JarvisPersonaStore.openCreateModal());
  await expect(page.locator('#personas-modal')).toBeVisible();

  // Đóng bằng ×, settings vẫn hoạt động
  await page.locator('#personas-modal .close-btn').click();
  await expect(page.locator('#personas-modal')).toBeHidden();
  await expect(page.locator('#settings-modal')).toBeVisible();

  // Mở lại và đóng bằng ESC
  await page.evaluate(() => window.JarvisPersonaStore.openCreateModal());
  await expect(page.locator('#personas-modal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#personas-modal')).toBeHidden();

  // Dialog sửa nhân vật
  await page.evaluate(() => window.JarvisPersonaStore.openEditModal('default'));
  await expect(page.locator('#persona-edit-modal')).toBeVisible();
  await page.locator('#persona-edit-modal .close-btn').click();
  await expect(page.locator('#persona-edit-modal')).toBeHidden();

  await page.evaluate(() => window.JarvisPersonaStore.openEditModal('default'));
  await expect(page.locator('#persona-edit-modal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#persona-edit-modal')).toBeHidden();

  expect(errors).toEqual([]);
});
