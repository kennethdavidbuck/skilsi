import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { LatticeBoard, LatticeGrid } from '@ember-lattice/ember';
import { Form } from '@ember-formwright/ember';
import { Button } from '@ember-joinery/ember';
import { setupJoineryForms } from '@ember-joinery/formwright';
import { enumOptions } from '@ember-formwright/real-enums';
import { Enum, is } from '@real-enums/core';
import { Shape, field } from '@millwork-ts/core';
import { Machine, State, transition } from '@switchyard-ts/core';
import { machine } from '@switchyard-ts/ember';

setupJoineryForms();

class CheckStatus extends Enum {
  static Ready = CheckStatus.of('ready');
  static Done = CheckStatus.of('done');
}

class CheckShape extends Shape {
  static override type = 'skilsi-stack-check';
  @field declare title: string;
}

class CheckState extends State {
  declare private readonly brand: never;
  static Closed = CheckState.of('closed');
  static Open = CheckState.of('open');
  @is() declare isOpen: boolean;
}

class CheckMachine extends Machine<CheckState> {
  static override strict = true;
  @transition({ from: CheckState.Closed, to: CheckState.Open })
  open() {}
  @transition({ from: CheckState.Open, to: CheckState.Closed })
  close() {}
}

export default class StackCheck extends Component {
  draft = new CheckShape({ title: 'Verify the Workbench stack' });
  flow = machine(this, new CheckMachine());
  lanes = enumOptions(CheckStatus);
  items = [
    {
      id: 'check-1',
      title: 'Verify the Workbench stack',
      status: CheckStatus.Ready,
    },
  ];
  laneOf = (item: (typeof this.items)[number]) => item.status;
  laneLabel = (status: CheckStatus) => status.label;
  open = () => this.flow.open();
  close = () => this.flow.close();

  <template>
    <main>
      <h1>skilsi stack verification</h1>
      <p>Changes reset on reload.</p>
      <LatticeBoard
        @items={{this.items}}
        @lanes={{this.lanes}}
        @laneOf={{this.laneOf}}
        @laneLabel={{this.laneLabel}}
        @label="Package verification board"
        as |item|
      >
        {{item.title}}
      </LatticeBoard>
      <div class="stack-grid">
        <LatticeGrid
          @data={{this.items}}
          @label="Package verification table"
          as |g|
        >
          <g.Column @id="id" @label="ID" />
          <g.Column @id="title" @label="Title" />
        </LatticeGrid>
      </div>
      <Form @model={{this.draft}} as |f|>
        <f.Field @for="title" @label="Title" />
        <f.Submit>Verify form</f.Submit>
      </Form>
      {{#if this.flow.state.isOpen}}
        <p>Machine opened.</p>
        <Button {{on "click" this.close}}>Close machine</Button>
      {{else}}
        <Button {{on "click" this.open}}>Open machine</Button>
      {{/if}}
    </main>
  </template>
}
