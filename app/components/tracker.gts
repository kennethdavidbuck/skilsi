import Component from '@glimmer/component';
import { service } from '@ember/service';
import type TaskStore from '../services/task-store';
import type QueryState from '../services/query-state';
import { statuses, type TaskStatus } from '../domain/task-values';
import type { Task } from '../domain/task';

export default class Tracker extends Component {
  @service declare 'task-store': TaskStore;
  @service declare 'query-state': QueryState;
  statuses = statuses;
  lane = (status: TaskStatus) =>
    this['task-store'].tasks.filter((task) => task.status === status);
  progress = (task: Task) =>
    `${task.subtasks.filter((item) => item.complete).length}/${task.subtasks.length}`;

  <template>
    <header class="app-header">
      <span class="wordmark">skilsi<span aria-hidden="true">.</span></span>
      <p class="memory">Changes reset on reload.</p>
    </header>
    <main class="app-main">
      <h1 class="workspace-title">The first release</h1>
      <p class="project-note">Small steps. Shared direction.</p>
      <p>{{this.task-store.tasks.length}} tasks</p>
      <div
        class="board-scroll"
        role="region"
        aria-label="Project board"
        tabindex="0"
      >
        <div class="seed-board">
          {{#each this.statuses as |status|}}
            <section class="seed-lane {{status.className}}">
              <h2><span aria-hidden="true">{{status.icon}}</span>
                {{status.label}}</h2>
              {{#each (this.lane status) key="id" as |task|}}
                <article class="task-card" data-task-id={{task.id}}>
                  <span class="card-id">{{task.id}}</span>
                  <h3>{{task.title}}</h3>
                  <span class="badge">{{task.priority.label}}</span>
                  <div class="tags">{{#each task.labels as |label|}}<span
                        class="badge"
                      >{{label}}</span>{{/each}}</div>
                  <div class="card-footer"><span>{{task.dueDate}}</span><span
                      aria-label="Subtask progress"
                    >{{this.progress task}}</span></div>
                </article>
              {{/each}}
            </section>
          {{/each}}
        </div>
      </div>
    </main>
  </template>
}
