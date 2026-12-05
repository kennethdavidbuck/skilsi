# WI-3 accessible board

WI-2: 4863132. Branch: feat/skilsi-tracker.

LatticeBoard owns pointer and keyboard previews, cancellation and card focus. TaskMoves applies the shared move policy through TaskStore.move. The named Move select is the alternative to drag. Its successful move restores card focus and announces ID, status and position.

When filters are active, same-lane commits fail without mutation. Up/Down reorder keys are disabled during pickup. Cross-lane commits ignore partial-list anchors and append after the full destination lane.

Executed: 3 Playwright tests pass (keyboard/cancel/reorder/reopen/menu/focus/announcement, pointer/cancel/identity, deterministic reload). npm test passes 5 QUnit tests, including the hidden-order policy and store atomicity. Typecheck and JavaScript lint pass. The two new browser tests failed before board implementation because Lattice card elements did not exist.

WI-3 complete. Full query UI is WI-5; editor and machine design are WI-4.

## Delivery reference

Implementation commit: [34e9dd5](https://github.com/kennethdavidbuck/skilsi/commit/34e9dd5681a1ea1072c9866ced2e14b251537c93). Delivered on feat/skilsi-tracker through [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). Final aligned-runtime checks and independent review status: [WI-6](wi-6.md).
