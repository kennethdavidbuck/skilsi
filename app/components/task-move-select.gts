import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import { statuses, TaskStatus } from '../domain/task-values';
import type { Task } from '../domain/task';
import type TaskMoves from '../services/task-moves';

export default class TaskMoveSelect extends Component<{
  Args: { task: Task };
}> {
  @service declare 'task-moves': TaskMoves;
  statuses = statuses;
  eq = (a: TaskStatus, b: TaskStatus) => a === b;
  move = (event: Event) => {
    const select = event.target as HTMLSelectElement;
    const status = TaskStatus.valueFor(select.value);
    if (status) this['task-moves'].move(this.args.task.id, status);
    select.value = this.args.task.status.value;
  };
  <template>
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
  </template>
}
