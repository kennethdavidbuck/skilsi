import { Priority, TaskStatus } from './task-values';
import type { TaskInput } from './task';

const examples = [
  ['Map the first release', TaskStatus.Backlog, Priority.Medium, 'Planning'],
  [
    'Keep keyboard focus visible',
    TaskStatus.Ready,
    Priority.High,
    'Accessibility',
  ],
  ['Polish the task editor', TaskStatus.InProgress, Priority.High, 'Frontend'],
  ['Check small-screen layouts', TaskStatus.Review, Priority.Medium, 'Quality'],
  ['Choose the project colours', TaskStatus.Done, Priority.Low, 'Design'],
  [
    'Document the reload reset',
    TaskStatus.Backlog,
    Priority.Low,
    'Documentation',
  ],
] as const;

export function seed(): TaskInput[] {
  return examples.map(([title, status, priority, label], index) => ({
    title,
    status,
    priority,
    description:
      index === 1
        ? 'Make focus clear for every keyboard action.'
        : 'A small step toward a thoughtful first release.',
    labels: [label],
    dueDate: index < 4 ? `2026-12-${12 + index}` : undefined,
    subtasks:
      index === 0
        ? [
            {
              id: 'scope',
              title: 'Confirm the browser-only scope',
              complete: true,
            },
            {
              id: 'review',
              title: 'Review the first release',
              complete: false,
            },
            {
              id: 'verify',
              title: 'Verify the acceptance criteria',
              complete: false,
            },
          ]
        : [],
  }));
}
