import EditorPreview, { EditorExample } from './editor-preview';
export const story = { name: 'Editor/Field errors' };
export const template = <template>
  <EditorPreview @example={{EditorExample.Errors}} />
</template>;
