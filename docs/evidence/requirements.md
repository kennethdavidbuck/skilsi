# Requirement evidence map — blocked WI-6 checkpoint

This map records executed checks, not final release acceptance. The Jig runtime blocker reopens package compatibility. Final full-suite verification and independent review remain outstanding. See [WI-6](../implementation/wi-6.md) for commands, measurements and limitations.

| Requirement | Executed evidence / outstanding check |
| --- | --- |
| FR-1 seed/project | store contract and stack browser reload test pass: six tasks, five statuses, deterministic reset |
| FR-2 one collection | query browser and harnessed app flow pass: edit/move across views without copy |
| FR-3 colourful metadata | WI-5 screenshots and layout checks; theme precedence fixed by visual inspection. Card shows seed 1/3; final metadata screenshots need refresh |
| FR-4 create | editor browser + harnessed create pass; defaults/new-delete restriction tested. Final column-add preselection/focus matrix pending |
| FR-5 validation | exact-limit and malformed-boundary unit tests pass; invalid-title browser focus passes |
| FR-6 private draft | store/machine tests + browser nested Cancel/Escape/reopen pass |
| FR-7 checklist | browser add/rename/check/save and nested cancel pass; final remove/save and table-progress assertion pending |
| FR-8 confirmed delete | harnessed remove-all-seeds and editor browser confirmation/cancel/remove pass; focus fallback covered by implementation, final delete-focus assertion pending |
| FR-9 status moves | board pointer/keyboard cancel and Done reopening pass; final all-pairs status matrix pending |
| FR-10 board order | store lane positions and keyboard reorder pass; table-sort unit check preserves canonical collection |
| FR-11 keyboard moves | board browser test passes focus and live announcement, menu alternative, keyboard and pointer |
| FR-12 filters | query unit + cross-view browser combined text/priority/label AND pass |
| FR-13 shared query/counts/empty | query browser retains selection/counts/clear; harnessed delete-all reaches distinct empty project |
| FR-14 hidden order | shared-move-policy unit test passes hidden destination append and same-lane rejection; board explains clear-to-reorder |
| FR-15 Lattice table | cross-view browser table edit/move pass. Progress column added and typechecked; final column assertion pending |
| FR-16 table sorts | both directions/date-last/no-board-mutation unit checks and eight sort UI combinations pass. Default ID added in WI-6; final equality/default/priority-edit matrix pending |
| FR-17 editor machine | graph coverage reports no missing states/transitions; unavailable-event/draft-retention unit tests pass |
| FR-18 lifetime | deterministic reload browser + production privacy test pass, permanent header text checked |
| FR-19 atomic commands | typed failure/invalid-ID/enum/anchor/validation snapshot unit tests pass |
| FR-20 Jig stories | required examples authored; Jig build passes. **FAIL:** stale No-story shell overlay blocks pointer use. Harnessed main-story rendering test is typechecked, not yet executed |
| NFR-1 accessibility | zero axe violations in seven states; focus trap/invalid field/Escape/restore and Lattice keyboard tests pass. Final full keyboard-only and manual contrast record pending |
| NFR-2 responsive theme | board/table/editor overflow checks and nine screenshots pass at 360/768/1440. Final refresh/manual action reachability pending |
| NFR-3 interaction time | production 500×10 fixture, five warmups, 30 raw samples/category pass ≤200 ms p95 (96.6/154.8/47.2). Final rendered-result assertions/rerun pending |
| NFR-4 memory/network | production privacy test passes all storage, cookies, requests, independent tabs and reload checks |
| NFR-5 reproducibility/packages | WI-1 clean install unchanged lockfile/build/lint passed initially. **FAIL:** full Jig runtime compatibility. Final clean install/full suite pending after remedy |
| NFR-6 escaped text | production title/description/label/subtask payload flow passes, no executed elements/content logs/network; static source uses Ember escaping |
| NFR-7 meaningful delivery | store/model/harnessed/browser evidence retained. **INCOMPLETE:** full final gates, independent review, PR confirmation and draft PR delivery |
