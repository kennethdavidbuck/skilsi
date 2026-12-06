# WI-4 task editor

WI-3: 34e9dd5. Branch: feat/skilsi-tracker.

The interactive machine design preceded editor feature code. Sources and self-contained reader: [task editor machine](../machines/task-editor/machine.html). The design uses the settled PRD transitions and simulated validation/store outcomes. It remains Draft; no expert approval is claimed. Three tours and 12 assertions pass the Switchyard CLI check. Playwright exercises those tours, rendered controls, target tabs and light/dark themes. No HTML publishing tool is available; this relative reader has not been published.

Millwork shapes hold private primitive fields and keyed subtask shapes. Real-enums are resolved at the store boundary. A strict Switchyard machine owns Closed, Editing and ConfirmDelete. Formwright fields use the Joinery bridge and a controlled Joinery dialog. Invalid Save and store rejection retain Editing and the same draft. New tasks cannot request deletion. Save invokes one canonical command. Cancel, Escape and close discard the complete draft. Confirmation Escape preserves the draft.

Verification: missing editor module first failed typecheck (red); implementation passes typecheck and eight QUnit tests. The browser create/invalid Save/nested edits/delete-cancel/Escape/reopen/confirmed-delete/plain-text flow passes without browser errors. The browser test caught and fixed capability-proxy template access, nested form teardown rollback during confirmation, and an asynchronous form baseline after machine draft release. JS/template/CSS lint pass. Skillsaw source hints complete without findings.

WI-4 complete. Full cross-view acceptance, exhaustive boundary matrix, accessibility and performance remain WI-6.

## Delivery reference

Implementation commit: [4d51e47](https://github.com/kennethdavidbuck/skilsi/commit/4d51e470da9c4d1f9570f287f73dd30d5f79a000). Delivered on feat/skilsi-tracker through [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). Final aligned-runtime checks and independent review status: [WI-6](wi-6.md).
