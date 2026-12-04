const track = document.getElementById('visit-topics');

if (track) {
  const previous = document.querySelector('.visit-prev');
  const next = document.querySelector('.visit-next');
  const playback = document.querySelector('.visit-playback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let autoplay = !reducedMotion.matches;
  let hovered = false;
  let animation = 0;
  let position = track.scrollLeft;
  let direction = 1;
  let lastFrame = 0;

  previous.hidden = false;
  next.hidden = false;
  playback.hidden = false;

  const maxScroll = () => track.scrollWidth - track.clientWidth;

  const updateArrows = () => {
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= maxScroll() - 1));
  };

  const animate = time => {
    const end = maxScroll();
    position = Math.max(0, Math.min(end, position + direction * Math.min(50, time - lastFrame) * 0.038));
    if (position === end) direction = -1;
    if (position === 0) direction = 1;
    track.scrollLeft = position;
    lastFrame = time;
    animation = requestAnimationFrame(animate);
  };

  const syncAnimation = () => {
    if (!autoplay || hovered || track.contains(document.activeElement) || document.hidden || maxScroll() <= 1) {
      cancelAnimationFrame(animation);
      animation = 0;
    } else if (!animation) {
      position = track.scrollLeft;
      lastFrame = performance.now();
      animation = requestAnimationFrame(animate);
    }
  };

  const setAutoplay = enabled => {
    autoplay = enabled;
    playback.textContent = enabled ? 'Pause' : 'Play';
    playback.setAttribute('aria-label', enabled ? 'Pause automatic scrolling' : 'Play automatic scrolling');
    syncAnimation();
  };

  const scroll = (button, step) => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    setAutoplay(false);
    track.scrollBy({
      left: step * track.clientWidth * 0.8,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };

  previous.addEventListener('click', () => scroll(previous, -1));
  next.addEventListener('click', () => scroll(next, 1));
  playback.addEventListener('click', () => setAutoplay(!autoplay));
  track.addEventListener('scroll', updateArrows, { passive: true });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    syncAnimation();
  });
  track.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    syncAnimation();
  });
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') setAutoplay(false);
  });
  track.addEventListener('focusin', syncAnimation);
  track.addEventListener('focusout', () => queueMicrotask(syncAnimation));
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setAutoplay(false);
  });
  document.addEventListener('visibilitychange', syncAnimation);
  window.addEventListener('resize', () => {
    updateArrows();
    syncAnimation();
  });
  updateArrows();
  setAutoplay(autoplay);
}

const subject = document.getElementById('enquiry-subject');

if (subject) {
  const reason = new URLSearchParams(window.location.search).get('reason');
  const option = Array.from(subject.options).find(item => item.dataset.reason === reason);
  if (option) subject.value = option.value;
}
