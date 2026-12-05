import { test, expect } from '@playwright/test';

test('required packages render and the strict machine transitions', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'skilsi stack verification' }),
  ).toBeVisible();
  await expect(
    page.getByRole('grid', { name: 'Package verification table' }),
  ).toBeVisible();
  await expect(page.getByLabel('Title', { exact: true })).toHaveValue(
    'Verify the Workbench stack',
  );
  await page.getByRole('button', { name: 'Open machine', exact: true }).click();
  await expect(
    page.getByText('Machine opened.', { exact: true }),
  ).toBeVisible();
  await page
    .getByRole('button', { name: 'Close machine', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'Open machine', exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
