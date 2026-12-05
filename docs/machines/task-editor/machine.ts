import { Machine, State, transition } from '@switchyard-ts/core';
import { is } from '@real-enums/core';

/** The private editor lifecycle; board statuses remain independent enum values. */
export class EditorState extends State {
  declare private readonly brand: never;
  /** No task draft exists. */
  static Closed = EditorState.of('closed');
  /** One private draft is editable. Invalid saves retain it. */
  static Editing = EditorState.of('editing');
  /** An existing task awaits a human delete decision. The draft remains intact. */
  static ConfirmDelete = EditorState.of('confirm-delete');
  @is() declare isClosed: boolean;
  @is() declare isEditing: boolean;
  @is() declare isConfirmDelete: boolean;
}

interface Inputs { valid(): boolean; accepted(): boolean; }

/** A design fixture for the authoritative PRD contract, with simulated store inputs. */
export class TaskEditorMachine extends Machine<EditorState> {
  static override strict = true;
  existing = false;
  constructor(private input: Inputs) { super(); }

  /** New task creates a private draft without a stored ID. */
  @transition({ from: EditorState.Closed, to: EditorState.Editing })
  openNew() { this.existing = false; }

  /** Open copies an existing task into an independent draft. */
  @transition({ from: EditorState.Closed, to: EditorState.Editing })
  openTask() { this.existing = true; }

  /** Invalid values and store rejection retain Editing; success queues one close event. */
  @transition({ from: EditorState.Editing })
  save() {
    if (!this.input.valid() || !this.input.accepted()) { this.emit(this.errorsShown); return; }
    this.emit(this.committed);
    this.saved();
  }

  /** A successful atomic commit releases the draft and restores focus. */
  @transition({ from: EditorState.Editing, to: EditorState.Closed })
  saved() {}

  /** Cancel, Escape and close discard every private change. */
  @transition({ from: EditorState.Editing, to: EditorState.Closed })
  cancel() { this.emit(this.discarded); }

  /** Only an existing task can request deletion. */
  @transition({ from: EditorState.Editing, to: EditorState.ConfirmDelete, guard: (m: TaskEditorMachine) => m.existing })
  requestDelete() {}

  /** Keep task and Escape return to the unchanged draft. */
  @transition({ from: EditorState.ConfirmDelete, to: EditorState.Editing })
  cancelDelete() {}

  /** The user confirms one removal and then the editor closes. */
  @transition({ from: EditorState.ConfirmDelete, to: EditorState.Closed })
  confirmDelete() { this.emit(this.removed); }

  /** Escape closes only the top editor layer. */
  escape() { if (this.state.isConfirmDelete) this.cancelDelete(); else if (this.state.isEditing) this.cancel(); }

  committed() {}
  errorsShown() {}
  discarded() {}
  removed() {}
}
