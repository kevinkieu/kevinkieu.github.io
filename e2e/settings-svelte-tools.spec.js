import { test, expect } from '@playwright/test';

// Wave C strangler slice 2: Svelte "Công cụ" Settings page content on mobile.
test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Công cụ page preserves config wiring, accordions, search and MCP dialog', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('tavily_api_key', 'tvly-e2e');
    localStorage.setItem('serper_api_key', 'serper-e2e');
    localStorage.setItem('auto_search_default_engine', 'serper');
    localStorage.setItem('jarvis_hide_deepseek_thinking', 'true');
  });

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();

  // Open Công cụ from the Svelte category list.
  await page
    .locator('#settings-category-list .settings-category-item[data-category="cong-cu"]')
    .click();
  const pageEl = page.locator('#settings-category-cong-cu');
  await expect(pageEl).toBeVisible();
  await expect(pageEl).toHaveAttribute('data-svelte-settings-tools', '1');

  // Vanilla ids/classes stay intact and initExternalConfigs filled Svelte inputs.
  await expect(pageEl.locator('.settings-category-page-header .settings-back-btn')).toBeVisible();
  await expect(pageEl.locator('#auto-search-engine-input')).toHaveValue('serper');
  await expect(pageEl.locator('#tavily-key-input')).toHaveValue('tvly-e2e');
  await expect(pageEl.locator('#serper-key-input')).toHaveValue('serper-e2e');
  await expect(pageEl.locator('#hide-deepseek-thinking-checkbox')).toBeChecked();

  // Accordion sections exist and expand; checkbox onchange still persists.
  const legends = pageEl.locator('fieldset.collapsible-section legend');
  await expect(legends).toHaveCount(2);
  await legends.nth(0).click();
  await expect(legends.nth(0)).toHaveAttribute('aria-expanded', 'true');
  await pageEl.locator('#hide-thinking-checkbox').check();
  expect(await page.evaluate(() => localStorage.getItem('jarvis_hide_thinking'))).toBe('true');
  await pageEl.locator('#hide-thinking-checkbox').uncheck();
  expect(await page.evaluate(() => localStorage.getItem('jarvis_hide_thinking'))).toBe('false');

  // Search still jumps to Công cụ (finds Svelte labels) and clearing returns to list.
  await page.locator('#settings-modal .settings-back-btn:visible').click();
  await expect(page.locator('#settings-category-list')).toBeVisible();
  await page.locator('#settings-search-input').fill('Tavily API Key');
  await expect(pageEl).toBeVisible();
  await page.locator('#settings-search-input').fill('');
  await expect(page.locator('#settings-category-list')).toBeVisible();

  // Nested MCP dialog opens from Svelte button and closes back to Settings.
  await page
    .locator('#settings-category-list .settings-category-item[data-category="cong-cu"]')
    .click();
  await legends.nth(1).click();
  await expect(legends.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await pageEl.locator('#btn-open-mcp-servers').click();
  const mcpModal = page.locator('#mcp-servers-modal');
  await expect(mcpModal).toBeVisible();
  await expect(page.locator('#settings-modal')).toBeVisible();
  await mcpModal.locator('.close-btn').click();
  await expect(mcpModal).toBeHidden();
  await expect(page.locator('#settings-modal')).toBeVisible();
  await expect(pageEl).toBeVisible();

  // Mobile viewport does not overflow horizontally.
  const overflow = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth - window.innerWidth,
  }));
  expect(overflow.doc).toBeLessThanOrEqual(1);

  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});
