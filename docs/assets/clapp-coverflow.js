(() => {
  const root = document.querySelector('[data-coverflow]');
  if (!root) return;
  const stage = root.querySelector('.coverflow-stage');
  const cards = Array.from(stage.querySelectorAll('li'));
  const status = root.querySelector('[data-status]');
  let active = 2;
  let pointer = null;
  let suppressClick = false;
  function select(index, focus = false) {
    active = (index + cards.length) % cards.length;
    const spacing = window.innerWidth <= 650 ? 133 : 190;
    cards.forEach((card, i) => {
      let delta = i - active;
      if (delta > cards.length / 2) delta -= cards.length;
      if (delta < -cards.length / 2) delta += cards.length;
      const distance = Math.abs(delta);
      card.style.transform = `translateX(${delta * spacing}px) translateZ(${-distance * 95}px) rotateY(${delta === 0 ? 0 : delta > 0 ? -48 : 48}deg)`;
      card.style.zIndex = String(10 - distance);
      card.style.opacity = distance > 1 ? '.64' : '1';
      card.dataset.active = String(i === active);
      const link = card.querySelector('a');
      link.tabIndex = i === active ? 0 : -1;
      if (i === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    status.textContent = `${cards[active].dataset.title} · ${active + 1} of ${cards.length}`;
    if (focus) cards[active].querySelector('a').focus({preventScroll: true});
  }
  root.classList.add('is-enhanced');
  root.querySelector('.coverflow-controls').hidden = false;
  root.querySelector('[data-previous]').addEventListener('click', () => select(active - 1));
  root.querySelector('[data-next]').addEventListener('click', () => select(active + 1));
  stage.addEventListener('keydown', event => {
    const next = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: cards.length - 1}[event.key];
    if (next !== undefined) {event.preventDefault(); select(next, true);}
  });
  cards.forEach((card, index) => card.querySelector('a').addEventListener('click', event => {
    if (suppressClick) {event.preventDefault(); suppressClick = false; return;}
    if (index !== active) {event.preventDefault(); select(index); return;}
    if (card.querySelector('a').getAttribute('href') === '#about') {
      document.querySelector('#about').open = true;
    }
  }));
  stage.addEventListener('pointerdown', event => {pointer = {x: event.clientX, y: event.clientY}; suppressClick = false;});
  stage.addEventListener('pointerup', event => {
    if (!pointer) return;
    const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    pointer = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      select(active + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener('pointercancel', () => {pointer = null;});
  window.addEventListener('resize', () => select(active));
  select(active);
})();
