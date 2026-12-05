# WI-6 checkpoint — blocked, not complete

Work item: 4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15. Branch: feat/skilsi-tracker.
WI-5 commit: b001b61. WI-6 started after that commit. The PRD remains Building under explicit user authorization of its existing scope. No expert approval or shipped status is claimed.

## Required package blocker

The built Jig workshop renders a selected story in its iframe but leaves its shell at “No story”. Its welcome overlay remains above the canvas and intercepts pointer input. This is reproducible on the first selection; it does not depend on the editor modal.

Reproduction with the installed lockfile:

```sh
npm run build:jig
npx playwright test --config playwright.jig.config.mjs
npm ls @switchyard-ts/core @switchyard-ts/ember
npm view @jig-ts/ember version dependencies --json
```

The browser test selects “All five coloured lanes”, verifies five rendered lanes in the iframe, captures [the blocked shell](../evidence/jig-blocker.png), and fails because `.jig-welcome` has count 1 instead of 0. The longer diagnostic also reached the card, empty-board, empty-matches, valid editor, invalid editor, delete confirmation, table and project examples. Keyboard activation worked inside the covered canvas; ordinary pointer activation did not. Those observations do not constitute a passing Jig acceptance test.

Published and installed requirements:

| Package | Required machine runtime |
| --- | --- |
| @jig-ts/core 0.2.0 | @switchyard-ts/core ^0.5.0 |
| @jig-ts/ember 0.2.0 | core, Ember adapter and graph ^0.5.0 |
| Application core/Ember/graph/test | 0.8.0 |
| @switchyard-ts/ember 0.8.0 peers | core and graph ^0.8.0 |
| Joinery primitives 1.1.0 | core/Ember 0.3.0 |
| Lattice data 1.1.1 | core 0.5.0 |

The npm registry still reports Jig Ember 0.2.0 as latest. Its Switchyard range and the app adapter's range do not intersect. npm installs nested copies, so installation/build alone did not reveal the runtime failure. The Jig shell reads `machine.state` to track selection, while its selected story is posted to the canvas. Mixed machine/Ember adapter resolution is the leading explanation for the stale shell; that causal diagnosis has not yet been isolated experimentally.

The user's brief explicitly requires stopping dependent work on a required-package conflict and reporting evidence plus a remedy for decision. No forced overrides, legacy peer flags, package-family replacement, CSS removal of the welcome overlay, or patched installed dependency is used.

Proposed decision: reopen WI-1 compatibility verification and select one aligned application/Jig runtime set. Start by evaluating Switchyard core/Ember/graph/test 0.5.x with Jig 0.2.0, retaining CLI 0.8.0 only as an isolated design-time tool if its artifact still checks. Recheck the Joinery/Formwright bridge and all published ranges, exports and runtime uses. Alternatively provide a Jig release supporting the current 0.8.x runtime. Neither candidate remedy is represented as verified.

## Executed checks before the stop

- The checkpoint combined npm run lint passes all five checks: types, JavaScript, templates, CSS and formatting. Final clean-install/build/test gates remain pending after the package remedy.
- Sixteen QUnit tests passed, including two harnessed app flows, the full editor graph (no missing states/transitions), rejected events, store atomicity, private drafts, query/sort and exact validation limits. The added harnessed main-story rendering test has typechecked but has not run.
- Actual editor create/invalid Save/nested cancel/delete/plain-text flow passed in Playwright.
- Actual cross-view query/edit/move flow passed.
- Pointer/keyboard cancellation, order, reopen, Move alternative, focus and announcements passed after the board semantic adapter.
- Axe reports zero violations in seven states: board, table, new editor, field errors, existing editor, delete confirmation and empty matches. [Raw report](../evidence/axe.json). Dialog Tab containment, invalid title focus, Escape layering and focus restoration passed in that same browser test.
- Nine screenshots and layout checks passed at 360/768/1440 CSS px in WI-5. They precede the final table-progress/ARIA fixes and must be refreshed in the final run.
- Production benchmark build and timing test passed. Chromium 158.0.8127.0, Linux 4.19.0-gvisor x64, 3 reported CPUs, 4 GiB memory, CPU model unavailable. 500 tasks × 10 subtasks, 5 warmups then 30 raw samples per category, no CPU throttling, 1280×720. p95 search 96.6 ms, filter 154.8 ms, table status move 47.2 ms; all ≤200 ms. [Raw samples and method](../evidence/performance.json). The clock runs from native input/change dispatch through two animation frames; later verification should also assert each expected rendered result during sampling.
- Production memory/network/text test passed: no localStorage, sessionStorage, IndexedDB, cache storage, service workers, cookies, post-asset requests or content logs; independent tab unchanged; reload restores six seed tasks and blank query; HTML-shaped title/description/label/subtask text executes no code. [Raw report](../evidence/privacy.json).
- Jig production build passed; Jig browser acceptance **fails** as described above.
- Switchyard interactive design: 3 tours/12 assertions and browser controls/targets/themes passed in WI-4.

## Verification fixes included in this checkpoint

Non-submit Joinery buttons explicitly use type=button after harnessed exposed Delete also submitting the form. A semantic adapter gives Lattice board lanes list/listitem semantics for nested title and Move controls, retaining its class-based pointer/keyboard/focus behavior. The document has a language tag. Delete contrast uses a darker destructive token. The table now includes subtask progress, defaults to stable ID sorting, and shares the extracted empty state with stories.

The board semantic adapter is specific to Lattice 1.1.1 and should be reconsidered when that package adds an interactive-card semantic option. No user content is logged by application source.

## Security audit

npm audit reports 52 development dependency findings: 11 low, 40 moderate, 1 high, 0 critical. The high finding is tmp <0.2.6, path traversal via untrusted prefix/postfix ([GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65)); installed under can-symlink and external-editor. npm reports no automatic fix. These CLI paths are outside the static browser product. Review/upstream updates or a compatible scoped override require validation; no force update was performed. This is an unresolved tooling risk, separate from the Jig blocker.

## Remaining work

Resolve the package decision and repeat WI-1 compatibility verification. Run the final unchanged-lockfile clean install, production build, complete typecheck/lint/test suites, harnessed story flow, built-Jig browser test, refreshed screenshots/walkthrough, manual keyboard/contrast record and production evidence against the final code. Update the requirement map and docs. Then request independent review once, address its findings, publish the final branch, and obtain the repository PR skill's concrete confirmation before creating the single shared draft PR. No independent review or PR creation has occurred. No document pages are published; all reader links are relative.

[Requirement evidence map](../evidence/requirements.md).

## Branch publishing failure

The checkpoint contains six ordered implementation commits on feat/skilsi-tracker and the checkout is clean. Publishing with `git push -u origin feat/skilsi-tracker` failed with exit 128:

```text
remote: Permission to kennethdavidbuck/skilsi.git denied to openclaw72.
fatal: unable to access 'https://github.com/kennethdavidbuck/skilsi.git/': The requested URL returned error: 403
```

No branch was published and no PR was created. Required action: provide a Git credential with write access to kennethdavidbuck/skilsi, or grant the authenticated openclaw72 account repository write access. No credential, permission or remote was changed. The PR skill's concrete confirmation still precedes eventual draft PR creation.
