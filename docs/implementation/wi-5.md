# WI-5 shared queries and table

WI-4: 4d51e47. Branch: feat/skilsi-tracker.

One QueryState owns search, priority, one label, active view and table sorting. Search trims and compares title/description case-insensitively; priority and label combine with AND. The Lattice board keeps canonical lane order. The Lattice table sorts a copied array by title, priority, status or date in both directions, keeps absent dates last and breaks ties by stable ID. Both views reuse TaskMoveSelect, TaskMoves and TaskEditor.

The toolbar reports visible/total tasks, clears filters and distinguishes an empty project from no matches. Active filters block same-lane reorder and cross-lane moves append to the full destination lane.

Executed: red typecheck before query implementation; ten QUnit checks pass after implementation. Cross-view browser flow passes (search + priority + label, edit in table, move, return to board, no matches, clear, eight sort combinations, no page errors). Board/table/editor layout checks pass at 360, 768 and 1440 CSS px with zero page-level horizontal overflow. Nine real screenshots are in [evidence/screenshots](../evidence/screenshots). Visual review caught and fixed library token precedence, a stylesheet import through Ember's generated CSS entry, and empty boolean ARIA pressed values. JavaScript/template/CSS lint and typecheck pass; source hints pass after simplifying a comparison.

WI-5 complete. WI-6 performs the final full check suite, accessibility, production timing, memory/network checks, stories, harnessed acceptance and delivery evidence.

## Delivery reference

Implementation commit: [b001b61](https://github.com/kennethdavidbuck/skilsi/commit/b001b61fa329c5a142d2e97533ef4a24c249ea3f). Delivered on feat/skilsi-tracker through [draft PR #1](https://github.com/kennethdavidbuck/skilsi/pull/1). Final aligned-runtime checks and independent review status: [WI-6](wi-6.md).
