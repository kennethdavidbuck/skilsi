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
  const measure = async (selector, values, event, verify) => {
    const samples = [];
    for (let index = 0; index < 35; index++) {
      const sample = await page.evaluate(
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
          const duration = performance.now() - start;
          const rendered =
            target
              .closest('[data-row-id]')
              ?.querySelector(
                '[data-column-id="status"] span[class^="status-"]',
              )?.textContent ??
            document.querySelector('.result-count')?.textContent;
          return { duration, rendered: rendered?.replace(/\s+/g, ' ').trim() };
        },
        { selector, value: values[index % values.length], event },
      );
      verify(values[index % values.length], sample.rendered);
      if (index >= 5) samples.push(sample.duration);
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
    (value, rendered) =>
      expect(rendered).toBe(
        (value === 'group 1' ? 100 : 500) + ' of 500 tasks',
      ),
  );
  await page.getByRole('searchbox').fill('');
  const filter = await measure(
    '.query-toolbar select',
    ['high', 'low'],
    'change',
    (value, rendered) =>
      expect(rendered).toBe((value === 'high' ? 167 : 166) + ' of 500 tasks'),
  );
  await page
    .getByRole('combobox', { name: 'Priority', exact: true })
    .selectOption('');
  await page.getByRole('button', { name: 'Table', exact: true }).click();
  const selector = '.task-grid [data-row-id="SK-100"] select';
  await expect(page.locator(selector)).toHaveCount(1);
  const move = await measure(
    selector,
    ['ready', 'backlog'],
    'change',
    (value, rendered) =>
      expect(rendered).toBe(value === 'ready' ? 'Ready' : 'Backlog'),
  );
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
      'Monotonic performance.now from native input/change event dispatch through two requestAnimationFrame callbacks (a painted frame between them). Search/filter on board; moves through the real table status control. Every sample captures the rendered count/status synchronously at the frame boundary and asserts that snapshot without retry. No CPU throttling.',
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
