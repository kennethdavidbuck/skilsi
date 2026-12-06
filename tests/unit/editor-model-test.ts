import { module, test } from 'qunit';
import { setupMachineAssertions, coverage } from '@switchyard-ts/test';
import { setupTest } from '../helpers';
import { TaskEditorMachine, EditorState } from 'skilsi/domain/task-editor';

module('Editor transition model', function (hooks) {
  setupTest(hooks);
  test('executes every transition in the strict editor graph', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const editor = new TaskEditorMachine(store);
    const model = coverage(TaskEditorMachine);
    const unsubscribe = model.track(editor);
    const machineAssert = setupMachineAssertions(assert);
    editor.openNew();
    editor.draft!.title = 'New from model';
    editor.save();
    machineAssert.machineIn(editor, EditorState.Closed);
    editor.openNew();
    editor.cancel();
    editor.openTask('SK-1');
    editor.requestDelete();
    editor.cancelDelete();
    machineAssert.machineIn(editor, EditorState.Editing);
    editor.requestDelete();
    editor.confirmDelete();
    machineAssert.machineIn(editor, EditorState.Closed);
    unsubscribe();
    assert.deepEqual(model.report().states.missing, []);
    assert.deepEqual(model.report().transitions.missing, []);
  });
  test('unavailable events reject without changing state, draft or stored values', function (assert) {
    const store = this.owner.lookup('service:task-store');
    const editor = new TaskEditorMachine(store);
    const before = JSON.stringify(store.tasks);
    for (const event of [
      () => editor.save(),
      () => editor.cancel(),
      () => editor.requestDelete(),
      () => editor.cancelDelete(),
      () => editor.confirmDelete(),
    ])
      assert.throws(event);
    assert.true(editor.state.isClosed);
    editor.openNew();
    const draft = editor.draft;
    for (const event of [
      () => editor.openNew(),
      () => editor.openTask('SK-1'),
      () => editor.requestDelete(),
      () => editor.cancelDelete(),
      () => editor.confirmDelete(),
    ])
      assert.throws(event);
    assert.strictEqual(editor.draft, draft);
    editor.cancel();
    editor.openTask('SK-1');
    editor.requestDelete();
    for (const event of [
      () => editor.openNew(),
      () => editor.openTask('SK-2'),
      () => editor.save(),
      () => editor.cancel(),
      () => editor.requestDelete(),
    ])
      assert.throws(event);
    assert.true(editor.state.isConfirmDelete);
    assert.strictEqual(JSON.stringify(store.tasks), before);
    editor.cancelDelete();
    editor.cancel();
  });
});
