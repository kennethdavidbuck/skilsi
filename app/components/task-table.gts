import StatusIcon from './status-icon';
import Component from '@glimmer/component';
import { service } from '@ember/service';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import { LatticeGrid } from '@ember-lattice/ember';
import { SortField, SortDirection } from '../domain/task-values';
import type QueryState from '../services/query-state';
import type TaskMoves from '../services/task-moves';
import type { Task } from '../domain/task';
import TaskMoveSelect from './task-move-select';

const eq = (a: unknown, b: unknown) => a === b;
export default class TaskTable extends Component<{
  Args: { items: readonly Task[]; onOpen: (id: string) => void };
}> {
  @service declare 'query-state': QueryState;
  @service declare 'task-moves': TaskMoves;
  fields = SortField.values;
  directions = SortDirection.values;
  get query() {
    return this['query-state'];
  }
  get rows() {
    return this.query.sort(this.args.items);
  }
  progress = (task: Task) =>
    task.subtasks.filter((item) => item.complete).length +
    '/' +
    task.subtasks.length;
  rowId = (task: Task) => task.id;
  sort = (event: Event) => {
    const field = SortField.valueFor((event.target as HTMLSelectElement).value);
    if (field) this.query.sortField = field;
  };
  direction = (event: Event) => {
    const direction = SortDirection.valueFor(
      (event.target as HTMLSelectElement).value,
    );
    if (direction) this.query.sortDirection = direction;
  };

  <template>
    <div class="table-sort">
      <label>Sort by<select {{on "change" this.sort}}>{{#each
            this.fields
            as |field|
          }}<option
              value={{field.value}}
              selected={{eq field this.query.sortField}}
            >{{field.label}}</option>{{/each}}</select></label>
      <label>Direction<select {{on "change" this.direction}}>{{#each
            this.directions
            as |direction|
          }}<option
              value={{direction.value}}
              selected={{eq direction this.query.sortDirection}}
            >{{direction.label}}</option>{{/each}}</select></label>
    </div>
    <div class="table-scroll">
      <LatticeGrid
        @data={{this.rows}}
        @getRowId={{this.rowId}}
        @label="Project tasks"
        @rowHeight={{88}}
        class="task-grid"
        as |g|
      >
        <g.Column @id="id" @label="ID" @size={{90}} />
        <g.Column @id="title" @label="Title" @size={{320}}>
          <:cell as |cell|><button
              type="button"
              class="card-title"
              data-open-task={{cell.data.id}}
              {{on "click" (fn @onOpen cell.data.id)}}
            >{{cell.data.title}}</button></:cell>
        </g.Column>
        <g.Column @id="status" @label="Status" @size={{220}}>
          <:cell as |cell|><span
              class={{cell.data.status.className}}
            ><StatusIcon @status={{cell.data.status}} />
              {{cell.data.status.label}}</span><TaskMoveSelect
              @task={{cell.data}}
            /></:cell>
        </g.Column>
        <g.Column @id="priority" @label="Priority" @size={{110}}>
          <:cell as |cell|>{{cell.data.priority.label}}</:cell>
        </g.Column>
        <g.Column @id="labels" @label="Labels" @size={{200}}>
          <:cell as |cell|>{{#each cell.data.labels as |label|}}<span
                class="badge"
              >{{label}}</span>{{/each}}</:cell>
        </g.Column>
        <g.Column @id="dueDate" @label="Due date" @size={{130}} />
        <g.Column @id="progress" @label="Subtasks" @size={{110}}>
          <:cell as |cell|><span aria-label="Subtask progress">{{this.progress
                cell.data
              }}</span></:cell>
        </g.Column>
      </LatticeGrid>
    </div>
    <p class="sr-only" role="status">{{this.task-moves.message}}</p>
  </template>
}
