import { module, test } from 'qunit';
import { setupTest } from '../helpers';
import TaskStore from 'skilsi/services/task-store';
import { TaskStatus, Priority } from 'skilsi/domain/task-values';

module('TaskStore command contract', function (hooks) {
  setupTest(hooks);

  test('seed and successful commands preserve unique IDs and consecutive lane positions', function (assert) {
    const store = this.owner.lookup('service:task-store');
    assert.strictEqual(store.tasks.length, 6);
    for (const status of TaskStatus.values as TaskStatus[]) {
      assert.true(store.tasks.some((task) => task.status === status));
    }
    const result = store.create({
      title: '  Fix focus  ',
      description: '',
      status: TaskStatus.Ready,
      priority: Priority.High,
      labels: ['Frontend', 'frontend', 'Quality'],
      subtasks: [],
    });
    assert.true(result.ok);
    if (!result.ok) throw new Error('Expected creation to succeed');
    const task = store.find(result.id)!;
    assert.strictEqual(task.title, 'Fix focus');
    assert.deepEqual(task.labels, ['Frontend', 'Quality']);
    assert.true(store.move(task.id, TaskStatus.Done).ok);
    assert.true(store.move(task.id, TaskStatus.Backlog).ok);
    assert.true(store.remove(task.id).ok);
    assert.strictEqual(store.tasks.length, 6);
    for (const status of TaskStatus.values as TaskStatus[]) {
      const lane = store.tasks.filter((item) => item.status === status);
      assert.deepEqual(
        lane.map((item) => item.position),
        lane.map((_, index) => index),
      );
    }
  });

  test('every rejected command leaves all scalar and nested values unchanged', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const snapshot = JSON.stringify(store.tasks);
    const draft = store.draft('SK-1')!;
    for (const result of [
      store.move('missing', TaskStatus.Done),
      store.move('SK-1', 'bad-status'),
      store.move('SK-1', TaskStatus.Done, 'SK-1'),
      store.move('SK-1', TaskStatus.Done, 'missing'),
      store.move('SK-1', TaskStatus.Done, 'SK-2'),
      store.update('missing', draft),
      store.update('SK-1', { ...draft, title: ' ' }),
      store.update('SK-1', { ...draft, dueDate: '2026-02-30' }),
      store.create({ ...draft, priority: 'wrong' }),
      store.remove('missing'),
    ]) {
      assert.false(result.ok);
      assert.strictEqual(JSON.stringify(store.tasks), snapshot);
    }
  });

  test('private nested drafts never change canonical values before a valid update', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const original = JSON.stringify(store.tasks);
    const draft = store.draft('SK-1')!;
    draft.labels.push('Private');
    draft.subtasks[0]!.title = 'Unsaved checklist';
    assert.strictEqual(JSON.stringify(store.tasks), original);
    assert.true(store.update('SK-1', draft).ok);
    draft.labels.push('Later');
    assert.false(store.find('SK-1')!.labels.includes('Later'));
    assert.strictEqual(
      new TaskStore().tasks[0]!.title,
      'Map the first release',
    );
  });
});
