import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import { Form } from '@ember-formwright/ember';
import { Button, Dialog } from '@ember-joinery/ember';
import { setupJoineryForms } from '@ember-joinery/formwright';
import { enumOptions } from '@ember-formwright/real-enums';
import { TaskStatus, Priority } from '../domain/task-values';
import { titleIssue, validateTask } from '../domain/validate-task';
import { limits } from '../domain/task';
import type { TaskDraft, SubtaskDraft } from '../domain/task-draft';
import type { TaskEditorMachine } from '../domain/task-editor';

setupJoineryForms();
const gte = (value: number, limit: number) => value >= limit;

interface Signature {
  Args: {
    editor: TaskEditorMachine;
    onClosed: (id?: string, created?: boolean) => void;
  };
}

export default class TaskEditor extends Component<Signature> {
  @tracked version = 0;
  nextSubtask = 1;
  draft = this.args.editor.draft!;
  statuses = enumOptions(TaskStatus);
  priorities = enumOptions(Priority);
  limits = limits;
  labelsHint = `Separate labels with commas. Up to ${limits.labels} labels, ${limits.label} characters each.`;
  get editor() {
    return this.args.editor;
  }
  get subtasks() {
    void this.version;
    return this.editor.draft?.subtasks ?? [];
  }
  get canDelete() {
    return this.editor.can.requestDelete;
  }
  get issues() {
    return Object.values(this.editor.issues);
  }

  validate = (draft: TaskDraft) => {
    const result = validateTask(draft.input());
    if (result.ok) return {};
    return Object.fromEntries(
      Object.entries(result.issues)
        .filter(([path]) => !path.startsWith('subtasks.'))
        .map(([path, issue]) => [
          path === 'labels' ? 'labelsText' : path,
          [issue],
        ]),
    );
  };
  validateSubtask = (subtask: SubtaskDraft) => {
    const issue = titleIssue(subtask.title);
    return issue ? { title: [issue] } : {};
  };
  invalid = () => this.editor.save();
  save = () => {
    const created = !this.editor.id;
    this.editor.save();
    if (this.editor.state.isClosed)
      this.args.onClosed(this.editor.lastCommittedId, created);
  };
  cancel = () => {
    this.editor.cancel();
    this.args.onClosed();
  };
  requestDelete = () => this.editor.requestDelete();
  keep = () => this.editor.cancelDelete();
  remove = () => {
    this.editor.confirmDelete();
    if (this.editor.state.isClosed) this.args.onClosed();
  };
  openChange = (open: boolean) => {
    if (open) return;
    if (this.editor.state.isConfirmDelete) this.keep();
    else if (this.editor.state.isEditing) this.cancel();
  };
  preventFocus = (event: Event) => event.preventDefault();
  addSubtask = () => {
    const draft = this.editor.draft!;
    let id = 'sub-' + this.nextSubtask++;
    while (draft.subtasks.some((item) => item.id === id))
      id = 'sub-' + this.nextSubtask++;
    draft.subtasks.add({ id, title: '', complete: false });
    this.version++;
  };
  removeSubtask = (item: SubtaskDraft) => {
    this.editor.draft!.subtasks.remove(item);
    this.version++;
  };

  <template>
    <Dialog
      @name="task-editor"
      @open={{true}}
      @onOpenChange={{this.openChange}}
      as |d|
    >
      <d.Content
        class="task-editor"
        @showCloseButton={{false}}
        @onCloseAutoFocus={{this.preventFocus}}
      >
        <d.Header>
          <d.Title>{{if
              this.editor.state.isConfirmDelete
              "Delete this task?"
              (if this.editor.id "Edit task" "New task")
            }}</d.Title>
          <d.Description>{{if
              this.editor.state.isConfirmDelete
              "This removes the task and its subtasks for this session."
              "Save your changes or cancel to discard them."
            }}</d.Description>
        </d.Header>
        {{#if this.editor.state.isConfirmDelete}}
          <p>Delete “{{this.editor.draft.title}}”?</p>
          {{#each this.issues as |issue|}}<p role="alert">{{issue}}</p>{{/each}}
          <d.Footer>
            <Button
              type="button"
              @variant="outline"
              {{on "click" this.keep}}
            >Keep task</Button>
            <Button
              type="button"
              @variant="destructive"
              {{on "click" this.remove}}
            >Delete task</Button>
          </d.Footer>
        {{else if this.editor.draft}}
          <Form
            @model={{this.draft}}
            @name="task-editor"
            @validator={{this.validate}}
            @onSubmit={{this.save}}
            @didNotSubmit={{this.invalid}}
            @resetOnDestroy={{false}}
            as |f|
          >
            <f.Field
              @for="title"
              @label="Title"
              @required={{true}}
              @maxLength={{this.limits.title}}
            />
            <f.Field
              @for="description"
              @label="Description"
              @control="textarea"
              @maxLength={{this.limits.description}}
            />
            <div class="field-pair">
              <f.Field
                @for="statusKey"
                @label="Status"
                @control="select"
                @options={{this.statuses}}
                @optionKey="value"
                @optionLabel="label"
                @storeKey={{true}}
              />
              <f.Field
                @for="priorityKey"
                @label="Priority"
                @control="select"
                @options={{this.priorities}}
                @optionKey="value"
                @optionLabel="label"
                @storeKey={{true}}
              />
            </div>
            <f.Field @for="dueDate" @label="Due date" @control="date" />
            <f.Field
              @for="labelsText"
              @label="Labels"
              @hint={{this.labelsHint}}
            />
            <fieldset class="subtask-editor">
              <legend>Subtasks ({{this.subtasks.length}}/{{this.limits.subtasks}})</legend>
              {{#each this.subtasks key="id" as |subtask index|}}
                <div class="subtask-row">
                  <f.Form
                    @model={{subtask}}
                    @validator={{this.validateSubtask}}
                    @resetOnDestroy={{false}}
                    @legend="Subtask"
                    as |s|
                  >
                    <s.Field
                      @for="title"
                      @label="Subtask title"
                      @maxLength={{this.limits.title}}
                    />
                    <s.Field
                      @for="complete"
                      @label="Complete"
                      @control="checkbox"
                    />
                  </f.Form>
                  <Button
                    type="button"
                    @variant="ghost"
                    aria-label="Remove subtask {{index}}"
                    {{on "click" (fn this.removeSubtask subtask)}}
                  >Remove</Button>
                </div>
              {{/each}}
              <Button
                type="button"
                @variant="outline"
                disabled={{gte this.subtasks.length this.limits.subtasks}}
                {{on "click" this.addSubtask}}
              >Add subtask</Button>
            </fieldset>
            {{#each this.issues as |issue|}}<p
                class="field-error"
                role="alert"
              >{{issue}}</p>{{/each}}
            <d.Footer>
              {{#if this.canDelete}}<Button
                  type="button"
                  @variant="ghost"
                  {{on "click" this.requestDelete}}
                >Delete…</Button>{{/if}}
              <Button
                type="button"
                @variant="outline"
                {{on "click" this.cancel}}
              >Cancel</Button>
              <f.Submit>Save task</f.Submit>
            </d.Footer>
          </Form>
        {{/if}}
      </d.Content>
    </Dialog>
  </template>
}
