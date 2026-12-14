(() => {
  'use strict';

  window.setupTaskGallery = ({ tasks, openTaskModal, asset }) => {
    const wall = document.getElementById('sim-wall');
    if (!wall || wall.childElementCount || !tasks.length) return;
    // Use the site's recorded attempts for tasks without a dedicated demo.
    // IDs in rollouts.json are already mapped to the website's task numbers.
    const recordings = {
      H01: 'fastwam', H02: 'xiaomi-r1', H03: 'fastwam', H06: 'fastwam', H07: 'xiaomi-r1', H10: 'pi05',
      O01: 'fastwam', O02: 'xiaomi-r1', O05: 'pi05', O06: 'xiaomi-r1', O08: 'fastwam', O09: 'pi05', O10: 'xr1',
      R02: 'xiaomi-r1', R03: 'xiaomi-r1', R04: 'xiaomi-r1', R06: 'xiaomi-r1', R07: 'xiaomi-r1', R10: 'xiaomi-r1',
      I01: 'fastwam', I02: 'xiaomi-r1', I03: 'fastwam', I05: 'xiaomi-r1', I06: 'xiaomi-r1', I08: 'fastwam', I10: 'pi05'
    };
    tasks = tasks.map(task => {
      const id = task.id.split(' ')[0];
      if (task.video || !recordings[id]) return task;
      return { ...task, video: 'eval_data/rollouts/' + recordings[id] + '/' + id + '.mp4' };
    });
    const section = wall.closest('section');
    const filters = [...section.querySelectorAll('[data-domain]')];
    const toggle = section.querySelector('.sim-motion');
    const main = wall.closest('main');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = reduced.matches;
    let onScreen = false;
    let lanes = [];
    const visibleVideos = new Set();
    const running = () => onScreen && !paused && !document.hidden && !main.inert;

    function updateVideo(video) {
      video.autoplay = running() && visibleVideos.has(video);
      if (video.autoplay) {
        if (!video.hasAttribute('src')) video.src = video.dataset.src;
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) video.pause();
    }

    const videoObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target;
        if (entry.isIntersecting && video.isConnected) visibleVideos.add(video);
        else visibleVideos.delete(video);
        updateVideo(video);
      }
    }, { rootMargin: '120px 0px' });

    function refresh() {
      toggle.classList.toggle('is-paused', paused);
      const label = (paused ? 'Play' : 'Pause') + ' task gallery';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      lanes.forEach(lane => lane.sync());
      visibleVideos.forEach(updateVideo);
    }

    function createCard(task) {
      const card = document.createElement('button');
      card.className = 'sim-card';
      card.type = 'button';
      card.dataset.taskId = task.id;
      card.setAttribute('aria-haspopup', 'dialog');
      const media = document.createElement(task.video ? 'video' : 'img');
      media.setAttribute('aria-hidden', 'true');
      media.draggable = false;
      if (task.video) {
        media.defaultMuted = media.muted = media.loop = media.playsInline = true;
        media.preload = 'none';
        media.poster = asset(task.img);
        media.dataset.src = asset(task.video) + '?v=20261214b';
        videoObserver.observe(media);
      } else {
        media.alt = '';
        media.loading = 'lazy';
        media.src = asset(task.img);
      }
      const labels = document.createElement('span');
      labels.className = 'sim-labels';
      for (const text of [task.cat, task.diff.split(' ')[0]]) {
        const tag = document.createElement('span');
        tag.textContent = text;
        labels.append(tag);
      }
      const caption = document.createElement('span');
      caption.className = 'sim-caption';
      caption.textContent = task.id;
      card.append(media, labels, caption);
      card.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'mouse' || e.buttons) return;
        // Keep edge cards fully in view without shifting the rest of the lane.
        const view = wall.getBoundingClientRect();
        const left = card.parentElement.getBoundingClientRect().left - view.left;
        const width = card.offsetWidth;
        const scale = Math.min(1.6, view.width / width);
        const extra = (scale - 1) * width / 2;
        const dx = Math.max(extra - left, Math.min(0, view.width - left - width - extra));
        card.style.setProperty('--zoom', scale);
        card.style.setProperty('--shift', dx + 'px');
        card.classList.add('is-previewing');
      });
      card.addEventListener('pointerleave', () => card.classList.remove('is-previewing'));
      card.addEventListener('click', () => {
        card.focus({ preventScroll: true });
        openTaskModal(task);
      });
      return card;
    }

    // Each task has one focusable button. Its animation wraps fully off screen,
    // so the visual loop needs neither duplicate cards nor duplicate decoders.
    function createLane(items, row) {
      const lane = document.createElement('div');
      lane.className = 'sim-lane';
      wall.append(lane);
      const direction = row === 1 ? 1 : -1;
      // V1 moves ten cards in 88s, 96s in reverse, or 72s when filtered.
      const step = wall.classList.contains('is-filtered') ? 7200 : row === 1 ? 9600 : 8800;
      const duration = items.length * step;
      const crop = [0.25, 0.68, 0.5][row];
      const frames = ['translateX(-100%)', 'translateX(' + (items.length - 1) * 100 + '%)'];
      if (direction < 0) frames.reverse();
      const cards = items.map(createCard);
      const animations = cards.map((card, i) => {
        const slot = document.createElement('div');
        slot.className = 'sim-slot';
        slot.append(card);
        lane.append(slot);
        const motion = slot.animate({ transform: frames }, { duration, iterations: Infinity });
        motion.pause();
        const offset = (i + 1 - crop) * step;
        motion.currentTime = direction > 0 ? offset : duration - offset;
        return motion;
      });
      let hovering = false;
      let drag = null;
      let moved = false;

      function sync() {
        const play = running() && !hovering && !drag && !lane.querySelector(':focus-visible');
        for (const motion of animations) {
          if (play && motion.playState !== 'running') motion.play();
          if (!play && motion.playState !== 'paused') motion.pause();
        }
      }

      function shift(dx) {
        const dt = direction * dx * step / lane.firstElementChild.getBoundingClientRect().width;
        for (const motion of animations) {
          motion.currentTime = ((motion.currentTime + dt) % duration + duration) % duration;
        }
      }

      lane.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') { hovering = true; sync(); }
      });
      lane.addEventListener('pointerleave', e => {
        hovering = false;
        if (!lane.hasPointerCapture(e.pointerId)) endDrag(e);
        sync();
      });
      lane.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !e.isPrimary) return;
        moved = false;
        drag = { id: e.pointerId, x: e.clientX };
        sync();
      });
      lane.addEventListener('pointermove', e => {
        if (drag?.id !== e.pointerId) return;
        const dx = e.clientX - drag.x;
        if (!moved && Math.abs(dx) < 6) return;
        if (!moved) {
          lane.setPointerCapture(e.pointerId);
          lane.classList.add('is-dragging');
          moved = true;
        }
        shift(dx);
        drag.x = e.clientX;
      });
      function endDrag(e) {
        if (drag?.id !== e.pointerId) return;
        drag = null;
        lane.classList.remove('is-dragging');
        sync();
      }
      lane.addEventListener('pointerup', endDrag);
      lane.addEventListener('pointercancel', endDrag);
      lane.addEventListener('lostpointercapture', endDrag);
      lane.addEventListener('click', e => {
        if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); }
      }, true);
      lane.addEventListener('focusin', e => {
        sync();
        if (!e.target.matches(':focus-visible')) return;
        const bounds = e.target.getBoundingClientRect();
        const view = wall.getBoundingClientRect();
        if (bounds.left < view.left + 4 || bounds.right > view.right - 4) {
          shift((view.left + view.right - bounds.left - bounds.right) / 2);
        }
      });
      lane.addEventListener('focusout', () => queueMicrotask(sync));
      lane.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        const index = cards.indexOf(e.target) + (e.key === 'ArrowLeft' ? -1 : 1);
        cards[(index + cards.length) % cards.length].focus({ preventScroll: true });
      });
      return { sync };
    }

    function render(domain) {
      const all = domain === 'ALL';
      filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.domain === domain)));
      videoObserver.disconnect();
      wall.querySelectorAll('video[src]').forEach(video => {
        video.pause();
        video.removeAttribute('src');
        video.load();
      });
      visibleVideos.clear();
      wall.replaceChildren();
      wall.classList.toggle('is-filtered', !all);
      const groups = [[], [], []];
      if (all) {
        // Lead with the original three rows, then distribute all remaining tasks.
        const lead = [['H07','H04','O04','H06','H08'], ['R09','R04','O06','R07','R08'], ['I06','I04','R01','I09','I07']];
        const remaining = new Map(tasks.map(task => [task.id.split(' ')[0], task]));
        lead.forEach((codes, row) => codes.forEach(code => {
          if (remaining.has(code)) groups[row].push(remaining.get(code));
          remaining.delete(code);
        }));
        [...remaining.values()].forEach((task, i) => groups[i % 3].push(task));
      } else {
        groups[0] = tasks.filter(task => task.cat === domain);
      }
      lanes = groups.filter(group => group.length).map(createLane);
      refresh();
    }

    filters.forEach(btn => btn.addEventListener('click', () => {
      if (btn.getAttribute('aria-pressed') !== 'true') render(btn.dataset.domain);
    }));
    toggle.addEventListener('click', () => { paused = !paused; refresh(); });
    reduced.addEventListener('change', () => { paused = reduced.matches; refresh(); });
    document.addEventListener('visibilitychange', refresh);
    new MutationObserver(refresh).observe(main, { attributes: true, attributeFilter: ['inert'] });
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; refresh(); }, { rootMargin: '120px 0px' }).observe(wall);
    render('ALL');
  };
})();
