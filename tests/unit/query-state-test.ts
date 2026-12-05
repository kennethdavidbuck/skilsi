import { module, test } from 'qunit';
import { setupTest } from '../helpers';
import {
  Priority,
  TaskStatus,
  SortField,
  SortDirection,
} from 'skilsi/domain/task-values';

module('Shared query and table sorting', function (hooks) {
  setupTest(hooks);
  test('trimmed title/description search AND priority AND label are shared', function (assert) {
    const query = this.owner.lookup('service:query-state');
    const store = this.owner.lookup('service:task-store');
    query.search = '  FOCUS  ';
    query.priority = Priority.High;
    query.label = 'Accessibility';
    assert.deepEqual(
      query.filter(store.tasks).map((t) => t.id),
      ['SK-2'],
    );
    query.label = 'Design';
    assert.deepEqual(query.filter(store.tasks), []);
    query.clear();
    assert.strictEqual(query.filter(store.tasks).length, 6);
  });
  test('both sort directions keep absent dates last and never change board order', function (assert) {
    const query = this.owner.lookup('service:query-state');
    const store = this.owner.lookup('service:task-store');
    const before = JSON.stringify(store.tasks);
    for (const field of SortField.values as SortField[]) {
      query.sortField = field;
      for (const direction of SortDirection.values as SortDirection[]) {
        query.sortDirection = direction;
        const sorted = query.sort(store.tasks);
        assert.strictEqual(sorted.length, 6);
      }
    }
    query.sortField = SortField.Date;
    for (const direction of SortDirection.values as SortDirection[]) {
      query.sortDirection = direction;
      assert.deepEqual(
        query
          .sort(store.tasks)
          .slice(-2)
          .map((t) => t.id),
        ['SK-5', 'SK-6'],
      );
    }
    query.sortField = SortField.Status;
    query.sortDirection = SortDirection.Ascending;
    assert.strictEqual(query.sort(store.tasks)[0]!.status, TaskStatus.Backlog);
    assert.strictEqual(JSON.stringify(store.tasks), before);
  });
});
