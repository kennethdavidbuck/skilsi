import { tracked } from '@glimmer/tracking';
import { Machine, State, transition } from '@switchyard-ts/core';
import { is } from '@real-enums/core';
import { Priority, TaskStatus } from './task-values';
import { TaskDraft } from './task-draft';
import type { Issues } from './task';
import type TaskStore from '../services/task-store';

export class EditorState extends State {
  declare private readonly brand: never;
  static Closed = EditorState.of('closed');
  static Editing = EditorState.of('editing');
  static ConfirmDelete = EditorState.of('confirm-delete');
  @is() declare isClosed: boolean;
  @is() declare isEditing: boolean;
  @is() declare isConfirmDelete: boolean;
}

/** The sole lifecycle owner. Store commands validate before one atomic publication. */
export class TaskEditorMachine extends Machine<EditorState> {
  static override strict = true;
  @tracked draft?: TaskDraft;
  @tracked issues: Issues = {};
  @tracked id?: string;
  @tracked lastCommittedId?: string;

  constructor(private store: TaskStore) {
    super();
  }

  @transition({ from: EditorState.Closed, to: EditorState.Editing })
  openNew(status: TaskStatus = TaskStatus.Backlog) {
    this.id = undefined;
    this.issues = {};
    this.draft = TaskDraft.fromTask({
      title: '',
      description: '',
      status,
      priority: Priority.Medium,
      labels: [],
      subtasks: [],
    });
  }

  @transition({ from: EditorState.Closed, to: EditorState.Editing })
  openTask(id: string) {
    const task = this.store.draft(id);
    if (!task) throw new Error('Cannot open an unknown task');
    this.id = id;
    this.issues = {};
    this.draft = TaskDraft.fromTask(task);
  }

  @transition({ from: EditorState.Editing })
  save() {
    const raw = this.draft!.input();
    const result = this.id
      ? this.store.update(this.id, raw)
      : this.store.create(raw);
    if (!result.ok) {
      this.issues = Object.keys(result.issues).length
        ? result.issues
        : { '': 'The task could not be saved. Keep your draft or cancel.' };
      return;
    }
    this.lastCommittedId = result.id;
    this.saved();
  }

  @transition({ from: EditorState.Editing, to: EditorState.Closed })
  saved() {
    this.discard();
  }

  @transition({ from: EditorState.Editing, to: EditorState.Closed })
  cancel() {
    this.discard();
  }

  @transition({
    from: EditorState.Editing,
    to: EditorState.ConfirmDelete,
    guard: (editor: TaskEditorMachine) => editor.id !== undefined,
  })
  requestDelete() {}

  @transition({ from: EditorState.ConfirmDelete, to: EditorState.Editing })
  cancelDelete() {}

  @transition({ from: EditorState.ConfirmDelete })
  confirmDelete() {
    const result = this.store.remove(this.id!);
    if (!result.ok) {
      this.issues = {
        '': 'The task could not be removed. Keep the task to return to your draft.',
      };
      return;
    }
    this.removed();
  }

  @transition({ from: EditorState.ConfirmDelete, to: EditorState.Closed })
  removed() {
    this.discard();
  }

  private discard() {
    this.draft = undefined;
    this.issues = {};
    this.id = undefined;
  }
}
