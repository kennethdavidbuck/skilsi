import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { View, type Priority } from '../domain/task-values';

export default class QueryState extends Service {
  @tracked view = View.Board;
  @tracked search = '';
  @tracked priority: Priority | undefined;
  @tracked label = '';

  get active(): boolean {
    return Boolean(this.search.trim() || this.priority || this.label);
  }
  clear = (): void => {
    this.search = '';
    this.priority = undefined;
    this.label = '';
  };
}

declare module '@ember/service' {
  interface Registry {
    'query-state': QueryState;
  }
}
