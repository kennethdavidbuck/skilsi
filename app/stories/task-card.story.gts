import TaskCard from '../components/task-card';
import { seed } from '../domain/seed';

const task = { ...seed()[0]!, id: 'SK-1', position: 0 };
export const story = { name: 'Tasks/Card with checklist' };
export const template = <template>
  <div class="story-card-preview"><TaskCard @task={{task}} /></div>
</template>;
