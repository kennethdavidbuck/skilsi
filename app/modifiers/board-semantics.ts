import { modifier } from 'ember-modifier';

/**
 * Lattice 1.1.1 fixes its board lanes to listbox/option, which hide nested controls
 * from assistive technology. This board has editable cards, not selected options.
 * Adapt only semantics; Lattice targets its classes for all movement and focus.
 */
export default modifier((element: HTMLElement) => {
  const apply = () => {
    element
      .querySelectorAll('[role="listbox"]')
      .forEach((lane) => lane.setAttribute('role', 'list'));
    element.querySelectorAll('.lt-list-item').forEach((card) => {
      if (card.getAttribute('role') !== 'listitem')
        card.setAttribute('role', 'listitem');
      card.removeAttribute('aria-selected');
    });
  };
  apply();
  const observer = new MutationObserver(apply);
  observer.observe(element, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['role', 'aria-selected'],
  });
  return () => observer.disconnect();
});
