// Inspired by a directional highlight flicker, adapted to the Wonderland palette.
// No content is hidden; only short, low-contrast word color pulses are animated.
(() => {
  'use strict';
  const targets = [...document.querySelectorAll('[data-highlight-flicker]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const states = new Map();
  let scheduled = false;

  function prepare(el) {
    el.classList.remove('flicker-playing');
    // Keep nested emphasis and explicit line breaks in the original heading.
    if (!el.querySelector('.flicker-word')) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        if (walker.currentNode.textContent.trim()) nodes.push(walker.currentNode);
      }
      for (const node of nodes) {
        const fragment = document.createDocumentFragment();
        const rest = getComputedStyle(node.parentElement).color;
        for (const token of node.textContent.split(/(\s+)/)) {
          if (!token) continue;
          if (/^\s+$/.test(token)) {
            fragment.append(document.createTextNode(token));
          } else {
            const word = document.createElement('span');
            word.className = 'flicker-word';
            word.textContent = token;
            word.style.setProperty('--flicker-rest', rest);
            fragment.append(word);
          }
        }
        node.replaceWith(fragment);
      }
    }
    const words = [...el.querySelectorAll('.flicker-word')];
    // Headings use a slower cadence; body text is a light wave, not a strobe.
    const body = el.dataset.highlightFlicker === 'copy';
    const cadence = body ? Math.min(50, 1200 / Math.max(1, words.length - 1)) : 150;
    const offset = el.matches('.wonder-subtitle') ? 300 : 100;
    words.forEach((word, i) => {
      const variation = [0, 27, 8, 38, 16][i % 5];
      word.style.setProperty('--flicker-delay', (offset + Math.round(i * cadence + variation)) + 'ms');
    });
    states.set(el, { played: false });
  }

  function update() {
    scheduled = false;
    if (motion.matches) return;
    const vh = window.innerHeight;
    const nav = document.querySelector('.topbar');
    const safeTop = nav && getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0;
    for (const el of targets) {
      const state = states.get(el);
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -35 || rect.top > vh + 35) {
        if (state.played) {
          state.played = false;
          el.classList.remove('flicker-playing');
        }
        continue;
      }
      if (state.played || rect.bottom <= safeTop || rect.top >= vh * .84) continue;
      const intro = el.closest('.wonder-intro');
      if (intro && (document.documentElement.classList.contains("hero-opening") || Number(getComputedStyle(intro).opacity) < .55)) continue;
      // Do not animate under the existing chapter shutters; wait until
      // the strip transition is almost fully open or the user focuses the section.
      const section = el.closest('.has-chapter-stripes');
      const curtain = section?.querySelector('.chapter-stripes');
      if (curtain && getComputedStyle(curtain).visibility !== 'hidden' &&
          Number(curtain.dataset.progress || '0') < .82) continue;
      state.played = true;
      el.classList.add('flicker-playing');
    }
  }
  function queue() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  targets.forEach(prepare);
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  addEventListener('pageshow', queue);
  addEventListener('heroopeningend', queue);
  // The existing bilingual switch replaces textContent, so re-apply spans after it.
  document.querySelector('#language')?.addEventListener('click', () => {
    queueMicrotask(() => {
      targets.filter(el => el.hasAttribute('data-en')).forEach(prepare);
      queue();
    });
  });
  motion.addEventListener('change', () => {
    if (motion.matches) targets.forEach(el => {
      el.classList.remove('flicker-playing');
      states.get(el).played = false;
    });
    else queue();
  });
  queue();
})();
