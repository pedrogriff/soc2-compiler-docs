(() => {
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  const button = header?.querySelector('.menu-button');
  if (!header || !inner || !menu || !button) return;

  const hasNativePopover = Object.hasOwn(HTMLElement.prototype, 'popover');
  let lastHeaderWidth = 0;

  if (!hasNativePopover) {
    button.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });
  }

  function updateLayout() {
    const width = header.getBoundingClientRect().width;
    const isCurrentlyWide = header.classList.contains('is-wide');
    if (!isCurrentlyWide && width <= lastHeaderWidth) {
      return;
    }
    lastHeaderWidth = width;

    const wasOpen = hasNativePopover
      ? menu.matches(':popover-open')
      : menu.classList.contains('is-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (!fitsInline) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen && hasNativePopover) {
        try {
          menu.showPopover();
        } catch {
          // Ignore if detached
        }
      }
    } else {
      menu.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  const ro = new ResizeObserver(updateLayout);
  ro.observe(header);
  ro.observe(menu);
  updateLayout();
})();
