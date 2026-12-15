import { test, expect } from '@playwright/test';

// Phase 7: visual regression nhẹ, dùng sẵn Playwright (không thêm dependency).
// Chụp màn hình chính ở bề rộng điện thoại (390×844) để bắt lệch layout/CSS.
//
// Cách chạy:
//   npx playwright test e2e/visual-regression.spec.js                 # so với baseline
//   npx playwright test e2e/visual-regression.spec.js --update-snapshots  # tạo/cập nhật baseline
//
// Baseline lưu ở e2e/visual-regression.spec.js-snapshots/. Ngưỡng maxDiffPixelRatio
// đủ rộng để không flaky do khác biệt font/GPU nhỏ giữa các máy.

test.use({ viewport: { width: 390, height: 844 }, colorScheme: 'light' });

async function boot(page) {
  // Theme mặc định là 'auto' theo giờ (light 6-18, sepia 18-22, dark 22-6) nên
  // ảnh chụp sẽ đổi màu tuỳ giờ chạy test. Ghim theme 'sepia' để baseline ổn định.
  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'sepia');
    } catch {
      /* storage disabled */
    }
  });
  await page.goto('/');
  // Island mount xong: composer + chat container đã có trong DOM.
  await expect(page.locator('#user-input')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#chat-container')).toBeVisible();
  // Tắt splash (failsafe vẫn chạy) + đợi một nhịp cho font/island ổn định.
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.waitForTimeout(600);
}

test('visual: màn hình chat mobile', async ({ page }) => {
  await boot(page);
  await expect(page).toHaveScreenshot('chat-mobile.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.02,
  });
});

test('visual: sidebar dạng drawer mobile', async ({ page }) => {
  await boot(page);
  await page.click('#toggle-sidebar-btn');
  await expect(page.locator('#sidebar')).toHaveClass(/active/);
  await page.waitForTimeout(350);
  await expect(page).toHaveScreenshot('sidebar-mobile.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.02,
  });
});

test('visual: thanh nhập tin nhắn mobile', async ({ page }) => {
  await boot(page);
  await expect(page.locator('.bottom-input-panel')).toHaveScreenshot('composer-mobile.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.02,
  });
});
