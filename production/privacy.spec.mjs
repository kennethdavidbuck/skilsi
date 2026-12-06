/* global window */
import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

test('memory isolation, reload reset, escaped text, no content logs or data requests', async ({
  page,
  context,
}) => {
  const second = await context.newPage();
  await Promise.all([page.goto('/'), second.goto('/')]);
  await page.waitForLoadState('networkidle');
  const requests = [];
  const contentLogs = [];
  const payload = '<img src=x onerror="globalThis.__skilsiExecuted=true">';
  page.on('request', (request) =>
    requests.push({
      url: request.url(),
      method: request.method(),
      type: request.resourceType(),
    }),
  );
  page.on('console', (message) => {
    if (message.text().includes(payload)) contentLogs.push(message.text());
  });
  await page.getByRole('button', { name: '+ New task', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('textbox', { name: 'Title', exact: true })
    .fill(payload);
  await dialog
    .getByRole('textbox', { name: 'Description', exact: true })
    .fill(payload);
  await dialog
    .getByRole('textbox', { name: 'Labels', exact: true })
    .fill('<b>private</b>');
  await dialog
    .getByRole('button', { name: 'Add subtask', exact: true })
    .click();
  await dialog
    .getByRole('textbox', { name: 'Subtask title', exact: true })
    .fill(payload);
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await expect(
    page.getByRole('button', { name: payload, exact: true }),
  ).toHaveCount(1);
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  await expect(
    page.getByRole('button', { name: payload, exact: true }),
  ).toHaveCount(1);
  await page
    .getByRole('combobox', { name: 'Move SK-7', exact: true })
    .selectOption('done');
  await page.getByRole('button', { name: payload, exact: true }).click();
  await expect(
    dialog.getByRole('textbox', { name: 'Description', exact: true }),
  ).toHaveValue(payload);
  await expect(
    dialog.getByRole('textbox', { name: 'Subtask title', exact: true }),
  ).toHaveValue(payload);
  await dialog
    .getByRole('textbox', { name: 'Title', exact: true })
    .fill('Private edited task');
  await dialog.getByRole('button', { name: 'Save task', exact: true }).click();
  await page.getByRole('searchbox').fill('Private');
  await expect(page.getByText('1 of 7 tasks', { exact: true })).toBeVisible();
  await expect(second.locator('[data-task-id]')).toHaveCount(6);
  await expect(
    second.getByRole('button', { name: 'Private edited task', exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Private edited task', exact: true })
    .click();
  await page.getByRole('button', { name: 'Delete…', exact: true }).click();
  await page.getByRole('button', { name: 'Delete task', exact: true }).click();
  /* eslint-disable n/no-unsupported-features/node-builtins -- This callback runs in Chromium, not Node. */
  const storage = await page.evaluate(async () => ({
    local: Object.keys(window.localStorage),
    session: Object.keys(window.sessionStorage),
    databases: await window.indexedDB.databases(),
    caches: await window.caches.keys(),
    serviceWorkers: (await window.navigator.serviceWorker.getRegistrations())
      .length,
    executed: Boolean(globalThis.__skilsiExecuted),
    unsafeElements: window.document.querySelectorAll(
      '[data-open-task] img, .task-card script, .task-editor img',
    ).length,
  }));
  /* eslint-enable n/no-unsupported-features/node-builtins */
  const cookies = await context.cookies();
  expect(requests).toEqual([]);
  expect(contentLogs).toEqual([]);
  expect(storage).toEqual({
    local: [],
    session: [],
    databases: [],
    caches: [],
    serviceWorkers: 0,
    executed: false,
    unsafeElements: 0,
  });
  expect(cookies).toEqual([]);
  page.removeAllListeners('request');
  await page.reload();
  await expect(page.locator('[data-task-id]')).toHaveCount(6);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(
    page.getByText('Changes reset on reload.', { exact: true }),
  ).toBeVisible();
  await mkdir('docs/evidence', { recursive: true });
  await writeFile(
    'docs/evidence/privacy.json',
    JSON.stringify(
      {
        storage,
        cookies,
        postAssetRequests: requests,
        contentLogs,
        independentTab: 'seed unchanged',
        reload: 'six original tasks, blank query',
      },
      null,
      2,
    ),
  );
  await second.close();
});
