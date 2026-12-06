export function focusTask(id?: string): void {
  requestAnimationFrame(() => {
    const task = id
      ? document.querySelector<HTMLElement>(
          `.lt-list-item[data-item-id="${CSS.escape(id)}"], [data-open-task="${CSS.escape(id)}"]`,
        )
      : null;
    const target =
      task ?? document.querySelector<HTMLElement>('[data-new-task]');
    target?.focus();
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}
