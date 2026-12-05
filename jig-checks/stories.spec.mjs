import { test, expect } from '@playwright/test';

test('built Jig opens every required real component example', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  const canvas = page.frameLocator('iframe');
  const open = async (name) => {
    console.log('Open', name);
    await page.getByRole('link', { name, exact: true }).click();
  };
  await open('All five coloured lanes');
  await expect(
    canvas.getByRole('region', { name: 'Project board', exact: true }),
  ).toBeVisible();
  await expect(canvas.locator('.lt-board-lane')).toHaveCount(5);
  await page.screenshot({
    path: 'docs/evidence/jig-blocker.png',
    fullPage: true,
  });
  await expect(page.locator('.jig-welcome')).toHaveCount(0);
  await open('Card with checklist');
  await expect(
    canvas.getByRole('heading', { name: 'Map the first release', exact: true }),
  ).toBeVisible();
  await expect(canvas.getByLabel('Subtask progress')).toHaveText('1/3');
  await open('Empty five lanes');
  await expect(canvas.locator('.lt-board-lane')).toHaveCount(5);
  await expect(canvas.locator('.task-card')).toHaveCount(0);
  await open('Empty matches');
  await expect(
    canvas.getByRole('heading', { name: 'No tasks match', exact: true }),
  ).toBeVisible();
  await open('Valid private draft');
  await expect(
    canvas.getByRole('dialog', { name: 'Edit task', exact: true }),
  ).toBeVisible();
  await canvas.getByRole('dialog').press('Escape');
  await open('Field errors');
  console.log('Submit invalid story');
  console.log(
    'buttons',
    await canvas
      .getByRole('button', { name: 'Save task', exact: true })
      .count(),
  );
  await canvas
    .getByRole('button', { name: 'Save task', exact: true })
    .press('Enter', { timeout: 5000 });
  console.log('Submitted');
  await expect(
    canvas.getByRole('textbox', { name: 'Title', exact: true }),
  ).toHaveAttribute('aria-invalid', 'true');
  await canvas.getByRole('dialog').press('Escape');
  await open('Delete confirmation');
  await expect(
    canvas.getByRole('heading', { name: 'Delete this task?', exact: true }),
  ).toBeVisible();
  await canvas.getByRole('dialog').press('Escape');
  await canvas.getByRole('dialog').press('Escape');
  await open('Full task metadata');
  await expect(
    canvas.getByRole('grid', { name: 'Project tasks', exact: true }),
  ).toBeVisible();
  await open('Interactive board and table');
  await expect(
    canvas.getByRole('heading', { name: 'The first release', exact: true }),
  ).toBeVisible();
  await canvas
    .getByRole('button', { name: 'Table', exact: true })
    .click({ timeout: 5000 });
  await expect(
    canvas.getByRole('grid', { name: 'Project tasks', exact: true }),
  ).toBeVisible();
  await open('Package integration fixture');
  await expect(
    canvas.getByRole('heading', {
      name: 'skilsi stack verification',
      exact: true,
    }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
