import { test, expect } from '@playwright/test';

const card = (page, id) => page.locator(`.lt-list-item[data-item-id="${id}"]`);
const lane = (page, value) =>
  page.locator(`.lt-board-lane[data-lane="${value}"]`);

test('keyboard move, cancel, reorder, reopen, focus and Move alternative', async ({
  page,
}) => {
  await page.goto('/');
  await card(page, 'SK-1').focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(
    lane(page, 'backlog').locator('[data-item-id="SK-1"]'),
  ).toHaveCount(1);
  await card(page, 'SK-1').focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(
    lane(page, 'backlog').locator('.lt-list-item').first(),
  ).toHaveAttribute('data-item-id', 'SK-6');
  await expect(card(page, 'SK-1')).toBeFocused();
  await page
    .getByRole('combobox', { name: 'Move SK-5', exact: true })
    .selectOption('backlog');
  await expect(
    lane(page, 'backlog').locator('[data-item-id="SK-5"]'),
  ).toHaveCount(1);
  await expect(card(page, 'SK-5')).toBeFocused();
  await expect(page.locator('[data-test-move-announcement]')).toContainText(
    'Backlog',
  );
});

test('pointer move and pointer cancellation preserve task identity', async ({
  page,
}) => {
  await page.goto('/');
  const source = await card(page, 'SK-2').boundingBox();
  const target = await lane(page, 'in-progress').boundingBox();
  if (!source || !target) throw new Error('Expected board geometry');
  await page.mouse.move(source.x + 20, source.y + 20);
  await page.mouse.down();
  await page.mouse.move(target.x + 40, target.y + 100, { steps: 12 });
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect(
    lane(page, 'ready').locator('[data-item-id="SK-2"]'),
  ).toHaveCount(1);
  await page.mouse.move(source.x + 20, source.y + 20);
  await page.mouse.down();
  await page.mouse.move(target.x + 40, target.y + 100, { steps: 12 });
  await page.mouse.up();
  await expect(
    lane(page, 'in-progress').locator('[data-item-id="SK-2"]'),
  ).toHaveCount(1);
  await expect(page.locator('[data-item-id="SK-2"]')).toHaveCount(1);
});
