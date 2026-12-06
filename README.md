# skilsi

A colourful browser-only tracker for one project, with a shared board and table. Tasks and filters live in page memory. **Changes reset on reload.**

Implementation and compatibility corrections are in [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). The required package set uses Switchyard 0.5.0 with Jig 0.2.0. The built workshop now passes real pointer interaction checks. Final evidence and independent review status are in [WI-6](docs/implementation/wi-6.md) and the [requirement map](docs/evidence/requirements.md). No shipped status or expert approval is claimed.

## Run locally

Use Node ≥22.12 (verified: 22.21.1) and npm (verified: 10.9.4).

```sh
npm ci
npm run dev
```

Open the Vite URL printed in the terminal, normally http://localhost:5173. Use New task or a lane's + button, save/cancel the draft, move cards, and switch Board/Table. The task Move control is the alternative to dragging. With filters active, moves append to the full destination lane and same-lane reorder is disabled. No account, backend or product data service is needed.

Keyboard board: focus a card, Space to pick up, arrows to move, Enter/Space to drop, Escape to cancel. Tab reaches title and Move controls. Dialog Escape returns from deletion confirmation first, then discards the editor draft.

## Checks

Chrome/Chromium must be available to Testem for QUnit. Playwright can install its normal browser with `npx playwright install chromium`; alternatively set `CHROMIUM_PATH` to an installed compatible executable.

```sh
npm run typecheck
npm run lint
npm test
npm run test:browser -- --timeout=90000
npm run build
npm run build:jig
npx playwright test --config playwright.jig.config.mjs
```

The Jig browser command checks every required example and real pointer actions. It also asserts that the welcome overlay disappears after selection.

For the separate 500-task production fixture and memory/network checks:

```sh
npm run build:benchmark
npm run test:production
```

The normal production build excludes the benchmark entry. Reports are in [docs/evidence](docs/evidence). `npm run jig` opens the development workshop. `npm run build:jig` writes `dist-jig`; the Jig browser config serves that directory.

This sandbox initially had no Node/npm/Chrome on PATH and could not resolve the Playwright browser CDN. Verified registry toolchains were installed outside the repo. The existing sandbox commands use:

```sh
export PATH=/data/workspace/toolchain/bin:$PATH
export LD_LIBRARY_PATH=/data/workspace/browser-tools/lib:${LD_LIBRARY_PATH:-}
export FONTCONFIG_PATH=/tmp/fonts
export CHROMIUM_PATH=/tmp/chromium
export CHROME_BIN=/tmp/chromium
export CI=1
```

These paths are sandbox-specific. CI=1 enables Testem's no-sandbox launch in this container.

## Pull-request CI

[CI](.github/workflows/ci.yml) runs on Ubuntu 24.04 for pull requests to main, including drafts, and pushes to main. Node 22.21.1 and `npm ci` match the verified local runtime and lockfile.

Stable checks are **Typecheck and lint**, **Builds and browser tests**, and **Production tests**. They cover types, all lint checks, QUnit/harnessed, app browser tests, production/Jig builds, built-Jig interaction, production performance and privacy.

Playwright installs Chromium and its system dependencies. Testem uses the same installed Chromium. Production tests wait for the other jobs and run with one worker, zero retries and no traces. The 200 ms p95 assertions remain active.

Each job has a timeout. Browser and production artifacts retain reports and evidence for seven days, including failure traces for browser tests. See [CI evidence and limits](docs/evidence/ci.md) and the PR's Actions checks for actual run results.

## Planning and evidence

The [PRD](docs/prd/2026-12-05-kanban-tracker/index.html), approved one-pager and accepted ADRs define the fixed scope. The user explicitly authorizes implementation of the existing PRD; this does not claim expert approval.

The interactive [editor machine reader](docs/machines/task-editor/machine.html) was generated and browser-tested before the editor implementation. No HTML publishing tool is available; planning and machine reader pages have not been published.

```sh
# The application CLI 0.5.0 predates design commands. Use an isolated tool directory.
npm install --prefix /tmp/skilsi-design-cli @switchyard-ts/cli@0.8.0 @switchyard-ts/core@0.8.0 @switchyard-ts/graph@0.8.0 typescript@6.0.3
node /tmp/skilsi-design-cli/node_modules/@switchyard-ts/cli/dist/cli.js design check docs/machines/task-editor --legacy
node /tmp/skilsi-design-cli/node_modules/@switchyard-ts/cli/dist/cli.js design build docs/machines/task-editor --legacy
npx @skillsaw/cli prd build docs/prd/2026-12-05-kanban-tracker/index.html
npx @skillsaw/cli prd check docs/prd/2026-12-05-kanban-tracker/index.html
```

Required package roles and versions are recorded in [WI-1](docs/implementation/wi-1.md). Its correction records the passing version-alignment trial and isolated design tool. npm audit currently reports 52 development-tooling findings, including one high-severity tmp path-traversal finding; details and limits are in WI-6.

The [real application walkthrough](docs/walkthroughs/2026-12-05-task-flow/index.html) shows create, search, table moves, confirmed deletion and reload reset. Refresh it with:

```sh
npx @skillsaw/cli walkthrough capture docs/walkthroughs/2026-12-05-task-flow --start
npx @skillsaw/cli walkthrough build docs/walkthroughs/2026-12-05-task-flow/index.html
npx @skillsaw/cli walkthrough check docs/walkthroughs/2026-12-05-task-flow/index.html
```

The capture uses Playwright's installed browser. The shared sandbox maps its verified Chromium executable into Playwright's external browser cache. No browser binaries or toolchain files are product dependencies.
