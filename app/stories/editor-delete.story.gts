import EditorPreview, { EditorExample } from './editor-preview';
export const story = { name: 'Editor/Delete confirmation' };
export const template = <template>
  <EditorPreview @example={{EditorExample.Delete}} />
</template>;
