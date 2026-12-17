(() => {
  const controls = document.querySelector('header .controls');
  const make = (tag, id) => Object.assign(document.createElement(tag), { id });
  const nav = make('nav', 'nav'), tools = make('div', 'tools'), menu = make('button', 'menu-btn');

  ['btn-article', 'btn-quiz', 'btn-next']
    .forEach(id => nav.appendChild(document.getElementById(id)));

  tools.append(
    document.getElementById('btn-shezhire'),
    document.querySelector('.lang-switch'),
    document.getElementById('theme-toggle'),
    document.querySelector('[onclick="locateUser()"]')
  );

  const label = () => menu.textContent = currentLang === 'en' ? '☰ Menu' : '☰ Мәзір';
  label();

  controls.append(nav, document.getElementById('audio-toggle'), menu, tools);

  menu.onclick = () => tools.classList.toggle('open');
  document.addEventListener('click', e => {
    if (e.target.closest('.lang-switch')) label();
    if (!e.target.closest('#menu-btn, #tools')) tools.classList.remove('open');
  });

  // Телефонда карточкаларды төмен тартқанда/басқанда толық ашу
  const sheet = document.getElementById('cards-container');
  let touchStartY = 0;
  if (sheet) {
    sheet.addEventListener('touchstart', e => {
      if (window.innerWidth <= 759) touchStartY = e.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener('touchmove', e => {
      if (window.innerWidth > 759) return;
      const dy = e.touches[0].clientY - touchStartY;
      if (dy > 14) sheet.classList.add('expanded');
      else if (dy < -14) sheet.classList.remove('expanded');
    }, { passive: true });
  }

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();