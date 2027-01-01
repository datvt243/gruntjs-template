// ARIA tabs for markup from the tab-list / tab-panel mixins.
// Click or arrow keys select a tab; Home and End jump to the ends.
export function initTabs() {
  for (const root of document.querySelectorAll('[data-tabs]')) {
    const tabs = [...root.querySelectorAll('[role="tab"]')];

    const select = (tab) => {
      for (const item of tabs) {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      }
    };

    root.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tabs.includes(tab)) select(tab);
    });

    root.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(document.activeElement);
      if (index === -1) return;

      const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (target === undefined) return;

      event.preventDefault();
      const tab = tabs[(target + tabs.length) % tabs.length];
      select(tab);
      tab.focus();
    });
  }
}
