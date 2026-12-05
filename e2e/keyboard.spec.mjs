/* global document */
import { test, expect } from '@playwright/test';

test('primary human flow completes with Tab, Enter, Space and arrow keys', async ({
  page,
}) => {
  await page.goto('/');
  const tabTo = async (target) => {
    for (let index = 0; index < 90; index++) {
      if (await target.evaluate((el) => el === document.activeElement)) return;
      await page.keyboard.press('Tab');
    }
    throw new Error('The keyboard cannot reach the named action');
  };
  const button = (name) => page.getByRole('button', { name, exact: true });
  await tabTo(button('+ New task'));
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('textbox', { name: 'Title', exact: true }),
  ).toBeFocused();
  await page.keyboard.insertText('Keyboard release check');
  await tabTo(button('Add subtask'));
  await page.keyboard.press('Space');
  await tabTo(
    page.getByRole('textbox', { name: 'Subtask title', exact: true }),
  );
  await page.keyboard.insertText('Reach every action');
  await tabTo(button('Save task'));
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-item-id="SK-7"]')).toBeFocused();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(
    page.locator('[data-lane="ready"] [data-task-id="SK-7"]'),
  ).toHaveCount(1);
  await tabTo(button('Keyboard release check'));
  await page.keyboard.press('Enter');
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.insertText('Discard keyboard edit');
  await page.keyboard.press('Escape');
  await expect(button('Keyboard release check')).toBeFocused();
  await tabTo(page.getByRole('searchbox'));
  await page.keyboard.insertText('keyboard release');
  await tabTo(page.getByRole('combobox', { name: 'Priority', exact: true }));
  await page.keyboard.press('m');
  await page.keyboard.press('Enter');
  await expect(page.locator('.result-count')).toHaveText('1 of 7 tasks');
  await tabTo(button('Table'));
  await page.keyboard.press('Enter');
  await tabTo(button('Keyboard release check'));
  await page.keyboard.press('Enter');
  await tabTo(button('Delete…'));
  await page.keyboard.press('Enter');
  await tabTo(button('Keep task'));
  await page.keyboard.press('Enter');
  await tabTo(button('Delete…'));
  await page.keyboard.press('Enter');
  await tabTo(button('Delete task'));
  await page.keyboard.press('Enter');
  await expect(button('+ New task')).toBeFocused();
  await expect(
    page.getByRole('heading', { name: 'No tasks match', exact: true }),
  ).toBeVisible();
});
