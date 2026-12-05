import { module, test } from 'qunit';
import { render } from '@ember/test-helpers';
import { ember } from '@harnessed-ts/ember';
import { setupRenderingTest } from '../helpers';
import { TrackerHarness } from '../harnesses/tracker';
import { template as projectStory } from 'skilsi/stories/project.story';

module('Workshop acceptance (harnessed)', function (hooks) {
  setupRenderingTest(hooks);
  test('the main Jig story uses the same human operation vocabulary', async function (assert) {
    await render(projectStory);
    const page = new TrackerHarness(ember());
    await page.create('Review the real story');
    await page.button('Table').click();
    await assert.harness(page.grid).isPresent();
    await page.button('Review the real story').click();
    await page.textbox('Title').fill('Discard this story draft');
    await page.button('Cancel').click();
    await assert.harness(page.button('Review the real story')).isPresent();
    await assert.harness(page.button('Discard this story draft')).isAbsent();
  });
});
