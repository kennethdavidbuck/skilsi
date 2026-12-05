import { install } from '@harnessed-ts/qunit';
import Application from 'skilsi/app';
import config from 'skilsi/config/environment';
import * as QUnit from 'qunit';
import { setApplication } from '@ember/test-helpers';
import { setup } from 'qunit-dom';
import { start as qunitStart, setupEmberOnerrorValidation } from 'ember-qunit';

export function start() {
  setApplication(Application.create(config.APP));

  setup(QUnit.assert);
  install(QUnit);
  setupEmberOnerrorValidation();

  qunitStart();
}
