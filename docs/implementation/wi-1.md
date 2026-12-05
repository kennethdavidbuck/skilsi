# WI-1 package verification

Work item: 4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15.
Branch: feat/skilsi-tracker. Base: main at 9411f9d5b33c0742261baaa347f28fbe47483c5b.

The user explicitly authorizes the existing PRD scope on 2026-12-05. The PRD status is Building. This is user authorization, not expert approval.

## Compatibility correction for PR #1

The user authorized compatible dependency trials after opening [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). The original built-Jig test failed with the 0.8.0 application runtime: five lanes rendered but `.jig-welcome` remained. Aligning application core/Ember/graph/test to 0.5.0 removed the failure without application machine changes. The final Jig browser test passes all required stories, including real pointer actions. The dependency graph deduplicates Jig and Lattice onto core 0.5.0. Joinery retains its declared private 0.3.0 core/adapter; its dialog and form controls pass application tests.

The first trial exposed the CLI 0.8.0 peer requirement. CLI 0.5.0 now satisfies the root 0.5.0 peer set. `npm ls --all` passes and a clean `npm ci` preserves the lockfile. No force flag, override, patched dependency or overlay workaround is used. The registry still reports Jig 0.2.0 as latest.

CLI 0.5.0 provides diagram/export but predates the design commands. The existing design artifact checks and builds with an isolated CLI 0.8.0 toolchain outside the product dependency graph (12 checks, 3 tours). Its exact invocation is in README. This keeps the approved interactive design verifiable without a conflicting root peer. The causal result is version alignment; no more specific claim about internal tracking is required.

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
| Switchyard core, Ember, graph, test, CLI | 0.5.0 | Strict open/close machine |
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

The reopened compatibility gate passes the aligned install, build, application and built-Jig checks. [WI-6](wi-6.md) records final acceptance and remaining review status. Six original commits and the correction are delivered through the same branch and draft PR #1. The earlier HTTP 403 push failure is historical; publication succeeded after write access changed. No independent review has occurred. Pages remain unpublished.
