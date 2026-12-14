// Overview media and track explorer
(() => {
  const byId = id => document.getElementById(id);
  const music = byId('hero-bgm-audio');
  const sound = byId('bgm-toggle-btn');
  const film = byId('film');
  const movie = film.querySelector('video');
  const tracks = ['advertising', 'technology', 'focus'];
  let song = 0;
  let resumeMusic = false;
  music.volume = .25;
  const play = media => media.play().catch(() => { /* Playback can require a new user gesture. */ });
  function playMusic() {
    music.src = 'assets/hero-slices/bgm/bgm_' + tracks[song] + '.mp3';
    play(music);
  }
  function soundState() {
    const on = !music.paused;
    byId('bgm-dock').classList.toggle('is-playing', on);
    byId('bgm-label').textContent = on ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(on));
  }
  ['play', 'pause', 'error'].forEach(event => music.addEventListener(event, soundState));
  sound.addEventListener('click', () => {
    if (!music.src) playMusic();
    else if (music.paused) play(music);
    else music.pause();
  });
  byId('bgm-next-btn').addEventListener('click', () => {
    song = (song + 1) % tracks.length;
    playMusic();
  });
  document.querySelector('.js-watch-full-btn').addEventListener('click', () => {
    resumeMusic = !music.paused;
    music.pause();
    film.showModal();
    syncMedia();
    play(movie);
  });
  film.addEventListener('click', event => { if (event.target === film) film.close(); });
  film.addEventListener('close', () => {
    movie.pause();
    syncMedia();
    if (resumeMusic) play(music);
  });

  const reel = byId('hero-reel');
  const strip = byId('suites-accordion-strip');
  const settings = Array.from(strip.querySelectorAll('.setting'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const autoplay = new Map();
  const cover = card => card.querySelector('.setting-cover');
  let selected = 0;
  let inView = false;
  let reelInView = true;
  let hoverTimer;

  // Only start a demo when its panel is visible. An explicit pause survives tab changes.
  function playback(video, visible) {
    if (!visible || film.open || document.hidden || !autoplay.get(video)) {
      if (!video.paused) video.pause();
      return;
    }
    if (!video.src) video.src = video.dataset.src;
    if (video.paused) play(video);
  }
  function syncMedia() {
    playback(reel, reelInView);
    settings.forEach((card, i) => playback(card.querySelector('video'), i === selected && inView));
  }
  function wireTransport(video, button, name) {
    autoplay.set(video, !reduced.matches);
    function describe() {
      const label = (video.paused ? 'Play ' : 'Pause ') + name;
      button.setAttribute('aria-label', label);
      button.title = label;
      button.classList.toggle('is-playing', !video.paused);
    }
    video.addEventListener('play', describe);
    video.addEventListener('pause', describe);
    video.addEventListener('error', describe);
    button.addEventListener('click', () => {
      autoplay.set(video, video.paused);
      syncMedia();
    });
    describe();
  }

  function select(index) {
    clearTimeout(hoverTimer);
    if (index === selected) return;
    selected = index;
    settings.forEach((card, i) => {
      const open = i === selected;
      card.classList.toggle('is-open', open);
      cover(card).setAttribute('aria-expanded', String(open));
      card.querySelector('.setting-body').inert = !open;
    });
    syncMedia();
  }

  reel.autoplay = false;
  wireTransport(reel, byId('reel-toggle'), 'highlights');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 921px)');
  settings.forEach((card, i) => {
    const key = card.dataset.setting;
    const button = cover(card);
    const name = card.querySelector('.setting-name').textContent;
    wireTransport(card.querySelector('video'), card.querySelector('.video-transport'), name + ' demonstration');
    const results = window.HUMANOIDDOJO_DATA.leaderboard[key === 'main' ? 'sim' : key];
    // Use the same SR leader as the mountain, breaking ties by progress score.
    const best = [...results].sort((a,b) => b.sr - a.sr || b.score - a.score)[0];
    const label = key === 'tac' ? 'Dex3-1' : 'SOTA';
    card.querySelector('.setting-best').textContent =
      label + ' · ' + best.sr.toFixed(1) + '% SR' + (key === 'real' ? '' : ' · ' + best.score.toFixed(1) + ' PS');

    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      const next = {ArrowRight: i+1, ArrowDown: i+1, ArrowLeft: i-1, ArrowUp: i-1, Home: 0, End: settings.length-1}[event.key];
      if (next == null) return;
      event.preventDefault();
      select((next + settings.length) % settings.length);
      cover(settings[selected]).focus({preventScroll: true});
    });
    // Open deliberately hovered previews, never a panel sliding under a stationary pointer.
    button.addEventListener('pointermove', event => {
      if (i === selected || !finePointer.matches || event.pointerType !== 'mouse') return;
      if (event.movementX === 0 && event.movementY === 0) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => select(i), 145);
    });
    button.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.target === reel) reelInView = entry.isIntersecting;
      else inView = entry.isIntersecting;
    });
    syncMedia();
  });
  observer.observe(reel);
  observer.observe(strip);
  document.addEventListener('visibilitychange', syncMedia);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      autoplay.forEach((_, video) => autoplay.set(video, false));
      syncMedia();
    }
  });
  syncMedia();
  function revealDetails() {
    if (!['#cite','#institutions'].includes(location.hash)) return;
    const details = byId(location.hash.slice(1));
    details.open = true;
    requestAnimationFrame(() => details.querySelector('summary').scrollIntoView({block: 'start'}));
  }
  revealDetails();
  window.addEventListener('hashchange', revealDetails);
})();
