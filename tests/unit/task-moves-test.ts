import { module, test } from 'qunit';
import { setupTest } from '../helpers';
import { TaskStatus } from 'skilsi/domain/task-values';

module('Shared move policy', function (hooks) {
  setupTest(hooks);

  test('filtered moves append after hidden destination tasks and reject same-lane reorder', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const moves = this.owner.lookup('service:task-moves');
    const query = this.owner.lookup('service:query-state');
    query.search = 'Map';
    assert.true(moves.move('SK-1', TaskStatus.InProgress, 'SK-3').ok);
    assert.deepEqual(
      store.tasks
        .filter((task) => task.status === TaskStatus.InProgress)
        .map((task) => task.id),
      ['SK-3', 'SK-1'],
    );
    const snapshot = JSON.stringify(store.tasks);
    assert.false(moves.move('SK-1', TaskStatus.InProgress, 'SK-3').ok);
    assert.strictEqual(JSON.stringify(store.tasks), snapshot);
    query.clear();
    assert.true(moves.move('SK-1', TaskStatus.InProgress, 'SK-3').ok);
    assert.deepEqual(
      store.tasks
        .filter((task) => task.status === TaskStatus.InProgress)
        .map((task) => task.id),
      ['SK-1', 'SK-3'],
    );
  });
});
