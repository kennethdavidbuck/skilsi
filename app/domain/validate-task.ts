import { FailureCode, priorities, statuses } from './task-values';
import {
  failure,
  limits,
  type Failure,
  type Issues,
  type TaskInput,
  type Subtask,
} from './task';

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function titleIssue(value: unknown): string | undefined {
  const title = typeof value === 'string' ? value.trim() : '';
  if (!title || title.length > limits.title)
    return `Use 1–${limits.title} characters.`;
  return undefined;
}

function titleOf(value: unknown, path: string, issues: Issues): string {
  const issue = titleIssue(value);
  if (issue) issues[path] = issue;
  return typeof value === 'string' ? value.trim() : '';
}

function labelsOf(value: unknown, issues: Issues): string[] {
  if (!Array.isArray(value)) {
    issues.labels = 'Use a list of labels.';
    return [];
  }
  const labels: string[] = [];
  const seen = new Set<string>();
  for (const raw of value as unknown[]) {
    const label = typeof raw === 'string' ? raw.trim() : '';
    if (!label || label.length > limits.label)
      issues.labels = 'Each label needs 1–32 characters.';
    if (!seen.has(label.toLowerCase())) {
      seen.add(label.toLowerCase());
      labels.push(label);
    }
  }
  if (labels.length > limits.labels) issues.labels = 'Use at most 10 labels.';
  return labels;
}

function subtasksOf(value: unknown, issues: Issues): Subtask[] {
  if (!Array.isArray(value)) {
    issues.subtasks = 'Use a checklist.';
    return [];
  }
  if (value.length > limits.subtasks)
    issues.subtasks = 'Use at most 100 subtasks.';
  const seen = new Set<string>();
  return (value as unknown[]).map((raw, index) => {
    const item = record(raw) ? raw : {};
    const id = typeof item.id === 'string' ? item.id : '';
    const path = `subtasks.${index}.title`;
    if (!id || seen.has(id) || typeof item.complete !== 'boolean')
      issues[path] = 'Invalid checklist item.';
    seen.add(id);
    return {
      id,
      title: titleOf(item.title, path, issues),
      complete: item.complete === true,
    };
  });
}

export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function validateTask(
  raw: unknown,
): { ok: true; value: TaskInput } | Failure {
  if (!record(raw))
    return failure(FailureCode.InvalidFields, { title: 'Enter task details.' });
  const status = statuses.find((item) => item === raw.status);
  const priority = priorities.find((item) => item === raw.priority);
  if (!status || !priority)
    return failure(FailureCode.InvalidEnum, {
      status: 'Choose a valid status and priority.',
    });
  const issues: Issues = {};
  const title = titleOf(raw.title, 'title', issues);
  const description =
    typeof raw.description === 'string' ? raw.description : '';
  if (
    typeof raw.description !== 'string' ||
    description.length > limits.description
  )
    issues.description = 'Use at most 10,000 characters.';
  const labels = labelsOf(raw.labels, issues);
  const subtasks = subtasksOf(raw.subtasks, issues);
  const dueDate =
    raw.dueDate === '' || raw.dueDate === undefined ? undefined : raw.dueDate;
  if (
    dueDate !== undefined &&
    (typeof dueDate !== 'string' || !validDate(dueDate))
  )
    issues.dueDate = 'Use a real date in YYYY-MM-DD format.';
  if (Object.keys(issues).length)
    return failure(FailureCode.InvalidFields, issues);
  return {
    ok: true,
    value: {
      title,
      description,
      status,
      priority,
      labels,
      subtasks,
      dueDate: dueDate as string | undefined,
    },
  };
}
