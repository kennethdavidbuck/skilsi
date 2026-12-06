# Ubuntu pull-request checks

Work item: `4de3d8fe-10bc-55fc-a6bd-37cbf6e51a15`. Delivery: [PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1), branch `feat/skilsi-tracker` into `main`.

The user requested Ubuntu Actions checks after the foreman accepted R1–R5 at 74fa1d4. This CI addition preserves that review disposition and the STABLE polish result at round 3 of 5. The foreman owns readiness. The PR stays draft; the work is unmerged and unshipped.

## Workflow contract

[.github/workflows/ci.yml](../../.github/workflows/ci.yml) runs on every pull request to main, including draft PRs, and pushes to main. There are no path filters. A later event cancels the older run for the same PR/ref.

| Stable check | Commands | Bound |
| --- | --- | --- |
| Typecheck and lint | npm ci; npm run typecheck; npm run lint | 10 minutes |
| Builds and browser tests | npm ci; Playwright Chromium/system install; npm test; app browser tests; production build; Jig build; built-Jig browser tests | 20 minutes |
| Production tests | npm ci; Playwright Chromium/system install; benchmark build; production performance and privacy tests | 15 minutes |

All jobs use Ubuntu 24.04 and Node 22.21.1, the verified runtime in README. Each job uses the resolved lockfile through npm ci. Checkout, setup-node and upload-artifact use verified v6 commit pins. The token has contents:read only. Checkout does not retain credentials. There are no secrets, privileged pull_request_target jobs, forced dependency flags or branch-protection changes.

Production tests wait for both other jobs. They use a separate runner, one Playwright worker and zero retries. Trace capture is off for production timing. The existing 500-task fixture, five warmups, 30 raw samples and 200 ms p95 assertions stay unchanged. A shared GitHub runner is an additional machine; its measurements do not replace the recorded reference machine.

Browser reports include retained failure traces, HTML reports, axe results and viewport screenshots. Production reports include raw performance and privacy results. Each runner removes checked-in generated reports before tests. Thus an early failure cannot upload reference samples as current evidence. Artifact steps run after success or failure, except cancellation. Retention is seven days. Reports remain downloadable on failed runs; a failure remains a failed check.

## Verification and run evidence

Local checks passed with Node 22.21.1 and npm 10.9.4:

| Check | Result |
| --- | --- |
| actionlint 1.7.7 | Pass |
| Explicit workflow Prettier check | Pass |
| npm ci and lock SHA-256 comparison | Pass; unchanged |
| npm run typecheck | Pass |
| npm run lint | Five checks pass |
| npm test | 18 passed; zero failed/skipped |
| App browser suite with HTML reports and failure traces | 16 passed; zero failed |
| npm run build and npm run build:jig | Both pass |
| Built-Jig browser suite with HTML reports and failure traces | One passed; zero failed |
| npm run build:benchmark and production suite | Build and both tests pass |

The local isolated search/filter/move p95 values are 117.4/149.2/37.7 ms. [Raw CI-command samples](ci-local-performance.json) retain the machine, browser and 30 samples per category. The earlier reference performance.json and all historical samples remain unchanged.

The PR body records the observed Actions run result for its latest head after publication. No local result proves a hosted Actions pass.

The sandbox's Playwright system installer failed because gVisor blocks apt privilege changes: setgroups/seteuid returned Operation not permitted. Local browser tests use the documented external Chromium and library paths. The Ubuntu Actions job uses the supported Playwright --with-deps installer.

## Retained limits

The previous acceptance evidence and raw timing samples remain unchanged. Historical concurrent filter failures are 305.1 ms during walkthrough capture and 232.7 ms during the independent review. The isolated correction run passed at 116.5/177.8/47.5 ms for search/filter/move. CI preserves the same assertions.

The development audit retains 52 findings: 11 low, 40 moderate and one high, with the reviewer's security-pass disposition. Health and coupling remain unmeasured. Browser coverage is Chromium only, with no full screen-reader pass. HTML pages remain unpublished. gh is unavailable; the completed polish reviews use the local file fallback under .skillsaw/polish/feat-skilsi-tracker/.
