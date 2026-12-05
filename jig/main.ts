import compatModules from '@embroider/virtual/compat-modules';
import { startJig } from '@jig-ts/ember';
import App from 'skilsi/app';
import config from 'skilsi/config/environment';

void startJig({
  App,
  config,
  modules: compatModules,
  stories: import.meta.glob('../app/**/*.story.{gts,md}', { eager: true }),
  docs: import.meta.glob('../app/**/*.docs.md', { eager: true }),
  // Requests that a story must not send: mock them in the story's setup.
  block: [/^\/api\//],
});
