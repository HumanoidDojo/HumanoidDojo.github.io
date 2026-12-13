(() => {
  const button = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!button || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  drawer.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
  window.matchMedia('(max-width: 960px)').addEventListener('change', () => setOpen(false));
})();
