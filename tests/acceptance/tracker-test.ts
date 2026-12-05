import { module, test } from 'qunit';
import { visit } from '@ember/test-helpers';
import { ember } from '@harnessed-ts/ember';
import { setupApplicationTest } from '../helpers';
import { TrackerHarness } from '../harnesses/tracker';

module('Human cross-view acceptance (harnessed)', function (hooks) {
  setupApplicationTest(hooks);
  test('create, nested draft, enum controls, filter, table edit, move and delete', async function (assert) {
    const page = new TrackerHarness(ember());
    await visit('/');
    await page.button('+ New task').click();
    await page.textbox('Title').fill('Ship a useful first cut');
    await page
      .textbox('Description')
      .fill('Plain text, with <b>no markup</b>.');
    await page.textbox('Labels').fill('Quality, quality');
    await page.selectEditor('Priority', 'High');
    await page.selectEditor('Status', 'Ready');
    await page.button('Add subtask').click();
    await page.textbox('Subtask title').fill('Check the shared views');
    await page.button('Save task').click();
    await assert.harness(page.dialog).isAbsent();
    await page.search.fill('useful');
    await page.button('Table').click();
    await assert.harness(page.grid).isPresent();
    await page.button('Ship a useful first cut').click();
    assert.strictEqual(
      await page.textbox('Subtask title').inputValue(),
      'Check the shared views',
    );
    await page.textbox('Title').fill('Ship a useful second cut');
    await page.button('Save task').click();
    await page.move('SK-7', 'done');
    await page.button('Board').click();
    await assert.harness(page.button('Ship a useful second cut')).isPresent();
    await page.deleteTask('Ship a useful second cut');
    await page.button('Clear filters').first().click();
    await assert.harness(page.button('Ship a useful second cut')).isAbsent();
  });
  test('confirmed removal of every seed produces the distinct empty-project state', async function (assert) {
    const page = new TrackerHarness(ember());
    await visit('/');
    for (const title of [
      'Map the first release',
      'Document the reload reset',
      'Keep keyboard focus visible',
      'Polish the task editor',
      'Check small-screen layouts',
      'Choose the project colours',
    ])
      await page.deleteTask(title);
    await assert.harness(page.emptyProject).isPresent();
    await page.create('Start again');
    await assert.harness(page.emptyProject).isAbsent();
    await assert.harness(page.button('Start again')).isPresent();
  });
});
