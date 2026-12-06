import type { TaskStatus } from '../domain/task-values';
import type { TemplateOnlyComponent } from '@ember/component/template-only';

const StatusIcon: TemplateOnlyComponent<{ Args: { status: TaskStatus } }> =
  <template>
    <svg
      class="status-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
      focusable="false"
    ><path d={{@status.icon}} /></svg>
  </template>;
export default StatusIcon;
