import Component from '@glimmer/component';
import { service } from '@ember/service';
import QueryToolbar from './query-toolbar';
import TaskTable from './task-table';
import TaskBoard from './task-board';
import TaskEditor from './task-editor';
import { machine } from '@switchyard-ts/ember';
import { TaskEditorMachine } from '../domain/task-editor';
import { TaskStatus } from '../domain/task-values';
import { on } from '@ember/modifier';
import { focusTask } from '../utils/focus-task';
import type TaskStore from '../services/task-store';
import type QueryState from '../services/query-state';

export default class Tracker extends Component {
  @service declare 'task-store': TaskStore;
  @service declare 'query-state': QueryState;

  get emptyProject() {
    return this['task-store'].tasks.length === 0;
  }
  get visibleTasks() {
    return this['query-state'].filter(this['task-store'].tasks);
  }
  editor = machine(this, new TaskEditorMachine(this['task-store']));
  origin?: HTMLElement;
  openTask = (id: string) => {
    this.origin = document.activeElement as HTMLElement;
    this.editor.openTask(id);
  };
  openNew = (status: TaskStatus = TaskStatus.Backlog) => {
    this.origin = document.activeElement as HTMLElement;
    this.editor.openNew(status);
  };
  newTask = () => this.openNew();
  closed = (id?: string) => {
    if (id) focusTask(id);
    else
      requestAnimationFrame(() => {
        if (this.origin?.isConnected) this.origin.focus();
        else document.querySelector<HTMLElement>('[data-new-task]')?.focus();
      });
  };

  <template>
    <header class="app-header">
      <span class="wordmark">skilsi<span aria-hidden="true">.</span></span>
      <p class="memory">Changes reset on reload.</p>
    </header>
    <main class="app-main">
      <h1 class="workspace-title">The first release</h1>
      <p class="project-note">Small steps. Shared direction.</p>
      <button
        type="button"
        class="primary-button"
        data-new-task
        {{on "click" this.newTask}}
      >+ New task</button>
      <QueryToolbar />
      <p class="result-count" role="status">{{this.visibleTasks.length}}
        of
        {{this.task-store.tasks.length}}
        tasks</p>
      {{#if this.emptyProject}}
        <div class="empty-state"><h2>Your project starts here</h2><p>Create your
            first task to begin.</p></div>
      {{else if this.visibleTasks.length}}
        {{#if this.query-state.view.isBoard}}
          <TaskBoard
            @items={{this.visibleTasks}}
            @onOpen={{this.openTask}}
            @onNew={{this.openNew}}
          />
        {{else}}
          <TaskTable @items={{this.visibleTasks}} @onOpen={{this.openTask}} />
        {{/if}}
      {{else}}
        <div class="empty-state"><h2>No matching tasks</h2><p>Try a different
            search or clear your filters.</p><button
            type="button"
            {{on "click" this.query-state.clear}}
          >Clear filters</button></div>
      {{/if}}
      {{#unless this.editor.state.isClosed}}
        <TaskEditor @editor={{this.editor}} @onClosed={{this.closed}} />
      {{/unless}}
    </main>
  </template>
}
