(() => {
  const canvas = document.querySelector('[data-wavefield]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const width = 220, height = 140, size = width * height;
  canvas.width = width; canvas.height = height;
  let previous = new Float32Array(size), current = new Float32Array(size), next = new Float32Array(size);
  const speed = new Float32Array(size), damping = new Float32Array(size);
  const pixels = ctx.createImageData(width, height);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = true, step = 0, nextPulse = 200, last = 0, sources = [];
  const toggle = document.querySelector('[data-wave-toggle]');
  const medium = document.querySelector('[data-wave-medium]');
  function configure() {
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const fast = medium.value === 'layered' && y > height * .52 + Math.sin(x / 45) * 7;
      speed[i] = fast ? .42 : .19; // Squared speeds satisfy the 2-D finite-difference stability bound.
      const edge = Math.min(x, y, width - x - 1, height - y - 1);
      damping[i] = edge < 16 ? .90 + edge * .006 : .998;
    }
  }
  function addSource(x = width * .35, y = height * .28) {
    sources.push({x: Math.max(2, Math.min(width - 3, Math.round(x))), y: Math.max(2, Math.min(height - 3, Math.round(y))), start: step});
    if (paused) {for (let i = 0; i < 25; i++) advance(); paint();}
  }
  function advance() {
    for (let y = 1; y < height - 1; y++) for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      next[i] = (2 * current[i] - previous[i] + speed[i] * (current[i - 1] + current[i + 1] + current[i - width] + current[i + width] - 4 * current[i])) * damping[i];
    }
    for (const source of sources) {
      const t = (step - source.start - 7) / 4;
      if (Math.abs(t) < 5) next[source.y * width + source.x] += (1 - 2 * t * t) * Math.exp(-t * t) * .7;
    }
    sources = sources.filter(source => step - source.start < 30);
    [previous, current, next] = [current, next, previous]; step++;
  }
  function paint() {
    for (let i = 0; i < size; i++) {
      const value = Math.tanh(current[i] * 10), a = Math.abs(value), fast = speed[i] > .3;
      const base = fast ? [20, 47, 53] : [12, 30, 38], target = value > 0 ? [246, 187, 79] : [86, 202, 215];
      for (let c = 0; c < 3; c++) pixels.data[4 * i + c] = Math.round(base[c] + (target[c] - base[c]) * a);
      pixels.data[4 * i + 3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
    ctx.strokeStyle = 'rgba(216,233,223,.09)'; ctx.lineWidth = .4;
    for (let x = 20; x < width; x += 20) {ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();}
    for (let y = 20; y < height; y += 20) {ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();}
  }
  function reset() {previous.fill(0); current.fill(0); next.fill(0); sources = []; step = 0; nextPulse = 200; configure(); addSource(); if (!paused) {for(let i=0;i<35;i++)advance();paint();}}
  function syncButton() {toggle.textContent = paused ? 'Play' : 'Pause'; toggle.setAttribute('aria-label', paused ? 'Play wavefield' : 'Pause wavefield');}
  toggle.addEventListener('click', () => {paused = !paused; syncButton();});
  document.querySelector('[data-wave-reset]').addEventListener('click', reset);
  document.querySelector('[data-wave-source]').addEventListener('click', () => addSource(width * .68, height * .25));
  medium.addEventListener('change', reset);
  canvas.addEventListener('pointerdown', event => {const box = canvas.getBoundingClientRect(); addSource((event.clientX - box.left) / box.width * width, (event.clientY - box.top) / box.height * height);});
  reduced.addEventListener('change', event => {if (event.matches) {paused = true; syncButton();}});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {visible = entries[0].isIntersecting;}).observe(canvas);
  function frame(now) {
    if (!paused && visible && !document.hidden && now - last > 32) {if (step >= nextPulse) {addSource(); nextPulse = step + 200;} advance(); advance(); paint(); last = now;}
    requestAnimationFrame(frame);
  }
  reset(); syncButton(); canvas.dataset.ready = 'true'; canvas.closest('.wavefield-panel').classList.add('wavefield-ready'); requestAnimationFrame(frame);
})();
