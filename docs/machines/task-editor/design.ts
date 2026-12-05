import { defineDesign } from '@switchyard-ts/cli/design';
import { TaskEditorMachine } from './machine';

export default defineDesign<TaskEditorMachine>({
  title: 'Task editor',
  summary: 'The existing PRD transition contract. A private draft commits once or is discarded. This is an interactive design fixture, not the product.',
  status: 'Draft',
  owner: 'kb',
  changelog: [{ date: '2026-12-05', author: 'kb (agent)', change: 'Model the user-authorized existing scope before the editor feature.' }],
  machine: TaskEditorMachine,
  links: [{ label: 'PRD', href: '../../prd/2026-12-05-kanban-tracker/index.html' }],
  inputs: {
    valid: { label: 'Draft passes validation', value: true },
    accepted: { label: 'Store accepts the command', value: true },
  },
  create: input => new TaskEditorMachine({ valid: () => input.valid as boolean, accepted: () => input.accepted as boolean }),
  events: {
    User: {
      openNew: { say: 'New task' }, openTask: { say: 'Open an existing task' },
      save: { say: 'Save the current draft' }, cancel: { say: 'Cancel, close, or Escape' },
      requestDelete: { say: 'Request deletion of an existing task' },
      cancelDelete: { say: 'Keep the task or Escape from confirmation' },
      confirmDelete: { say: 'Confirm deletion' },
      escape: { say: 'Escape closes the top layer', via: ['cancel', 'cancelDelete'], can: m => !m.state.isClosed },
    },
    Internal: { saved: { say: 'The store accepted one commit' } },
  },
  actions: {
    committed: 'The store commits all valid fields exactly once.',
    errorsShown: 'Show errors and focus the first invalid field.',
    discarded: 'Drop the private draft without a store mutation.',
    removed: 'Remove the task and its subtasks once.',
  },
  watch: { 'Existing task': m => m.existing ? 'yes' : 'no', 'Private draft': m => m.state.isClosed ? 'absent' : 'present' },
  keys: { Escape: 'escape' },
  tours: [
    { name: 'Create and save', reqs: ['FR-4', 'FR-17'], steps: [
      { say: 'No draft exists.', expect: { '': 'closed' } },
      { say: 'Create a private draft.', send: 'openNew', expect: { '': 'editing' } },
      { say: 'Commit once.', send: 'save', expect: { '': 'closed' }, emits: ['committed'] },
    ] },
    { name: 'Invalid and rejected saves retain the draft', reqs: ['FR-5', 'FR-19'], steps: [
      { say: 'Open a task.', send: 'openTask', expect: { '': 'editing' } },
      { say: 'Invalid values cannot commit.', input: { valid: false }, send: 'save', expect: { '': 'editing' }, emits: ['errorsShown'] },
      { say: 'A store rejection retains the draft.', input: { valid: true, accepted: false }, send: 'save', expect: { '': 'editing' }, emits: ['errorsShown'] },
      { say: 'Cancel discards it.', send: 'cancel', expect: { '': 'closed' }, emits: ['discarded'] },
    ] },
    { name: 'Keep or delete an existing task', reqs: ['FR-8'], steps: [
      { say: 'Open the task.', send: 'openTask', expect: { '': 'editing' } },
      { say: 'Ask for confirmation.', send: 'requestDelete', expect: { '': 'confirm-delete' } },
      { say: 'Keep the same draft.', send: 'cancelDelete', expect: { '': 'editing' } },
      { say: 'Ask again.', send: 'requestDelete', expect: { '': 'confirm-delete' } },
      { say: 'Remove once.', send: 'confirmDelete', expect: { '': 'closed' }, emits: ['removed'] },
    ] },
  ],
});
