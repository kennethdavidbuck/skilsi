# WI-2 shell and canonical store

WI-1 reference: 367c34979ff2d401072505047e741210ee8836e3.
Branch: feat/skilsi-tracker.

The store owns frozen canonical tasks and publishes a complete collection after validation. Drafts copy nested labels and subtasks. The status and priority definitions own labels, order, status icons and CSS keys. QueryState owns the selected view and future shared filters.

Executed checks:

- Red typecheck before store implementation: missing store/domain modules.
- npm run typecheck: pass after implementation.
- QUnit via development build and Testem: 4 pass, 0 fail (3 store contract tests plus Ember error validation).
- npm run lint:js: pass.
- Playwright seeded shell/reload test: 1 pass, 0 fail.
- Five statuses and six task IDs appear after reload with identical values and order.

Testem discovers the sandbox browser through a google-chrome symlink outside the checkout. It reports Chrome 158.0. A duplicate Switchyard waiter warning appears from dependency copies; the tests pass. No application content enters logs.

WI-2 completes the shell/store slice. Board interactions, forms, queries/table and full acceptance remain WI-3 through WI-6.
