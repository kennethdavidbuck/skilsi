import { FailureCode, Priority, TaskStatus } from './task-values';

export interface Subtask {
  id: string;
  title: string;
  complete: boolean;
}
export interface TaskInput {
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  labels: string[];
  dueDate?: string;
  subtasks: Subtask[];
}
export interface Task extends Omit<TaskInput, 'labels' | 'subtasks'> {
  readonly id: string;
  readonly position: number;
  readonly labels: readonly string[];
  readonly subtasks: readonly Readonly<Subtask>[];
}
export type Issues = Record<string, string>;
export type Failure = { ok: false; code: FailureCode; issues: Issues };
export type CommandResult = { ok: true; id: string } | Failure;
export const failure = (code: FailureCode, issues: Issues = {}): Failure => ({
  ok: false,
  code,
  issues,
});

export const limits = {
  title: 160,
  description: 10000,
  label: 32,
  labels: 10,
  subtasks: 100,
} as const;

export function copyTask(task: TaskInput | Task): TaskInput {
  return {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
    labels: [...task.labels],
    subtasks: task.subtasks.map((item) => ({ ...item })),
  };
}
