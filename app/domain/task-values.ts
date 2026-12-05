import { Enum, is } from '@real-enums/core';

export class TaskStatus extends Enum {
  static Backlog = TaskStatus.of('backlog');
  static Ready = TaskStatus.of('ready');
  static InProgress = TaskStatus.of('in-progress');
  static Review = TaskStatus.of('review');
  static Done = TaskStatus.of('done');

  get label(): string {
    return TaskStatus.match(this)
      .when([TaskStatus.Backlog], () => 'Backlog')
      .when([TaskStatus.Ready], () => 'Ready')
      .when([TaskStatus.InProgress], () => 'In progress')
      .when([TaskStatus.Review], () => 'Review')
      .when([TaskStatus.Done], () => 'Done')
      .exhaustive();
  }

  get icon(): string {
    return TaskStatus.match(this)
      .when([TaskStatus.Backlog], () => 'M4 4h16v16H4z M8 9h8 M8 13h5')
      .when([TaskStatus.Ready], () => 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0')
      .when([TaskStatus.InProgress], () => 'M12 4a8 8 0 1 0 8 8 M12 4v8h8')
      .when(
        [TaskStatus.Review],
        () =>
          'M2 12s4-7 10-7s10 7 10 7s-4 7-10 7s-10-7-10-7 M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
      )
      .when([TaskStatus.Done], () => 'M4 12l5 5L20 6')
      .exhaustive();
  }

  get order(): number {
    return statuses.indexOf(this);
  }
  get className(): string {
    return `status-${this.value}`;
  }
}

export const statuses: readonly TaskStatus[] = TaskStatus.values;

export class Priority extends Enum {
  static High = Priority.of('high');
  static Medium = Priority.of('medium');
  static Low = Priority.of('low');
  get order(): number {
    return priorities.indexOf(this);
  }
}
export const priorities: readonly Priority[] = Priority.values;

export class FailureCode extends Enum {
  static UnknownId = FailureCode.of('unknown-id');
  static InvalidEnum = FailureCode.of('invalid-enum');
  static InvalidAnchor = FailureCode.of('invalid-anchor');
  static InvalidFields = FailureCode.of('invalid-fields');
}

export class View extends Enum {
  static Board = View.of('board');
  static Table = View.of('table');
  @is() declare isBoard: boolean;
  @is() declare isTable: boolean;
}

export class SortField extends Enum {
  static Id = SortField.of('id');
  static Title = SortField.of('title');
  static Priority = SortField.of('priority');
  static Status = SortField.of('status');
  static Date = SortField.of('due-date');
}
export class SortDirection extends Enum {
  static Ascending = SortDirection.of('ascending');
  static Descending = SortDirection.of('descending');
  get multiplier(): number {
    return SortDirection.match(this)
      .when([SortDirection.Ascending], () => 1)
      .when([SortDirection.Descending], () => -1)
      .exhaustive();
  }
}
