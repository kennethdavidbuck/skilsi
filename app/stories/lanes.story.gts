import TaskBoard from '../components/task-board';
import { seed } from '../domain/seed';
const tasks = seed().map((task, index) => ({
  ...task,
  id: 'SK-' + (index + 1),
  position: index,
}));
export const story = { name: 'Board/All five coloured lanes' };
export const template = <template><TaskBoard @items={{tasks}} /></template>;
