# WI-6 verification and review handoff

Work item: 4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15. Branch: feat/skilsi-tracker. Base: main at 9411f9d5b33c0742261baaa347f28fbe47483c5b.
Delivery: [single draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). Original WI-6 checkpoint: b655210. Compatibility correction: 56c2b4c. The WI-6 verification commit is c54440f. [Review correction evidence](../evidence/review-corrections.md) follows on the same branch.

The user explicitly authorized the existing PRD scope and later authorized compatible dependency trials. This records user authorization, not expert approval. WI-1 compatibility now passes. WI-2 through WI-5 remain implemented. Independent review request 87453075-003b-4adc-9766-be1e439fb969 occurred at c54440f. It returned five Important corrections. The foreman accepted R1–R5 at published head 74fa1d4559797e7b08521026a41ecf26b9ace562 on 2026-12-06. Acceptance checks are complete. The decision uses correction verification, the completed independent review and STABLE polish round 3 of 5. The foreman owns the draft-to-ready transition. Nothing is shipped or merged.

## Compatibility result

Jig 0.2.0 declares Switchyard core/Ember/graph ^0.5.0. The original application used 0.8.0. The built-Jig browser test reproduced five rendered lanes with a stale shell and `.jig-welcome` count 1 instead of 0. [Original capture](../evidence/jig-blocker.png).

Aligning root Switchyard core/Ember/graph/test/CLI to 0.5.0 removes that failure without machine source changes. `npm ls --all` passes. Jig and Lattice deduplicate onto core 0.5.0; Joinery retains its valid private 0.3.0 runtime. All Joinery editor controls, Lattice moves, Formwright fields, Millwork drafts and strict machine events pass the application suites. The real built workshop passes pointer actions and every required story. [Current workshop](../evidence/screenshots/jig.png).

The evidence establishes a successful version-alignment correction. It does not isolate the exact internal tracking mechanism. No force/legacy-peer flags, overrides, patched package, hidden overlay or required-family replacement is used.

The root CLI 0.5.0 predates design commands. An isolated CLI/core/graph 0.8.0 plus TypeScript 6.0.3 toolchain checks and builds the existing machine artifact (12 checks in 3 tours). README gives its exact external-directory installation and invocation. No conflicting design CLI peer enters the application lockfile.

## Executed final gates

Use README's sandbox toolchain/browser environment where necessary. Commands run against the aligned lockfile and final source:

| Command | Result |
| --- | --- |
| npm ci; SHA-256 comparison | Pass; lockfile unchanged |
| npm ls --all | Pass; optional missing packages are explicitly optional |
| npm run typecheck | Pass |
| npm run lint | Pass; five checks: types, JS, templates, CSS, format |
| npm test | 18 passed, 0 failed, 0 skipped; includes 3 harnessed app/story flows |
| npx playwright test | 16 passed, 0 failed after review corrections |
| npm run build | Production build pass |
| npm run build:jig | Production workshop build pass |
| npx playwright test --config playwright.jig.config.mjs | Required real story examples and pointer actions pass |
| npm run build:benchmark; npm run test:production | 2 passed: performance and privacy/text safety |
| Isolated CLI design check/build --legacy | 12 checks pass in 3 tours; interactive reader rebuilt |
| npx @skillsaw/cli walkthrough capture/build/check | Six real application screenshots; check passes |
| npx --yes @skillsaw/cli@0.5.0 prd build/check | Pass after correction; the prior claim failed reproduction with 14 problems |

The final lint and normal production build passed after document refresh. [Machine-readable verification](../evidence/verification.json) records the gate totals and lockfile hash. Earlier diagnostic runs exposed a cold-start timeout, an incorrect test selector and a virtualized-DOM count assumption. These were corrected; none is skipped. The browser suite allows 90 seconds for cold Vite compilation.

## Acceptance evidence

- [All 20 FR and 7 NFR](../evidence/requirements.md) map to executed checks and any review limits.
- Exact input limits, malformed dates/enums/IDs/anchors, atomic failures, nested draft independence, strict rejected events and complete machine graph coverage pass.
- Browser checks cover all 25 status pairs, column creation defaults and created-card focus, saved checklist removal/progress, delete focus fallback, pointer/keyboard cancellation/order/reopen, shared filters, table moves and editor validation.
- Exact ascending/descending sorts, equal-value ID ties, absent dates last, default ID order and priority edits preserve board order.
- [Axe raw report](../evidence/axe.json): zero violations in seven states. [Keyboard, visual and contrast record](../evidence/keyboard-contrast.md). The full keyboard flow uses Tab/Enter/Space/arrows without pointer actions.
- Nine final screenshots cover board/table/editor at 360/768/1440 CSS px. Only board/table regions scroll sideways; editor Save/Cancel remain reachable. Status SVG icons avoid missing font glyphs, and table status controls have separate lines.
- [Real application walkthrough](../walkthroughs/2026-12-05-task-flow/index.html): create, save, search, table move, confirmed delete and deterministic reset. The approved mock-ups are separate planning artifacts.

## Production measurements

[Raw final performance samples](../evidence/performance.json): 500 tasks with 10 subtasks each, 5 warmups and 30 samples per operation. Chromium 158.0.8127.0; Linux gVisor x64, 3 reported CPUs, 4294967296 bytes memory; CPU model unavailable. Production benchmark entry, 1280×720, no CPU throttling and no concurrent browser workload. Correction-run p95 search/filter/move: 116.5/177.8/47.5 ms, each ≤200 ms. The timer runs from native input/change dispatch through two animation-frame callbacks. Every sample captures the actual rendered count or status synchronously at the timed frame boundary. A non-retrying assertion then verifies that snapshot; a later render cannot turn it into a pass.

A run concurrent with walkthrough capture exceeded the filter target (305.1 ms). [That raw run is retained](../evidence/performance-overlapping-capture.json). The prior isolated implementer run passed at 115.2/158.6/58.9 ms; [its raw samples remain](../evidence/performance-c54440f.json). The reviewer reported an isolated pass at 115.4/164.0/57.0 ms and a concurrent-command filter failure at 232.7 ms. [The reviewer summary preserves both](../evidence/review-87453075.json). The correction run also passes in isolation. These measurements do not promise the target under other concurrent CPU workloads.

[Privacy/text report](../evidence/privacy.json): zero cookies, localStorage, sessionStorage, IndexedDB, cache storage, service workers, post-asset product requests or task-content logs. Independent tabs retain separate tasks. Reload restores six original tasks and blank query. HTML-shaped title/description/label/subtask text stays escaped.

## Development audit and quality limits

[npm audit summary](../evidence/dependency-audit.json): 52 development findings (11 low, 40 moderate, 1 high, 0 critical). The high finding is tmp ≤0.2.5 path traversal, GHSA-ph9p-34f9-6g65, under can-symlink/external-editor. npm proposes a major downgrade of Ember CLI, not a validated compatible fix. No forced remediation was applied. This remains a development-tool risk; it is separate from the resolved Jig compatibility failure.

Skillsaw quality measure against main reports no warnings and zero configured linter branch/simplification findings. Lizard and dependency-cruiser metrics are not measured; .gts files require source inspection. The correction run is implementation verification. The independent review results remain separate. The reviewer supplied a security-pass disposition for the audit risk; no task-input exploit or zero-audit gate was established.

## Delivery history and next step

The first push failed with HTTP 403 for openclaw72. After repository write access changed, a normal push published all six original commits. The user then confirmed draft PR #1. The compatibility correction was also pushed normally. No second branch or PR exists.

The user supplied the completed independent review and assigned its five corrections. The correction evidence records each disposition and the authorized polish rounds. No second full independent review is requested. The foreman accepted all five correction dispositions. Acceptance checks are complete. The foreman owns the draft-to-ready transition for PR #1. The work remains unmerged and unshipped. No HTML publishing tool is available; documents remain unpublished with relative links.
