import { on } from '@ember/modifier';
import type { TOC } from '@ember/component/template-only';

const TaskEmpty: TOC<{ Args: { hasTasks: boolean; onClear: () => void } }> =
  <template>
    <div class="empty-state">
      {{#if @hasTasks}}
        <h2>No tasks match</h2>
        <p>Try a different search or clear your filters.</p>
        <button type="button" {{on "click" @onClear}}>Clear filters</button>
      {{else}}
        <h2>Your project starts here</h2>
        <p>Create your first task to begin.</p>
      {{/if}}
    </div>
  </template>;
export default TaskEmpty;
