/* global document, innerWidth */
import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

for (const width of [360, 768, 1440]) {
  test(
    'board, table and editor contain horizontal overflow at ' + width,
    async ({ page }) => {
      await mkdir('docs/evidence/screenshots', { recursive: true });
      await page.setViewportSize({ width, height: 960 });
      await page.goto('/');
      await expect(
        page.getByRole('button', { name: 'Board', exact: true }),
      ).toHaveAttribute('aria-pressed', 'true');
      const overflow = () =>
        page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      expect(await overflow()).toBe(false);
      await expect(page.locator('.lt-board-lane-title svg')).toHaveCount(5);
      await page.screenshot({
        path: 'docs/evidence/screenshots/board-' + width + '.png',
        fullPage: true,
      });
      await page.getByRole('button', { name: 'Table', exact: true }).click();
      await expect(page.getByRole('grid')).toBeVisible();
      expect(await overflow()).toBe(false);
      await page.screenshot({
        path: 'docs/evidence/screenshots/table-' + width + '.png',
        fullPage: true,
      });
      await page
        .getByRole('button', { name: '+ New task', exact: true })
        .click();
      await expect(page.getByRole('dialog')).toBeVisible();
      expect(await overflow()).toBe(false);
      const box = await page.getByRole('dialog').boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
      for (const name of ['Save task', 'Cancel']) {
        const action = page.getByRole('button', { name, exact: true });
        await action.scrollIntoViewIfNeeded();
        const actionBox = await action.boundingBox();
        expect(actionBox.y).toBeGreaterThanOrEqual(0);
        expect(actionBox.y + actionBox.height).toBeLessThanOrEqual(961);
      }
      await page.screenshot({
        path: 'docs/evidence/screenshots/editor-' + width + '.png',
        fullPage: true,
      });
    },
  );
}
