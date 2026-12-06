# Independent review corrections

Work item: `4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15`. Delivery: [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1).
Review request: `87453075-003b-4adc-9766-be1e439fb969`. Reviewed head: `c54440f151f415501b45028b8ed9531bbef1e9d5`.
Base: `main` at `9411f9d5b33c0742261baaa347f28fbe47483c5b`.

The independent reviewer returned five Important corrections at c54440f. The foreman accepted R1–R5 at published head 74fa1d4559797e7b08521026a41ecf26b9ace562 on 2026-12-06. Acceptance checks are complete. This decision uses the completed independent review, correction verification and STABLE polish round 3 of 5. The foreman owns the draft-to-ready transition. The work is unmerged and unshipped.

## Finding dispositions

| Finding | Disposition | Change and evidence |
| --- | --- | --- |
| R1: nested errors and focus | Fixed in source; regression passes | Each nested Formwright form validates its local title with the shared domain title rule. Root validation excludes child paths. Formwright associates errors and focuses the first invalid control. The new browser regression uses three subtasks: one valid, two invalid. It checks both error associations, first-invalid focus, unchanged task count, correction of each field and saved values. |
| R2: filtered creation focus | Fixed in source; both views pass | The Save callback identifies creation. Tracker clears the shared filters only if they exclude the new ID, before its existing focus command. Matching queries remain set. The selected view and table sort remain set. Board and Table regressions create Unrelated under search focus plus High/Accessibility filters. Each checks the created target focus, shared query reset and the same ID across views. No FR-4 waiver applies. |
| R3: missing polish evidence | Workflow records implemented; loop records track the stop condition | The approved medium loop uses main, comments=yes and at most five rounds. It records four passes, gates, finding dispositions, reports, history and exact heads. See the polish section below. These implementation passes do not replace the completed independent review. |
| R4: PRD check claim | Fixed; supported check passes | Skillsaw CLI 0.5.0 reproduced 14 problems: an old generated runtime and 13 text-rule failures. The prior pass claim was wrong. The correction rebuilds the runtime and splits or rewrites those sentences. Product scope, requirements and accepted ADR decisions stay the same. The exact pinned build/check commands below pass. |
| R5: duplicate limits | Fixed; existing boundary tests pass | TaskEditor imports limits from app/domain/task.ts. Title, description and subtask controls, the Add cap, checklist count and label hint derive from those limits. Domain title validation supplies the same rule to nested forms. No duplicate title rule is added. |

## Reproduction and verification

Before the source fixes, the multiple-subtask regression failed at missing aria-invalid. The two filtered-creation regressions failed because the created focus target was absent. Initial test-selector errors were corrected before these behavioral failures were confirmed. A diagnostic run was cancelled and its remaining Vite process was stopped before the next run.

After the fixes:

| Check | Passed | Failed |
| --- | ---: | ---: |
| Clean npm ci with unchanged lock SHA-256 | 1 | 0 |
| npm ls --all | 1 | 0 |
| npm run typecheck | 1 | 0 |
| npm run lint: types, JS, templates, CSS, format | 5 | 0 |
| npm test: QUnit, store, machine, harnessed | 18 | 0 |
| npx playwright test: application browser suite | 16 | 0 |
| npm run build | 1 | 0 |
| npm run build:jig | 1 | 0 |
| Built-Jig story/pointer browser test | 1 | 0 |
| Production performance and privacy/text-safety | 2 | 0 |
| Isolated machine-design checks | 12 checks / 3 tours | 0 |
| Walkthrough check: existing six real captures | 1 | 0 |
| Skillsaw CLI 0.5.0 PRD build/check | 2 | 0 |

The clean install and all correction checks are implementer results. The reviewer did not independently repeat the clean install. The full browser suite refreshes the nine 360/768/1440 screenshots. Axe reports zero violations in the seven tested states. Chromium is the only tested browser; Firefox, Safari and a full screen reader remain untested.

Commands for the supported document gate:

```sh
npx --yes @skillsaw/cli@0.5.0 prd build docs/prd/2026-12-05-kanban-tracker/index.html
npx --yes @skillsaw/cli@0.5.0 prd check docs/prd/2026-12-05-kanban-tracker/index.html
```

The installed CLI package reports version 0.5.0 in its package.json. Its --version command is unavailable. No alternate CLI version hides the original failures. Generated runtime and navigation changes explain the large HTML diff. No HTML publish tool exists here; pages retain relative links and remain unpublished.

## Timing and security dispositions

The isolated correction run uses the same production fixture and method: 500 tasks, ten subtasks each, five warmups and 30 raw samples per category. Search/filter/move p95: 116.5/177.8/47.5 ms, all at most 200 ms. [Raw correction results](performance.json) record the machine, browser and frame-boundary assertions.

Retained outcomes:

- [Prior implementer isolated samples](performance-c54440f.json): 115.2/158.6/58.9 ms, pass.
- [Prior overlapping walkthrough samples](performance-overlapping-capture.json): filter 305.1 ms, fail.
- [Independent review summary](review-87453075.json): isolated 115.4/164.0/57.0 ms, pass; concurrent-command filter 232.7 ms, fail. The foreman supplied these results; reviewer raw samples were not supplied.

The isolated pass does not erase either concurrent-workload failure. It establishes the specified reference-run result.

The audit retains 52 development-tool findings: 11 low, 40 moderate and one high. The independent reviewer supplied a security-pass disposition. No task-input exploit or mandatory zero-audit gate was established. No forced dependency downgrade is justified by this finding. The production privacy/text-safety test still passes.

## Authorized polish

The repository polish-loop/polish-once skills apply with level medium, comments=yes, base main, PR #1 and limit five. No interview choice is reopened. gh is absent, so case (b) writes the review files under .skillsaw/polish/feat-skilsi-tracker/. Their accepted ledger stays local, as the skill requires. .prettierignore excludes that directory; .gitignore does not change.

The baseline health score is null. Lizard and dependency-cruiser are absent, which the skill permits in a caller-driven round. The score stop condition is disabled. The .gts source was read manually. No measured health or coupling score is claimed. The accepted ledger records that tool limit, with its repository-rule reason. The development audit risk is a security-pass disposition, not a hidden source fix.

Each round uses the four manual methods from polish-once/reference/passes.md: Simplify, Code quality, Code review and Security review. The existing independent review supplies R1–R5. Round records identify any narrow claim verification separately from that project review. Round 1: [quality report](../quality/2026-12-05-feat-skilsi-tracker/index.html) and [.skillsaw history](../../.skillsaw/quality-history.json). The round fixes five Important findings. The health score remains null. Round 1 published correction commit 0eb3f0a2ac602163f9bd6b54656b76e93faff27f. A read-only claim verifier confirmed its bounded remediation statements. Later rounds retain the accepted capability limit, check the correction diff and save one report and history point each. The local round records and the draft PR record the final stop condition and exact pushed heads. [Quality report index](../quality/index.html) lists the reports.
