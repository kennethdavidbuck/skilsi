import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { FailureCode, statuses, TaskStatus } from '../domain/task-values';
import {
  copyTask,
  failure,
  type CommandResult,
  type Task,
  type TaskInput,
} from '../domain/task';
import { validateTask } from '../domain/validate-task';
import { seed } from '../domain/seed';

function freezeTask(task: Task): Task {
  return Object.freeze({
    ...task,
    labels: Object.freeze([...task.labels]),
    subtasks: Object.freeze(
      task.subtasks.map((item) => Object.freeze({ ...item })),
    ),
  });
}

export default class TaskStore extends Service {
  @tracked private collection: readonly Task[] = [];
  private nextId = 7;

  constructor(...args: ConstructorParameters<typeof Service>) {
    super(...args);
    this.publish(
      seed().map((task, index) => ({
        ...task,
        id: `SK-${index + 1}`,
        position: index,
      })),
    );
  }

  get tasks(): readonly Task[] {
    return this.collection;
  }
  find(id: string): Task | undefined {
    return this.collection.find((task) => task.id === id);
  }
  draft(id: string): TaskInput | undefined {
    const task = this.find(id);
    return task ? copyTask(task) : undefined;
  }

  create(raw: unknown): CommandResult {
    const result = validateTask(raw);
    if (!result.ok) return result;
    const id = `SK-${this.nextId}`;
    this.publish([...this.collection, { ...result.value, id, position: 0 }]);
    this.nextId++;
    return { ok: true, id };
  }

  update(id: string, raw: unknown): CommandResult {
    const original = this.find(id);
    if (!original) return failure(FailureCode.UnknownId);
    const result = validateTask(raw);
    if (!result.ok) return result;
    const replacement = { ...result.value, id, position: original.position };
    const tasks =
      original.status === replacement.status
        ? this.collection.map((task) => (task.id === id ? replacement : task))
        : [...this.collection.filter((task) => task.id !== id), replacement];
    this.publish(tasks);
    return { ok: true, id };
  }

  move(id: string, status: unknown, beforeId?: string): CommandResult {
    const original = this.find(id);
    if (!original) return failure(FailureCode.UnknownId);
    if (!(status instanceof TaskStatus) || !statuses.includes(status))
      return failure(FailureCode.InvalidEnum);
    if (beforeId !== undefined) {
      const anchor = this.find(beforeId);
      if (!anchor || anchor.status !== status || beforeId === id)
        return failure(FailureCode.InvalidAnchor);
    }
    const others = this.collection.filter((task) => task.id !== id);
    const index =
      beforeId === undefined
        ? others.length
        : others.findIndex((task) => task.id === beforeId);
    const next = [...others];
    next.splice(index, 0, { ...original, status });
    this.publish(next);
    return { ok: true, id };
  }

  remove(id: string): CommandResult {
    if (!this.find(id)) return failure(FailureCode.UnknownId);
    this.publish(this.collection.filter((task) => task.id !== id));
    return { ok: true, id };
  }

  private publish(tasks: readonly Task[]): void {
    this.collection = Object.freeze(
      statuses.flatMap((status) =>
        tasks
          .filter((task) => task.status === status)
          .map((task, position) => freezeTask({ ...task, position })),
      ),
    );
  }
}

declare module '@ember/service' {
  interface Registry {
    'task-store': TaskStore;
  }
}
