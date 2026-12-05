import Component from '@glimmer/component';
import { service } from '@ember/service';
import TaskBoard from './task-board';
import type TaskStore from '../services/task-store';
import type QueryState from '../services/query-state';

export default class Tracker extends Component {
  @service declare 'task-store': TaskStore;
  @service declare 'query-state': QueryState;

  <template>
    <header class="app-header">
      <span class="wordmark">skilsi<span aria-hidden="true">.</span></span>
      <p class="memory">Changes reset on reload.</p>
    </header>
    <main class="app-main">
      <h1 class="workspace-title">The first release</h1>
      <p class="project-note">Small steps. Shared direction.</p>
      <p>{{this.task-store.tasks.length}} tasks</p>
      <TaskBoard @items={{this.task-store.tasks}} />
    </main>
  </template>
}
