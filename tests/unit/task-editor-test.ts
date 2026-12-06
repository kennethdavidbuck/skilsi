import { module, test } from 'qunit';
import { setupTest } from '../helpers';
import { TaskEditorMachine } from 'skilsi/domain/task-editor';

module('Task editor lifecycle', function (hooks) {
  setupTest(hooks);

  test('cancel discards nested changes; valid Save commits exactly once', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const editor = new TaskEditorMachine(store);
    const before = JSON.stringify(store.tasks);
    editor.openTask('SK-1');
    editor.draft!.subtasks[0]!.title = 'Private';
    editor.draft!.labelsText = 'Private';
    assert.strictEqual(JSON.stringify(store.tasks), before);
    editor.cancel();
    assert.true(editor.state.isClosed);
    assert.strictEqual(editor.draft, undefined);
    assert.strictEqual(JSON.stringify(store.tasks), before);
    editor.openTask('SK-1');
    editor.draft!.title = 'Saved title';
    editor.save();
    assert.true(editor.state.isClosed);
    assert.strictEqual(store.find('SK-1')!.title, 'Saved title');
    assert.throws(() => editor.save());
    assert.strictEqual(store.tasks.length, 6);
  });

  test('invalid Save and store rejection retain the same draft and state', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const editor = new TaskEditorMachine(store);
    editor.openTask('SK-1');
    const draft = editor.draft!;
    draft.title = ' ';
    editor.save();
    assert.true(editor.state.isEditing);
    assert.strictEqual(editor.draft, draft);
    assert.ok(editor.issues['title']);
    draft.title = 'Valid';
    store.remove('SK-1');
    editor.save();
    assert.true(editor.state.isEditing);
    assert.strictEqual(editor.draft, draft);
    assert.ok(editor.issues['']);
    editor.cancel();
  });

  test('new tasks cannot delete; confirmation can cancel then remove once', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const editor = new TaskEditorMachine(store);
    assert.throws(() => editor.requestDelete());
    editor.openNew();
    assert.false(editor.can.requestDelete);
    assert.throws(() => editor.requestDelete());
    assert.throws(() => editor.openTask('SK-1'));
    editor.cancel();
    editor.openTask('SK-1');
    editor.requestDelete();
    assert.true(editor.state.isConfirmDelete);
    assert.throws(() => editor.save());
    editor.cancelDelete();
    assert.true(editor.state.isEditing);
    editor.requestDelete();
    editor.confirmDelete();
    assert.true(editor.state.isClosed);
    assert.strictEqual(store.find('SK-1'), undefined);
    assert.throws(() => editor.confirmDelete());
    assert.strictEqual(store.tasks.length, 5);
  });
});
