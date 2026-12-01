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
