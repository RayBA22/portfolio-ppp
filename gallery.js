const wallDemo = document.querySelector('[data-wall-demo]');
if (wallDemo) {
  const move = wallDemo.querySelector('.wall-move');
  const squares = [...wallDemo.querySelectorAll('.square')];
  const explanation = wallDemo.querySelector('.diagram-note');
  move.hidden = false;
  move.addEventListener('click', () => {
    const position = squares[2].classList.contains('blocked') ? 4 : 2;
    squares.forEach((square, i) => {
      square.classList.toggle('blocked', i === position);
      square.classList.toggle('reachable', i > 0 && i < position);
    });
    const next = position === 4 ? 'c4' : 'e4';
    move.textContent = 'Déplacer le mur en ' + next;
    explanation.textContent = 'Mur en ' + squares[position].dataset.file +
      '. Depuis a4, la tour peut avancer jusqu’en ' + squares[position - 1].dataset.file + ' sur cette rangée.';
  });
}

const filters = document.querySelector('[data-filters]');
if (filters) {
  const cards = [...document.querySelectorAll('.card[data-domains]')];
  const buttons = [...filters.querySelectorAll('button')];
  const status = document.getElementById('result-count');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const domain = button.dataset.filter;
      for (const card of cards) {
        card.hidden = domain !== 'all' && !card.dataset.domains.split(' ').includes(domain);
      }
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      status.textContent = cards.filter(card => !card.hidden).length + ' réalisations affichées.';
    });
  }
  filters.hidden = false;
}

const menu = document.querySelector('.project-menu');
if (menu) {
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
