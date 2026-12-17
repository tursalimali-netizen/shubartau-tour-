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

  // Тек төменгі #nav панелін жоғары көтергенде авторлар блогы шығады, төмен түсіргенде жабылады
  const credits = document.querySelector('.credits-box');
  let navStartY = 0;
  if (credits) {
    nav.addEventListener('touchstart', e => {
      if (window.innerWidth <= 759) navStartY = e.touches[0].clientY;
    }, { passive: true });

    nav.addEventListener('touchmove', e => {
      if (window.innerWidth > 759) return;
      const dy = navStartY - e.touches[0].clientY;
      if (dy > 16) credits.classList.add('open');
      else if (dy < -16) credits.classList.remove('open');
    }, { passive: true });

    document.addEventListener('click', e => {
      if (window.innerWidth > 759) return;
      if (!e.target.closest('.credits-box, #nav')) credits.classList.remove('open');
    });
  }

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();