import { test, expect } from '@playwright/test';

test('RAG merge duplicates confirm dialog renders above the native RAG dialog', async ({
  page,
}) => {
  const errors = [];
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => errors.push(e.message));

  await page.goto('/');
  await page.waitForFunction(
    () => window.__jarvisIslandReady && typeof window.openKnowledgeModal === 'function'
  );

  await page.evaluate(() => window.openKnowledgeModal('memory'));
  await expect(page.locator('#knowledge-modal')).toBeVisible();
  await page.waitForFunction(() => window.JarvisRAG && window.JarvisMemoryDedup);

  await page.evaluate(async () => {
    await window.JarvisRAG.importKnowledge(
      [
        {
          id: 'e2e_mem_a',
          type: 'memory',
          title: 'Sở thích whisky',
          text: 'Người dùng thích uống whisky',
          category: 'hobbies',
          vector: [1, 0, 0],
          createdAt: 100,
        },
        {
          id: 'e2e_mem_b',
          type: 'memory',
          title: 'Thói quen tối',
          text: 'Người dùng thích uống whisky vào buổi tối',
          category: 'hobbies',
          vector: [0.85, Math.sqrt(1 - 0.85 * 0.85), 0],
          createdAt: 200,
        },
      ],
      true
    );
  });

  const mergeBtn = page.locator('#btn-merge-duplicate-memories');
  await expect(mergeBtn).toBeVisible();
  await mergeBtn.click();

  const confirmDialog = page.locator('dialog.cm-dialog');
  await expect(confirmDialog).toBeVisible();
  await expect(confirmDialog.locator('.cm-box')).toContainText(/nhóm trùng/);

  const layering = await page.evaluate(() => {
    const confirm = document.querySelector('dialog.cm-dialog');
    const box = confirm?.querySelector('.cm-box');
    if (!confirm || !box) return null;
    const rect = box.getBoundingClientRect();
    const centerHit = document.elementFromPoint(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
    const topDialog = window.__jarvisTopModalDialog?.();
    return {
      confirmIsModal: confirm.matches(':modal'),
      confirmOpen: confirm.open,
      centerInsideConfirm: !!(centerHit && confirm.contains(centerHit)),
      topDialogIsConfirm: topDialog === confirm,
      knowledgeOpen: document.getElementById('knowledge-modal')?.open === true,
      modalCount: document.querySelectorAll('dialog:modal').length,
    };
  });

  expect(layering).toEqual({
    confirmIsModal: true,
    confirmOpen: true,
    centerInsideConfirm: true,
    topDialogIsConfirm: true,
    knowledgeOpen: true,
    modalCount: 2,
  });

  // Hủy xác nhận: dialog gộp đóng, RAG dialog vẫn mở và nút được mở khóa.
  await confirmDialog.locator('.cm-btn-secondary').click();
  await expect(confirmDialog).toBeHidden();
  await expect(mergeBtn).toBeEnabled();
  await expect(mergeBtn).toContainText('Gộp mục trùng');
  expect(await page.evaluate(() => window.__jarvisTopModalDialog?.()?.id || null)).toBe(
    'knowledge-modal'
  );
  expect(errors).toEqual([]);
});
