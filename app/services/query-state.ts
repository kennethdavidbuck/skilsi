import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import {
  View,
  SortField,
  SortDirection,
  type Priority,
} from '../domain/task-values';
import type { Task } from '../domain/task';

function compareText(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export default class QueryState extends Service {
  @tracked view: View = View.Board;
  @tracked search = '';
  @tracked priority: Priority | undefined;
  @tracked label = '';
  @tracked sortField: SortField = SortField.Id;
  @tracked sortDirection: SortDirection = SortDirection.Ascending;

  get active(): boolean {
    return Boolean(this.search.trim() || this.priority || this.label);
  }
  clear = (): void => {
    this.search = '';
    this.priority = undefined;
    this.label = '';
  };
  filter(tasks: readonly Task[]): Task[] {
    const needle = this.search.trim().toLocaleLowerCase('en');
    return tasks.filter(
      (task) =>
        (!needle ||
          (task.title + '\n' + task.description)
            .toLocaleLowerCase('en')
            .includes(needle)) &&
        (!this.priority || task.priority === this.priority) &&
        (!this.label ||
          task.labels.some(
            (label) =>
              label.toLocaleLowerCase('en') ===
              this.label.toLocaleLowerCase('en'),
          )),
    );
  }
  sort(tasks: readonly Task[]): Task[] {
    return [...tasks].sort((a, b) => this.compare(a, b));
  }
  private compare(a: Task, b: Task): number {
    const field = this.sortField;
    if (field === SortField.Date && (!a.dueDate || !b.dueDate)) {
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return compareText(a.id, b.id);
    }
    const order = SortField.match(field)
      .when([SortField.Id], () => compareText(a.id, b.id))
      .when([SortField.Title], () =>
        compareText(
          a.title.toLocaleLowerCase('en'),
          b.title.toLocaleLowerCase('en'),
        ),
      )
      .when([SortField.Priority], () => a.priority.order - b.priority.order)
      .when([SortField.Status], () => a.status.order - b.status.order)
      .when([SortField.Date], () => compareText(a.dueDate!, b.dueDate!))
      .exhaustive();
    return order * this.sortDirection.multiplier || compareText(a.id, b.id);
  }
}

declare module '@ember/service' {
  interface Registry {
    'query-state': QueryState;
  }
}
