import TaskTable from '../components/task-table';
import { seed } from '../domain/seed';
const tasks = seed().map((task, index) => ({
  ...task,
  id: 'SK-' + (index + 1),
  position: index,
}));
const open = () => {};
export const story = { name: 'Table/Full task metadata' };
export const template = <template>
  <TaskTable @items={{tasks}} @onOpen={{open}} />
</template>;
