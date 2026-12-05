import { fn } from '@ember/helper';
import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import { LatticeBoard } from '@ember-lattice/ember';
import boardSemantics from '../modifiers/board-semantics';
import TaskCard from './task-card';
import type TaskStore from '../services/task-store';
import type QueryState from '../services/query-state';
import type TaskMoves from '../services/task-moves';
import { statuses, type TaskStatus } from '../domain/task-values';
import type { Task } from '../domain/task';

interface Signature {
  Args: {
    items: readonly Task[];
    onOpen?: (id: string) => void;
    onNew?: (status: TaskStatus) => void;
  };
}
export default class TaskBoard extends Component<Signature> {
  @service declare 'task-store': TaskStore;
  @service declare 'query-state': QueryState;
  @service declare 'task-moves': TaskMoves;
  statuses = statuses;
  laneOf = (task: Task) => task.status;
  cardLabel = (task: Task) => task.title;
  add = (status: TaskStatus) => this.args.onNew?.(status);

  move = (task: Task, status: TaskStatus, index: number) => {
    const lane = this['task-store'].tasks.filter(
      (item) => item.status === status && item.id !== task.id,
    );
    const result = this['task-moves'].move(task.id, status, lane[index]?.id);
    return result.ok
      ? Promise.resolve()
      : Promise.reject(new Error('Move unavailable.'));
  };

  guardKeys = (event: KeyboardEvent) => {
    if (
      !this['query-state'].active ||
      !['ArrowUp', 'ArrowDown'].includes(event.key)
    )
      return;
    if (
      !(event.target instanceof HTMLElement) ||
      !event.target.hasAttribute('data-picked-up')
    )
      return;
    event.preventDefault();
    event.stopPropagation();
  };

  <template>
    {{#if this.query-state.active}}<p>Clear filters to reorder. Moves to another
        status append after all its tasks.</p>{{/if}}
    <p class="board-help" id="board-help">Focus a card. Space picks it up,
      arrows move it, Enter drops it, Escape cancels.</p>
    <div
      class="board-scroll"
      role="region"
      aria-label="Board scroll area"
      tabindex="0"
      {{on "keydown" this.guardKeys capture=true}}
    >
      <LatticeBoard
        @items={{@items}}
        @laneOf={{this.laneOf}}
        @cardLabel={{this.cardLabel}}
        @onMove={{this.move}}
        @label="Project board"
        @headingLevel={{2}}
        @estimateSize={{240}}
        aria-describedby="board-help"
        {{boardSemantics}}
        as |b|
      >
        {{#each this.statuses as |status|}}
          <b.Lane @key={{status}} @label={{status.label}}>
            <:header as |lane|>
              <span class={{status.className}}><span
                  aria-hidden="true"
                >{{status.icon}}</span>
                {{status.label}}
                <span class="lane-count">{{lane.count}}</span></span>
              {{#if @onNew}}<button
                  type="button"
                  aria-label="Add task to {{status.label}}"
                  {{on "click" (fn this.add status)}}
                >+</button>{{/if}}
            </:header>
          </b.Lane>
        {{/each}}
        <b.Card as |task|><TaskCard
            @task={{task}}
            @onOpen={{@onOpen}}
          /></b.Card>
      </LatticeBoard>
    </div>
    <p
      class="sr-only"
      role="status"
      data-test-move-announcement
    >{{this.task-moves.message}}</p>
  </template>
}
