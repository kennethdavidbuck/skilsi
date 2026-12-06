import App from '../app/app';
import config from '../app/config/environment';
import { statuses, priorities } from '../app/domain/task-values';
import '../app/services/task-store';

/** Separate build entry. No fixture or test API enters the normal application entry. */
const application = App.create({
  ...config.APP,
  autoboot: false,
  rootElement: '#benchmark-root',
});
await application.boot();
const instance = application.buildInstance();
await instance.boot();
await instance.visit('/');
const store = instance.lookup<'service', 'task-store'>('service:task-store');
for (const task of store.tasks) store.remove(task.id);
for (let index = 0; index < 500; index++) {
  const result = store.create({
    title: 'Fixture task ' + String(index).padStart(3, '0'),
    description: 'Group ' + (index % 5) + '. Production interaction fixture.',
    status: statuses[index % 5],
    priority: priorities[index % 3],
    labels: ['Fixture', 'Group ' + (index % 5)],
    dueDate: index % 4 ? '2026-12-15' : undefined,
    subtasks: Array.from({ length: 10 }, (_, sub) => ({
      id: 'check-' + sub,
      title: 'Verify item ' + sub,
      complete: sub < 4,
    })),
  });
  if (!result.ok) throw new Error('Invalid benchmark fixture');
}
document.documentElement.dataset.fixtureReady = 'true';
