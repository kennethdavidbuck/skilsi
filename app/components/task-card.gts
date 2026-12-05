import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { service } from '@ember/service';
import type TaskMoves from '../services/task-moves';
import { statuses, TaskStatus } from '../domain/task-values';
import type { Task } from '../domain/task';

interface Signature {
  Args: { task: Task; onOpen?: (id: string) => void };
}
export default class TaskCard extends Component<Signature> {
  @service declare 'task-moves': TaskMoves;
  statuses = statuses;
  eq = (left: TaskStatus, right: TaskStatus) => left === right;
  get progress(): string {
    const items = this.args.task.subtasks;
    return `${items.filter((item) => item.complete).length}/${items.length}`;
  }
  open = () => this.args.onOpen?.(this.args.task.id);
  move = (event: Event) => {
    const select = event.target as HTMLSelectElement;
    const status = TaskStatus.valueFor(select.value);
    if (status) this['task-moves'].move(this.args.task.id, status);
    select.value = this.args.task.status.value;
  };

  <template>
    <article class="task-card" data-task-id={{@task.id}}>
      <span class="card-id">{{@task.id}}</span>
      <h3>
        {{#if @onOpen}}
          <button
            class="card-title"
            type="button"
            data-open-task={{@task.id}}
            {{on "click" this.open}}
          >{{@task.title}}</button>
        {{else}}
          {{@task.title}}
        {{/if}}
      </h3>
      <span class="badge">{{@task.priority.label}}</span>
      <div class="tags">{{#each @task.labels as |label|}}<span
            class="badge"
          >{{label}}</span>{{/each}}</div>
      <div class="card-footer"><span>{{@task.dueDate}}</span><span
          aria-label="Subtask progress"
        >{{this.progress}}</span></div>
      <label class="move-control">
        <span>Move <span class="sr-only">{{@task.id}}</span></span>
        <select {{on "change" this.move}}>
          {{#each this.statuses as |status|}}
            <option
              value={{status.value}}
              selected={{this.eq status @task.status}}
            >{{status.label}}</option>
          {{/each}}
        </select>
      </label>
    </article>
  </template>
}
