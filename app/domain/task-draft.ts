import { Shape, field, type ShapeArray } from '@millwork-ts/core';
import { Priority, TaskStatus } from './task-values';
import type { TaskInput } from './task';

export class SubtaskDraft extends Shape {
  static override type = 'skilsi-subtask-draft';
  @field declare id: string;
  @field declare title: string;
  @field declare complete: boolean;
}

/** Only primitive raw values enter Millwork; enums are resolved at the command boundary. */
export class TaskDraft extends Shape {
  static override type = 'skilsi-task-draft';
  @field declare title: string;
  @field declare description: string;
  @field declare statusKey: string;
  @field declare priorityKey: string;
  @field declare dueDate: string;
  @field declare labelsText: string;
  @field(SubtaskDraft, { array: true, key: 'id' })
  declare subtasks: ShapeArray<SubtaskDraft>;

  static fromTask(task: TaskInput): TaskDraft {
    return new TaskDraft({
      title: task.title,
      description: task.description,
      statusKey: task.status.value,
      priorityKey: task.priority.value,
      dueDate: task.dueDate ?? '',
      labelsText: task.labels.join(', '),
      subtasks: task.subtasks.map((item) => ({ ...item })),
    });
  }

  input(): unknown {
    return {
      title: this.title,
      description: this.description,
      status: TaskStatus.valueFor(this.statusKey),
      priority: Priority.valueFor(this.priorityKey),
      dueDate: this.dueDate,
      labels: this.labelsText ? this.labelsText.split(',') : [],
      subtasks: this.subtasks.map(({ id, title, complete }) => ({
        id,
        title,
        complete,
      })),
    };
  }
}
