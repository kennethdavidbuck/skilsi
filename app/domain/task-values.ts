import { Enum } from '@real-enums/core';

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
      .when([TaskStatus.Backlog], () => '◇')
      .when([TaskStatus.Ready], () => '○')
      .when([TaskStatus.InProgress], () => '◐')
      .when([TaskStatus.Review], () => '◎')
      .when([TaskStatus.Done], () => '✓')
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
}
