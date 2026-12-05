import { ComponentHarness, Harness, role } from '@harnessed-ts/core';

/** Human task operations, shared by acceptance flows without store access. */
export class TrackerHarness extends ComponentHarness {
  button(name: string) {
    return this.elementBy(role('button', { name, exact: true }));
  }
  textbox(name: string) {
    return this.elementBy(role('textbox', { name, exact: true }));
  }
  get search() {
    return this.elementBy(
      role('searchbox', { name: 'Search tasks', exact: true }),
    );
  }
  get dialog() {
    return this.elementBy(role('dialog'));
  }
  get grid() {
    return this.elementBy(role('grid', { name: 'Project tasks', exact: true }));
  }
  get emptyProject() {
    return this.elementBy(
      role('heading', { name: 'Your project starts here', exact: true }),
    );
  }
  async create(title: string) {
    await this.button('+ New task').click();
    await this.textbox('Title').fill(title);
    await this.button('Save task').click();
  }
  async move(id: string, status: string) {
    await this.elementBy(
      role('combobox', { name: 'Move ' + id, exact: true }),
    ).selectOption(status);
  }
  async selectEditor(name: string, option: string) {
    await this.childHarness(EditorHarness).select(name, option);
  }
  async deleteTask(title: string) {
    await this.button(title).click();
    await this.button('Delete…').click();
    await this.button('Delete task').click();
  }
}

class EditorHarness extends ComponentHarness {
  async select(name: string, option: string) {
    await this.elementBy(role('combobox', { name, exact: true })).click();
    await this.elementBy(role('option', { name: option, exact: true })).click();
  }
}
// Register the host directly: this Ember project typechecks legacy decorators.
Harness({ host: role('main') })(TrackerHarness, {
  kind: 'class',
  name: 'TrackerHarness',
  metadata: undefined,
  addInitializer() {},
});
Harness({ host: role('dialog') })(EditorHarness, {
  kind: 'class',
  name: 'EditorHarness',
  metadata: undefined,
  addInitializer() {},
});
