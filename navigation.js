(() => {
  const button = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!button || !drawer) return;

  const header = document.getElementById('site-header');
  const hero = document.querySelector('#hero > .studio-shell, .lb-hero-stage > .lb-hero-frame');
  function syncHeader() {
    if (!hero) return;
    const bounds = hero.getBoundingClientRect();
    const edge = header.offsetHeight;
    const overHero = bounds.bottom > edge && !drawer.classList.contains('open');
    header.classList.toggle('over-hero', overHero);
    // Fade the controls as they pass under the fixed links. Leave the film untouched.
    if (overHero && window.scrollY > 0) {
      hero.style.setProperty('--nav-cover', Math.min(edge - bounds.top, window.scrollY * 4) + 'px');
    } else {
      hero.style.removeProperty('--nav-cover');
    }
  }
  if (hero) {
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('pageshow', syncHeader);
    const resize = new ResizeObserver(syncHeader);
    resize.observe(hero);
    resize.observe(header);
  }

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    syncHeader();
  }

  button.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  document.addEventListener('pointerdown', event => {
    if (drawer.classList.contains('open') && !event.target.closest('#site-header')) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (drawer.classList.contains('open') && !event.target.closest('#site-header')) setOpen(false);
  });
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

// Both wordmarks use the same SVG artwork, but look from their own position.
(() => {
  const marks = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pointer = null;
  let frame = 0;

  // Fast close, brief pause, softer release, matching the floating bot.
  const blink = [
    { transform: 'scaleY(1)', easing: 'ease-in-out' },
    { transform: 'scaleY(.19)', offset: .28 },
    { transform: 'scaleY(.19)', offset: .39, easing: 'cubic-bezier(.32,0,.3,1)' },
    { transform: 'scaleY(1)' }
  ];
  function scheduleBlink(mark, wait, second = false) {
    mark.timer = setTimeout(() => {
      const duration = second ? 205 : 222 + Math.random() * 48;
      mark.lids.forEach((lid, index) => {
        lid.animate(blink, { duration, delay: index * 9 });
      });
      const again = !second && Math.random() < .17;
      scheduleBlink(mark, again ? 345 + Math.random() * 80 : 2500 + Math.random() * 3200, again);
    }, wait);
  }

  function look() {
    frame = 0;
    for (const [svg, mark] of marks) {
      if (!mark.active) continue;
      if (!pointer) {
        mark.eyes.style.removeProperty('transform');
        continue;
      }
      // Use the fixed centre, never the moving eyes, as the gaze origin.
      const origin = mark.center.matrixTransform(svg.getScreenCTM());
      const dx = (pointer.x - origin.x) / 114;
      const dy = (pointer.y - origin.y) / 94;
      const distance = Math.hypot(1, dx, dy);
      // Bound the displacement to an ellipse inside the transparent opening.
      const x = 16 * dx / distance;
      const y = 8 * dy / distance;
      mark.eyes.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
    }
  }
  function queueLook() {
    if (!frame) frame = requestAnimationFrame(look);
  }
  function reset() {
    pointer = null;
    queueLook();
  }
  function sync(mark) {
    const active = mark.visible && !document.hidden && !reduced.matches;
    if (mark.active === active) return;
    mark.active = active;
    if (active) {
      scheduleBlink(mark, 1250 + Math.random() * 1700);
      queueLook();
    } else {
      clearTimeout(mark.timer);
      mark.lids.forEach(lid => lid.getAnimations().forEach(anim => anim.cancel()));
      mark.eyes.style.removeProperty('transform');
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const mark = marks.get(entry.target);
      mark.visible = entry.isIntersecting;
      sync(mark);
    }
  });
  document.querySelectorAll('.v2-wordmark .v2-eyes').forEach(eyes => {
    const svg = eyes.ownerSVGElement;
    const { x, y, width, height } = eyes.getBBox();
    const center = new DOMPoint(x + width / 2, y + height / 2);
    marks.set(svg, { eyes, center, lids: eyes.querySelectorAll('rect'), active: false });
    observer.observe(svg);
  });
  if (!marks.size) return;
  window.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY };
    queueLook();
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') reset();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('scroll', () => { if (pointer) queueLook(); }, { passive: true });
  window.addEventListener('resize', queueLook);
  function refresh() {
    pointer = null;
    marks.forEach(sync);
  }
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
})();

// On narrow screens, let a table cell or control take precedence over a floating tool.
(() => {
  const layer = document.querySelector('.footer-tools');
  if (!layer) return;
  const tools = Array.from(layer.children);
  const compact = matchMedia('(max-width: 960px)');
  const gallery = document.getElementById('sim-wall');
  const interactive = '.table-scroll, .paper-overview, .split-heading, .suites-heading, .sim-heading, .settings-strip, .lb-toolbar, .lb-board-head, .lb-hero-track-controls, .db-ridge-lbl, .research-details, .paper-actions, .eval-sheet-actions, a, button, input, select, summary';
  let pending = false;
  function checkClearance() {
    pending = false;
    const galleryBounds = gallery?.getBoundingClientRect();
    const blocked = tools.map(tool => {
      if (tool.matches('.back-to-top:not(.visible)') || !tool.offsetWidth) return false;
      const rect = tool.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      if (galleryBounds && y + 21 >= galleryBounds.top && y - 21 <= galleryBounds.bottom) return true;
      if (!compact.matches) return false;
      return [0, -18, 18].some(dy => document.elementsFromPoint(x, y + dy)
        .some(el => !layer.contains(el) && el.closest(interactive)));
    });
    tools.forEach((tool, i) => tool.classList.toggle('over-content', blocked[i]));
  }
  function schedule() {
    if (pending || (!compact.matches && !gallery)) return;
    pending = true;
    requestAnimationFrame(checkClearance);
  }
  compact.addEventListener('change', checkClearance);
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('scroll', schedule, {passive:true});
  new ResizeObserver(schedule).observe(document.body);
  schedule();
})();
