import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import { View, Priority, priorities } from '../domain/task-values';
import type QueryState from '../services/query-state';
import type TaskStore from '../services/task-store';

const eq = (a: unknown, b: unknown) => a === b;
export default class QueryToolbar extends Component {
  @service declare 'query-state': QueryState;
  @service declare 'task-store': TaskStore;
  priorities = priorities;
  get query() {
    return this['query-state'];
  }
  get labels() {
    const labels = new Map<string, string>();
    for (const task of this['task-store'].tasks) {
      for (const label of task.labels)
        if (!labels.has(label.toLowerCase()))
          labels.set(label.toLowerCase(), label);
    }
    return [...labels.values()].sort();
  }
  board = () => {
    this.query.view = View.Board;
  };
  table = () => {
    this.query.view = View.Table;
  };
  search = (event: Event) => {
    this.query.search = (event.target as HTMLInputElement).value;
  };
  priority = (event: Event) => {
    this.query.priority = Priority.valueFor(
      (event.target as HTMLSelectElement).value,
    );
  };
  label = (event: Event) => {
    this.query.label = (event.target as HTMLSelectElement).value;
  };

  <template>
    <div class="query-toolbar">
      <div class="view-switch" role="group" aria-label="Task view">
        <button
          type="button"
          aria-pressed={{if this.query.view.isBoard "true" "false"}}
          {{on "click" this.board}}
        >Board</button>
        <button
          type="button"
          aria-pressed={{if this.query.view.isTable "true" "false"}}
          {{on "click" this.table}}
        >Table</button>
      </div>
      <label class="search-field">Search tasks<input
          type="search"
          placeholder="Title or description…"
          value={{this.query.search}}
          {{on "input" this.search}}
        /></label>
      <label>Priority<select {{on "change" this.priority}}><option value="">All
            priorities</option>{{#each this.priorities as |priority|}}<option
              value={{priority.value}}
              selected={{eq priority this.query.priority}}
            >{{priority.label}}</option>{{/each}}</select></label>
      <label>Label<select {{on "change" this.label}}><option value="">All labels</option>{{#each
            this.labels
            as |label|
          }}<option
              value={{label}}
              selected={{eq label this.query.label}}
            >{{label}}</option>{{/each}}</select></label>
      {{#if this.query.active}}<button
          type="button"
          {{on "click" this.query.clear}}
        >Clear filters</button>{{/if}}
    </div>
  </template>
}
