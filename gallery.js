for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const panels = Array.from(gallery.querySelectorAll('.switchable'));
  const controls = gallery.querySelector('.switch');
  const buttons = panels.map((panel, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = panel.dataset.label;
    button.setAttribute('aria-controls', panel.id);
    button.addEventListener('click', () => show(index));
    controls.append(button);
    return button;
  });
  function show(selected) {
    panels.forEach((panel, index) => {
      panel.hidden = index !== selected;
      buttons[index].setAttribute('aria-pressed', String(index === selected));
    });
  }
  show(0);
  gallery.classList.add('enhanced');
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
