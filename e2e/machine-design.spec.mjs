import { test, expect } from '@playwright/test';

test('the editor design tours, rendered controls, targets and themes work', async ({
  page,
}) => {
  await page.goto('/docs/machines/task-editor/machine.html');
  for (let index = 0; index < 3; index++) {
    await page.locator(`[data-tour="${index}"]`).click();
    while (await page.locator('#tour-next').isEnabled()) {
      await expect(page.locator('#tour-expect .fail')).toHaveCount(0);
      await page.locator('#tour-next').click();
    }
    await expect(page.locator('#tour-expect .fail')).toHaveCount(0);
  }
  await page.locator('#reset').click();
  await page.locator('[data-send="openTask"]').click();
  await expect(page.locator('[data-when="editing"]')).toBeVisible();
  await page.locator('[data-send="requestDelete"]').click();
  await expect(page.locator('[data-when="confirm-delete"]')).toBeVisible();
  await page.locator('[data-send="cancelDelete"]').click();
  for (const tab of await page.locator('#tabs [data-tab]').all()) {
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
  }
  await page.locator('#theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
