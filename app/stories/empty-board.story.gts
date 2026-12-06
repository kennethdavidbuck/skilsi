import TaskBoard from '../components/task-board';
const tasks: never[] = [];
export const story = { name: 'Board/Empty five lanes' };
export const template = <template><TaskBoard @items={{tasks}} /></template>;
