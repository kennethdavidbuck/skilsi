/* global document, HTMLInputElement, HTMLSelectElement, requestAnimationFrame */
import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';

test('500 tasks: 5 warmups and 30 input-to-painted-frame samples each', async ({
  page,
  browser,
}) => {
  page.on('pageerror', (error) => console.error(error.stack));
  await page.goto('/benchmark/');
  await expect(page.locator('html')).toHaveAttribute(
    'data-fixture-ready',
    'true',
  );
  await expect(
    page.getByText('500 of 500 tasks', { exact: true }),
  ).toBeVisible();
  const measure = async (selector, values, event) => {
    const samples = [];
    for (let index = 0; index < 35; index++) {
      const duration = await page.evaluate(
        async ({ selector, value, event }) => {
          const target = document.querySelector(selector);
          if (!(
            target instanceof HTMLInputElement ||
            target instanceof HTMLSelectElement
          ))
            throw new Error('Missing measurement control');
          const start = performance.now();
          target.value = value;
          target.dispatchEvent(new Event(event, { bubbles: true }));
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
          return performance.now() - start;
        },
        { selector, value: values[index % values.length], event },
      );
      if (index >= 5) samples.push(duration);
    }
    return {
      rawMs: samples,
      p95Ms: [...samples].sort((a, b) => a - b)[
        Math.ceil(samples.length * 0.95) - 1
      ],
    };
  };
  const search = await measure(
    'input[type="search"]',
    ['group 1', 'fixture'],
    'input',
  );
  await page.getByRole('searchbox').fill('');
  const filter = await measure(
    '.query-toolbar select',
    ['high', 'low'],
    'change',
  );
  await page
    .getByRole('combobox', { name: 'Priority', exact: true })
    .selectOption('');
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  const selector = '.task-grid [data-row-id="SK-100"] select';
  await expect(page.locator(selector)).toHaveCount(1);
  const move = await measure(selector, ['ready', 'backlog'], 'change');
  const report = {
    at: new Date().toISOString(),
    mode: 'Vite production benchmark build',
    browser: browser.version(),
    viewport: page.viewportSize(),
    machine: {
      platform: os.platform(),
      release: os.release(),
      arch: os.arch(),
      cpu: os.cpus()[0]?.model,
      cores: os.cpus().length,
      memoryBytes: os.totalmem(),
    },
    fixture: {
      tasks: 500,
      subtasksPerTask: 10,
      warmupsPerCategory: 5,
      samplesPerCategory: 30,
    },
    method:
      'Monotonic performance.now from native input/change event dispatch through two requestAnimationFrame callbacks (a painted frame between them). Search/filter on board; moves through the real table status control. No CPU throttling.',
    search,
    filter,
    move,
  };
  await mkdir('docs/evidence', { recursive: true });
  await writeFile(
    'docs/evidence/performance.json',
    JSON.stringify(report, null, 2),
  );
  console.log(
    JSON.stringify({
      search: search.p95Ms,
      filter: filter.p95Ms,
      move: move.p95Ms,
    }),
  );
  for (const result of [search, filter, move])
    expect(result.p95Ms).toBeLessThanOrEqual(200);
});
