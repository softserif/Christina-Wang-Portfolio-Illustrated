/* Homepage interactions. All projects remain available through the index. */
(() => {
  const featured = ['arthregen','alice','tideglass','softserif'].map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const board = document.querySelector('#play-board');
  const tiles = document.querySelector('#board-tiles');
  const selectedLink = document.querySelector('#board-project');
  const status = document.querySelector('#board-status');
  const original = [
    {x: .03, y: .14, angle: -7}, {x: .35, y: .82, angle: 5},
    {x: .63, y: .08, angle: -4}, {x: .97, y: .74, angle: 7}
  ];
  let positions = original.map(p => ({...p})), selected = 0, topLayer = 4;
  const buttons = [];
  function bounds(i) {
    const tile = buttons[i];
    const margin = 13;
    return {x: Math.max(1, board.clientWidth - tile.offsetWidth - margin * 2),
      y: Math.max(1, board.clientHeight - tile.offsetHeight - margin * 2), margin};
  }
  function place(i) {
    const b = bounds(i), p = positions[i], tile = buttons[i];
    tile.style.left = (b.margin + p.x * b.x) + 'px';
    tile.style.top = (b.margin + p.y * b.y) + 'px';
    tile.style.setProperty('--angle', p.angle + 'deg');
  }
  function select(i) {
    selected = i;
    buttons.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    buttons[i].style.zIndex = ++topLayer;
    selectedLink.textContent = featured[i].title;
    selectedLink.href = 'project.html?id=' + encodeURIComponent(featured[i].id);
  }
  function move(i, x, y) {
    const b = bounds(i);
    positions[i].x = Math.max(0, Math.min(1, x / b.x));
    positions[i].y = Math.max(0, Math.min(1, y / b.y));
    place(i);
  }
  featured.forEach((p, i) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'board-tile';
    tile.setAttribute('aria-label', 'Select or move ' + p.title);
    tile.innerHTML = '<span class="tile-art">' + artwork(p) + '</span><span class="tile-caption">' + escapeHTML(p.title) + '</span>';
    tiles.append(tile);
    buttons.push(tile);
    let drag = null;
    tile.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      select(i);
      const b = bounds(i);
      drag = {id: e.pointerId, x: e.clientX, y: e.clientY,
        left: positions[i].x * b.x, top: positions[i].y * b.y};
      tile.setPointerCapture(e.pointerId);
      tile.classList.add('moving');
    });
    tile.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      move(i, drag.left + e.clientX - drag.x, drag.top + e.clientY - drag.y);
    });
    const stop = () => { drag = null; tile.classList.remove('moving'); };
    tile.addEventListener('pointerup', stop);
    tile.addEventListener('pointercancel', stop);
    tile.addEventListener('lostpointercapture', stop);
    tile.addEventListener('click', () => select(i));
    tile.addEventListener('keydown', e => {
      const directions = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
      if (!directions[e.key]) return;
      e.preventDefault();
      select(i);
      const b = bounds(i), d = directions[e.key], step = e.shiftKey ? 32 : 10;
      move(i, positions[i].x * b.x + d[0] * step, positions[i].y * b.y + d[1] * step);
      status.textContent = featured[i].title + ' moved.';
    });
  });
  function arrange() { buttons.forEach((_, i) => place(i)); }
  function resetLayers() {
    topLayer = 4;
    buttons.forEach((b, i) => { b.style.zIndex = i + 1; });
  }
  document.querySelector('#board-reset').addEventListener('click', () => {
    positions = original.map(p => ({...p}));
    resetLayers(); arrange(); select(0);
    status.textContent = 'Composition reset.';
  });
  document.querySelector('#board-shuffle').addEventListener('click', () => {
    const slots = original.map(p => ({...p}));
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    positions = slots.map(p => ({...p, angle: p.angle + (Math.random() * 4 - 2)}));
    resetLayers(); arrange(); select(selected);
    status.textContent = 'Composition shuffled.';
  });
  resetLayers(); arrange(); select(0);
  if ('ResizeObserver' in window) new ResizeObserver(arrange).observe(board);
  else window.addEventListener('resize', arrange);

  const canvas = document.querySelector('#type-canvas');
  const specimen = document.querySelector('#type-specimen');
  const text = document.querySelector('#type-text');
  const weight = document.querySelector('#type-weight');
  const track = document.querySelector('#type-track');
  const animate = document.querySelector('#type-animate');
  const italic = document.querySelector('#type-italic');
  const optionGroups = [...document.querySelectorAll('[data-type-options]')];
  function fitType() {
    specimen.style.fontSize = '';
    const size = parseFloat(getComputedStyle(specimen).fontSize);
    const available = canvas.clientWidth * .86;
    if (specimen.scrollWidth > available) specimen.style.fontSize = (size * available / specimen.scrollWidth) + 'px';
  }
  function updateType() {
    specimen.textContent = text.value || ' ';
    specimen.style.setProperty('--weight', weight.value);
    specimen.style.setProperty('--tracking', (Number(track.value) / 100) + 'em');
    document.querySelector('#weight-value').textContent = weight.value;
    document.querySelector('#track-value').textContent = track.value;
    fitType();
  }
  function choose(group, option) {
    const key = group.dataset.typeOptions;
    canvas.dataset[key] = option;
    [...group.querySelectorAll('button')].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.option === option)));
    if (key === 'face') fitType();
  }
  optionGroups.forEach(group => group.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', () => choose(group, b.dataset.option));
  }));
  [text, weight, track].forEach(input => input.addEventListener('input', updateType));
  function setItalic(on) {
    canvas.dataset.italic = String(on);
    italic.setAttribute('aria-pressed', String(on));
    fitType();
  }
  italic.addEventListener('click', () => setItalic(canvas.dataset.italic !== 'true'));
  function setAnimation(on) {
    canvas.classList.toggle('is-animated', on);
    animate.setAttribute('aria-pressed', String(on));
    animate.textContent = on ? 'Pause' : 'Animate';
  }
  animate.addEventListener('click', () => setAnimation(animate.getAttribute('aria-pressed') !== 'true'));
  document.querySelector('#type-reset').addEventListener('click', () => {
    text.value = 'CW'; weight.value = '500'; track.value = '-6';
    optionGroups.forEach(group => choose(group, group.dataset.typeOptions === 'face' ? 'manrope' : 'paper'));
    setItalic(false); setAnimation(false); updateType();
    motionPreference();
  });
  function motionPreference() {
    animate.disabled = reduced.matches;
    if (reduced.matches) { setAnimation(false); animate.textContent = 'Motion off'; }
    else if (animate.getAttribute('aria-pressed') !== 'true') animate.textContent = 'Animate';
  }
  reduced.addEventListener('change', motionPreference);
  motionPreference();
  if ('ResizeObserver' in window) new ResizeObserver(fitType).observe(canvas);
  else window.addEventListener('resize', fitType);
  updateType();
})();
