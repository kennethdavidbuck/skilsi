import { createStoryActions, createStoryProps } from '@jig-ts/ember';
import { on } from '@ember/modifier';

// Your first story. Import one of your components in place of the button, and pass it the
// props and actions. Each story file needs `story` (with a name) and `template`.
export const story = {
  name: 'Welcome',
  props: createStoryProps({
    label: { type: 'string', label: 'Label', defaultValue: 'Hello, Jig' },
  }),
  actions: createStoryActions({
    onClick: () => 'clicked',
  }),
};

export const template = <template>
  <button
    type="button"
    {{on "click" story.actions.onClick}}
  >{{story.props.label}}</button>
</template>;
