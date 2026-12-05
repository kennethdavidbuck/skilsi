import { test, expect } from '@playwright/test';

test('filters, edits and moves share one collection across board and table', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search tasks' }).fill('  FOCUS  ');
  await page
    .getByRole('combobox', { name: 'Priority', exact: true })
    .selectOption('high');
  await page
    .getByRole('combobox', { name: 'Label', exact: true })
    .selectOption('Accessibility');
  await expect(page.locator('[data-task-id]')).toHaveCount(1);
  await expect(page.getByText('1 of 6 tasks', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  await expect(page.getByRole('grid', { name: 'Project tasks' })).toBeVisible();
  await page
    .getByRole('button', { name: 'Keep keyboard focus visible', exact: true })
    .click();
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('textbox', { name: 'Title', exact: true })
    .fill('Keep focus accessible');
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await page
    .getByRole('combobox', { name: 'Move SK-2', exact: true })
    .selectOption('done');
  await page.getByRole('button', { name: 'Board', exact: true }).click();
  await expect(
    page.getByRole('searchbox', { name: 'Search tasks' }),
  ).toHaveValue('  FOCUS  ');
  await expect(
    page.locator('[data-lane="done"] [data-task-id="SK-2"]'),
  ).toHaveCount(1);
  await page
    .getByRole('searchbox', { name: 'Search tasks' })
    .fill('nothing matches');
  await expect(
    page.getByRole('heading', { name: 'No matching tasks' }),
  ).toBeVisible();
  await page
    .getByRole('button', { name: 'Clear filters', exact: true })
    .first()
    .click();
  await expect(page.locator('[data-task-id]')).toHaveCount(6);
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  for (const field of ['title', 'priority', 'status', 'due-date']) {
    await page
      .getByRole('combobox', { name: 'Sort by', exact: true })
      .selectOption(field);
    for (const direction of ['ascending', 'descending']) {
      await page
        .getByRole('combobox', { name: 'Direction', exact: true })
        .selectOption(direction);
      await expect(page.getByRole('grid')).toHaveAttribute(
        'aria-rowcount',
        '7',
      );
    }
  }
  expect(errors).toEqual([]);
});
