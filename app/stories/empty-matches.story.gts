import TaskEmpty from '../components/task-empty';
export const story = { name: 'Project/Empty matches' };
const clear = () => {};
export const template = <template>
  <TaskEmpty @hasTasks={{true}} @onClear={{clear}} />
</template>;
