/** Connect a mobile menu to its disclosure button and highlight homepage fragments. */
export function initNavigation(nav: HTMLElement) {
  const button = nav.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const menu = nav.querySelector<HTMLElement>('[data-nav-menu]');
  if (!button || !menu) return;

  /** CSS controls visibility from aria-expanded and always shows the desktop links. */
  function closeMenu() {
    button?.setAttribute('aria-expanded', 'false');
  }

  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
  });
  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      button.focus();
    }
  });
  // Wait for the click. Collapsing on touch-down can move a different link under the finger.
  document.addEventListener('click', (event) => {
    if (
      event.target instanceof Element &&
      (!nav.contains(event.target) || event.target.closest('a'))
    ) {
      closeMenu();
    }
  });
  document.addEventListener('focusin', (event) => {
    const next = event.target;
    if (next instanceof Element && !nav.contains(next) && next.matches(':focus-visible'))
      closeMenu();
  });
  window.matchMedia('(min-width: 46rem)').addEventListener('change', closeMenu);
  window.addEventListener('pageshow', closeMenu);

  if (!document.getElementById('about')) return;
  const brand = nav.querySelector('.brand');
  const profile = menu.querySelector('a[href$="#about"]');
  const projects = menu.querySelector('a[href$="/projects"]');

  /** The home link is current again when the reader returns to the top. */
  function syncLocation() {
    const active =
      location.hash === '#about' ? profile : location.hash === '#projects' ? projects : null;
    for (const link of [brand, profile, projects]) link?.removeAttribute('aria-current');
    if (active) active.setAttribute('aria-current', 'location');
    else brand?.setAttribute('aria-current', 'page');
  }
  syncLocation();
  window.addEventListener('hashchange', syncLocation);
}
