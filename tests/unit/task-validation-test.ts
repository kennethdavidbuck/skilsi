import { module, test } from 'qunit';
import { setupTest } from '../helpers';
import { validateTask } from 'skilsi/domain/validate-task';

module('Task validation boundaries', function (hooks) {
  setupTest(hooks);
  test('accepts exact limits, leap days and normalizes without mutating input', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const draft = store.draft('SK-1')!;
    const raw = {
      ...draft,
      title: 'x'.repeat(160),
      description: 'x'.repeat(10000),
      labels: Array.from({ length: 10 }, (_, i) => String(i).padEnd(32, 'x')),
      dueDate: '2028-02-29',
      subtasks: Array.from({ length: 100 }, (_, i) => ({
        id: String(i),
        title: 'x'.repeat(160),
        complete: false,
      })),
    };
    const before = JSON.stringify(raw);
    assert.true(validateTask(raw).ok);
    assert.strictEqual(JSON.stringify(raw), before);
    assert.true(validateTask({ ...draft, dueDate: '' }).ok);
    assert.true(
      validateTask({ ...draft, title: '<img src=x onerror=alert(1)>' }).ok,
    );
  });
  test('rejects every malformed boundary and leaves canonical collection intact', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const draft = store.draft('SK-1')!;
    const before = JSON.stringify(store.tasks);
    const invalid = [
      null,
      {},
      { ...draft, title: '' },
      { ...draft, title: 'x'.repeat(161) },
      { ...draft, description: 'x'.repeat(10001) },
      { ...draft, labels: [''] },
      { ...draft, labels: ['x'.repeat(33)] },
      { ...draft, labels: Array.from({ length: 11 }, (_, i) => String(i)) },
      { ...draft, labels: [4] },
      { ...draft, status: {} },
      { ...draft, priority: 'high' },
      { ...draft, subtasks: [{ id: 'a', title: ' ', complete: false }] },
      { ...draft, subtasks: [{ id: 'a', title: 'ok', complete: 'true' }] },
      { ...draft, subtasks: [draft.subtasks[0], draft.subtasks[0]] },
      { ...draft, subtasks: Array(101).fill(draft.subtasks[0]) },
      ...[
        '2026-02-29',
        '2028-02-30',
        '2026-13-01',
        '2026-00-01',
        '2026-1-1',
        '2026-12-01T00:00:00Z',
      ].map((dueDate) => ({ ...draft, dueDate })),
    ];
    for (const raw of invalid) {
      assert.false(store.create(raw).ok);
      assert.strictEqual(JSON.stringify(store.tasks), before);
    }
  });
});
