import EditorPreview, { EditorExample } from './editor-preview';
export const story = { name: 'Editor/Valid private draft' };
export const template = <template>
  <EditorPreview @example={{EditorExample.Valid}} />
</template>;
