# skilsi

skilsi is a browser-only task tracker for one project, built with Ember and TypeScript. Board and Table views share the same tasks.

**Changes stay in page memory only and are lost when you reload or close the page. Reload restores six sample tasks.**

## Features

- Five statuses: Backlog, Ready, In progress, Review, and Done.
- Task details with descriptions, priorities, labels, due dates, and subtask checklists.
- Shared search and filters, plus table sorts.
- Board moves with pointer drag, keyboard controls, or the Move control.

## Run locally

Use Node.js 22.12.0 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal, usually <http://localhost:5173>.

## Development

| Command                | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `npm run typecheck`    | Check TypeScript types.                           |
| `npm run lint`         | Check code, templates, styles, types, and format. |
| `npm test`             | Run unit and harnessed tests in Chrome.           |
| `npm run test:browser` | Run application browser tests with Playwright.    |
| `npm run build`        | Create the production build in `dist/`.           |
| `npm run jig`          | Open the component workshop.                      |

Browser tests need Chromium: run `npx playwright install chromium`. Unit tests need Chrome/Chromium available to Testem; use `CHROME_BIN` to select an executable if needed.

## Documentation

- [Product requirements](docs/prd/2026-12-05-kanban-tracker/index.html)
- [Task flow walkthrough](docs/walkthroughs/2026-12-05-task-flow/index.html)
- [Project glossary](GLOSSARY.md)

<details>
<summary>Maintain the task editor design</summary>

The application CLI predates the Switchyard design commands. Use this isolated toolchain to check and build the existing design:

```sh
npm install --prefix /tmp/skilsi-design-cli @switchyard-ts/cli@0.8.0 @switchyard-ts/core@0.8.0 @switchyard-ts/graph@0.8.0 typescript@6.0.3
node /tmp/skilsi-design-cli/node_modules/@switchyard-ts/cli/dist/cli.js design check docs/machines/task-editor --legacy
node /tmp/skilsi-design-cli/node_modules/@switchyard-ts/cli/dist/cli.js design build docs/machines/task-editor --legacy
```

</details>
