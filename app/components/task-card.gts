import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import TaskMoveSelect from './task-move-select';
import type { Task } from '../domain/task';

interface Signature {
  Args: { task: Task; onOpen?: (id: string) => void };
}
export default class TaskCard extends Component<Signature> {
  get progress(): string {
    const items = this.args.task.subtasks;
    return `${items.filter((item) => item.complete).length}/${items.length}`;
  }
  open = () => this.args.onOpen?.(this.args.task.id);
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
      <TaskMoveSelect @task={{@task}} />
    </article>
  </template>
}
