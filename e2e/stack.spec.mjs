import { test, expect } from '@playwright/test';

test('the seeded project shows all five statuses and resets deterministically', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'The first release', exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText('Changes reset on reload.', { exact: true }),
  ).toBeVisible();
  for (const name of ['Backlog', 'Ready', 'In progress', 'Review', 'Done']) {
    await expect(
      page.getByRole('heading', { name: new RegExp(name) }),
    ).toBeVisible();
  }
  const before = await page.locator('[data-task-id]').allTextContents();
  expect(before).toHaveLength(6);
  await page.reload();
  await expect(page.locator('[data-task-id]')).toHaveCount(6);
  expect(await page.locator('[data-task-id]').allTextContents()).toEqual(
    before,
  );
  expect(errors).toEqual([]);
});
