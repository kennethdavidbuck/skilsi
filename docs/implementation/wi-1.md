# WI-1 package verification

Work item: 4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15.
Branch: feat/skilsi-tracker. Base: main at 9411f9d5b33c0742261baaa347f28fbe47483c5b.

The user explicitly authorizes the existing PRD scope on 2026-12-05. The PRD status is Building. This is user authorization, not expert approval.

## WI-6 correction

The initial smoke fixture and Jig build passed, but full Jig browser use later failed. The compatible-set conclusion is reopened: Jig 0.2.0 requires Switchyard 0.5.x while the app uses 0.8.0. See [WI-6 blocker and decision](wi-6.md). Do not treat the earlier build alone as complete package accountability.

## Resolved set

Node 22.21.1, npm 10.9.4, Ember/CLI 6.12.0, Glimmer component 2.2.1, Vite 8.4.1.
The lockfile records the complete dependency graph.

| Family | Versions | Exercised use |
| --- | --- | --- |
| Lattice core, Ember, theme | 1.1.1 | Board and grid in StackCheck |
| Joinery Ember and Formwright bridge | 1.1.0 | Buttons, form layout, title input |
| Formwright Ember and test support | 1.3.0 | Form and field |
| Formwright real-enums | 4.0.1 | Lane options |
| real-enums core | 2.3.1 | CheckStatus and machine State |
| Switchyard core, Ember, graph, test | 0.8.0 | Strict open/close machine |
| Millwork core | 1.1.1 | Editable CheckShape |
| harnessed core, Ember, QUnit | 0.11.0 | Babel and QUnit initialization |
| Jig CLI, Ember, Vite | 0.2.0 | CLI init and static story build |

The Joinery bridge requires Formwright Ember and test support ^1.3.0. The one-pager's 4.0.1 version is a candidate, not a requirement. Use 1.3.0 to satisfy the published peers. No force flags, peer overrides or replacement family is used.

The Formwright enum adapter declares an obsolete optional peer, real-enums >=2.0.0. Its runtime imports no enum package. Its published declarations require only values, value and label. The combined fixture uses @real-enums/core and passes build, typecheck and browser execution.

Read sources: package manifests, root exported declarations and published README guides for all eight families. None of these tarballs contains an AGENTS.md or SKILL.md. Installed declarations, rather than stale unreleased notices in README files, define the invoked API.

## Executed checks

- npm ci --no-audit --no-fund: pass; package-lock.json SHA-256 unchanged.
- npm run build: pass.
- npm run typecheck: pass.
- npm run lint: all five checks pass.
- npm run build:jig: pass.
- npx playwright test e2e/stack.spec.mjs: one pass, no page errors. Board, grid, form and machine render together; Open and Close execute.
- npx @skillsaw/cli prd build/check: pass.

Browser: Chromium from @sparticuz/chromium 158.0.0 (browser version is not yet recorded). Standard Playwright browser download fails with ENOTFOUND cdn.playwright.dev. The registry-distributed browser needs its bundled NSPR/NSS libraries and fonts in this minimal sandbox. Toolchain and browser files are outside the repository.

Production warnings: generated virtual vendor script/style warnings and a main chunk above 500 kB. No performance acceptance claim follows from this smoke check. npm reported dependency audit findings; final delivery must assess them.

## Status

The initial WI-1 fixture passed. WI-2 through WI-5 were subsequently committed. WI-6 has reopened the package compatibility gate and is blocked. No product acceptance criteria beyond this package fixture are claimed. No independent review has occurred. No PR exists (GitHub open-PR query returned an empty list). Planning pages are not published; links use relative paths.
