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

test('column defaults, saved checklist progress and deletion focus', async ({
  page,
}) => {
  await page.goto('/');
  for (const status of ['backlog', 'ready', 'in-progress', 'review', 'done']) {
    await page
      .locator('[data-lane="' + status + '"]')
      .getByRole('button', {
        name:
          'Add task to ' +
          (status === 'in-progress'
            ? 'In progress'
            : status[0].toUpperCase() + status.slice(1)),
        exact: true,
      })
      .click();
    const dialog = page.getByRole('dialog');
    await expect(
      dialog.getByRole('combobox', { name: 'Status', exact: true }),
    ).toContainText(
      status === 'in-progress'
        ? 'In progress'
        : status[0].toUpperCase() + status.slice(1),
    );
    await dialog
      .getByRole('textbox', { name: 'Title', exact: true })
      .fill('Task in ' + status);
    await dialog
      .getByRole('button', { name: 'Save task', exact: true })
      .click();
    const card = page
      .locator('[data-lane="' + status + '"] .lt-list-item')
      .last();
    await expect(card).toBeFocused();
  }
  await page
    .getByRole('button', { name: 'Map the first release', exact: true })
    .click();
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('button', { name: 'Remove subtask 0', exact: true })
    .click();
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  await expect(
    page.locator('[data-row-id="SK-1"]').getByLabel('Subtask progress'),
  ).toHaveText('0/2');
  await page
    .getByRole('button', { name: 'Map the first release', exact: true })
    .click();
  await dialog.getByRole('button', { name: 'Delete…', exact: true }).click();
  await dialog
    .getByRole('button', { name: 'Delete task', exact: true })
    .click();
  await expect(page.locator('[data-new-task]')).toBeFocused();
});

test('every status pair moves the same task once through the shared control', async ({
  page,
}) => {
  await page.goto('/');
  const statuses = ['backlog', 'ready', 'in-progress', 'review', 'done'];
  for (const from of statuses) {
    for (const to of statuses) {
      await page
        .getByRole('combobox', { name: 'Move SK-1', exact: true })
        .selectOption(from);
      await page
        .getByRole('combobox', { name: 'Move SK-1', exact: true })
        .selectOption(to);
      await expect(
        page.locator('[data-lane="' + to + '"] [data-task-id="SK-1"]'),
      ).toHaveCount(1);
      await expect(page.locator('[data-task-id="SK-1"]')).toHaveCount(1);
    }
  }
});
