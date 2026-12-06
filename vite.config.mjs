import { defineConfig } from 'vite';
import { extensions, classicEmberSupport, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';
import { jig } from '@jig-ts/vite';
import environment from './config/environment.js';

export default defineConfig({
  build: process.env.SKILSI_BENCHMARK
    ? {
        rollupOptions: {
          input: { app: 'index.html', benchmark: 'benchmark/index.html' },
        },
      }
    : {},
  plugins: [
    {
      name: 'benchmark-environment',
      transformIndexHtml(_html, context) {
        if (context.path !== '/benchmark/index.html') return;
        return [
          {
            tag: 'meta',
            attrs: {
              name: 'skilsi/config/environment',
              content: encodeURIComponent(
                JSON.stringify(environment('production')),
              ),
            },
            injectTo: 'head',
          },
        ];
      },
    },
    jig(),
    classicEmberSupport(),
    ember(),
    // extra plugins here
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
