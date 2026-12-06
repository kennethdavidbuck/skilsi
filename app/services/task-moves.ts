import Service, { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import type TaskStore from './task-store';
import type QueryState from './query-state';
import { FailureCode, type TaskStatus } from '../domain/task-values';
import { failure, type CommandResult } from '../domain/task';
import { focusTask } from '../utils/focus-task';

export default class TaskMoves extends Service {
  @service declare 'task-store': TaskStore;
  @service declare 'query-state': QueryState;
  @tracked message = '';

  move(id: string, status: TaskStatus, beforeId?: string): CommandResult {
    const task = this['task-store'].find(id);
    const filtered = this['query-state'].active;
    if (filtered && task?.status === status) {
      this.message = 'Clear filters to reorder tasks.';
      return failure(FailureCode.InvalidAnchor);
    }
    const result = this['task-store'].move(
      id,
      status,
      filtered ? undefined : beforeId,
    );
    if (!result.ok) {
      this.message = 'The task could not move.';
      return result;
    }
    const moved = this['task-store'].find(id)!;
    this.message = `${moved.id} moved to ${status.label}, position ${moved.position + 1}.`;
    focusTask(id);
    return result;
  }
}
declare module '@ember/service' {
  interface Registry {
    'task-moves': TaskMoves;
  }
}
