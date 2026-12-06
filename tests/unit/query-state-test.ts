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
  test('default ID order, exact sort orders, ties and priority edits', function (assert) {
    const query = this.owner.lookup('service:query-state');
    const store = this.owner.lookup('service:task-store');
    const ids = () => query.sort(store.tasks).map((task) => task.id);
    assert.deepEqual(ids(), ['SK-1', 'SK-2', 'SK-3', 'SK-4', 'SK-5', 'SK-6']);
    const cases = [
      [SortField.Title, ['SK-4', 'SK-5', 'SK-6', 'SK-2', 'SK-1', 'SK-3']],
      [SortField.Priority, ['SK-2', 'SK-3', 'SK-1', 'SK-4', 'SK-5', 'SK-6']],
      [SortField.Status, ['SK-1', 'SK-6', 'SK-2', 'SK-3', 'SK-4', 'SK-5']],
    ] as const;
    for (const [field, expected] of cases) {
      query.sortField = field;
      query.sortDirection = SortDirection.Ascending;
      assert.deepEqual(ids(), [...expected]);
    }
    const descending = [
      [SortField.Title, ['SK-3', 'SK-1', 'SK-2', 'SK-6', 'SK-5', 'SK-4']],
      [SortField.Priority, ['SK-5', 'SK-6', 'SK-1', 'SK-4', 'SK-2', 'SK-3']],
      [SortField.Status, ['SK-5', 'SK-4', 'SK-3', 'SK-2', 'SK-1', 'SK-6']],
      [SortField.Date, ['SK-4', 'SK-3', 'SK-2', 'SK-1', 'SK-5', 'SK-6']],
    ] as const;
    for (const [field, expected] of descending) {
      query.sortField = field;
      query.sortDirection = SortDirection.Descending;
      assert.deepEqual(ids(), [...expected]);
    }
    const equal = ['Z', 'A', 'M'].map((id) => ({ ...store.tasks[0]!, id }));
    for (const [field] of cases) {
      query.sortField = field;
      for (const direction of SortDirection.values as SortDirection[]) {
        query.sortDirection = direction;
        assert.deepEqual(
          query.sort(equal).map((task) => task.id),
          ['A', 'M', 'Z'],
        );
      }
    }
    const order = store.tasks.map((task) => task.id);
    query.sortField = SortField.Priority;
    query.sortDirection = SortDirection.Ascending;
    const draft = store.draft('SK-1')!;
    assert.true(store.update('SK-1', { ...draft, priority: Priority.High }).ok);
    assert.deepEqual(ids().slice(0, 3), ['SK-1', 'SK-2', 'SK-3']);
    assert.deepEqual(
      store.tasks.map((task) => task.id),
      order,
    );
  });
});
