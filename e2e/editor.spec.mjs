import { test, expect } from '@playwright/test';

test('editor creates once, validates, cancels nested drafts and confirms delete', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => {
    errors.push(error.message);
    console.error(error.stack);
  });
  await page.goto('/');
  await page.getByRole('button', { name: '+ New task', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole('button', { name: 'Delete…', exact: true }),
  ).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole('textbox', { name: 'Title', exact: true })
    .fill('Browser task');
  await dialog
    .getByLabel('Description', { exact: true })
    .fill('<script>alert("plain text")</script>');
  await dialog
    .getByLabel('Labels', { exact: true })
    .fill('Quality, quality, Frontend');
  await dialog
    .getByRole('button', { name: 'Add subtask', exact: true })
    .click();
  await dialog
    .getByLabel('Subtask title', { exact: true })
    .fill('Check keyboard');
  await dialog.getByLabel('Complete', { exact: true }).check();
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Browser task', exact: true }),
  ).toHaveCount(1);
  await page.getByRole('button', { name: 'Browser task', exact: true }).click();
  await expect(dialog.getByLabel('Subtask title', { exact: true })).toHaveValue(
    'Check keyboard',
  );
  await dialog.getByLabel('Subtask title', { exact: true }).fill('Discard me');
  await dialog
    .getByRole('button', { name: 'Add subtask', exact: true })
    .click();
  await dialog.getByRole('button', { name: 'Delete…', exact: true }).click();
  await expect(
    dialog.getByRole('heading', { name: 'Delete this task?' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    dialog.getByLabel('Subtask title', { exact: true }).first(),
  ).toHaveValue('Discard me');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: 'Browser task', exact: true }).click();
  await expect(dialog.getByLabel('Subtask title', { exact: true })).toHaveValue(
    'Check keyboard',
  );
  await expect(dialog.getByLabel('Description', { exact: true })).toHaveValue(
    '<script>alert("plain text")</script>',
  );
  await dialog.getByRole('button', { name: 'Delete…', exact: true }).click();
  await dialog
    .getByRole('button', { name: 'Delete task', exact: true })
    .click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'Browser task', exact: true }),
  ).toHaveCount(0);
  expect(errors).toEqual([]);
});
