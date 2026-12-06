import Component from '@glimmer/component';
import { Enum } from '@real-enums/core';
import { machine } from '@switchyard-ts/ember';
import { TaskEditorMachine } from '../domain/task-editor';
import TaskStore from '../services/task-store';
import TaskEditor from '../components/task-editor';

export class EditorExample extends Enum {
  static Valid = EditorExample.of('valid');
  static Errors = EditorExample.of('errors');
  static Delete = EditorExample.of('delete');
}
export default class EditorPreview extends Component<{
  Args: { example: EditorExample };
}> {
  editor = machine(this, new TaskEditorMachine(new TaskStore()));
  constructor(
    ...args: ConstructorParameters<
      typeof Component<{ Args: { example: EditorExample } }>
    >
  ) {
    super(...args);
    this.editor.openTask('SK-1');
    EditorExample.match(this.args.example)
      .when([EditorExample.Valid], () => {})
      .when([EditorExample.Errors], () => {
        this.editor.draft!.title = '';
        this.editor.save();
      })
      .when([EditorExample.Delete], () => this.editor.requestDelete())
      .exhaustive();
  }
  get open() {
    return !this.editor.state.isClosed;
  }
  closed = () => {};
  <template>
    {{#if this.open}}
      <TaskEditor @editor={{this.editor}} @onClosed={{this.closed}} />
    {{else}}<p>The editor closed. Reload the story to start again.</p>{{/if}}
  </template>
}
