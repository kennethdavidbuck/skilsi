/* global document */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

test('axe and keyboard focus across board, table and editor states', async ({
  page,
}) => {
  await mkdir('docs/evidence', { recursive: true });
  const reports = [];
  const audit = async (name) => {
    const result = await new AxeBuilder({ page }).analyze();
    reports.push({ name, violations: result.violations });
    await writeFile('docs/evidence/axe.json', JSON.stringify(reports, null, 2));
    expect(
      result.violations.filter((v) =>
        ['serious', 'critical'].includes(v.impact),
      ),
    ).toEqual([]);
  };
  await page.goto('/');
  await audit('board');
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  await audit('table');
  const newButton = page.getByRole('button', {
    name: '+ New task',
    exact: true,
  });
  await newButton.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await audit('new editor');
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await expect(
    dialog.getByRole('textbox', { name: 'Title', exact: true }),
  ).toBeFocused();
  await audit('field errors');
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press('Tab');
    expect(
      await dialog.evaluate((el) => el.contains(document.activeElement)),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(newButton).toBeFocused();
  await page.getByRole('button', { name: 'Board', exact: true }).click();
  await page
    .getByRole('button', { name: 'Map the first release', exact: true })
    .click();
  await audit('existing editor');
  await page.getByRole('button', { name: 'Delete…', exact: true }).click();
  await audit('delete confirmation');
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('heading', { name: 'Edit task', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'Map the first release', exact: true }),
  ).toBeFocused();
  await page
    .getByRole('searchbox', { name: 'Search tasks' })
    .fill('no matches here');
  await audit('empty matches');
});
