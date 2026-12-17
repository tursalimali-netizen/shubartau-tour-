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

  // Телефонда төменге тартқанда авторлар блогын шығару, жоғары тартқанда жасыру
  const credits = document.querySelector('.credits-box');
  let touchStartY = 0;
  if (credits) {
    document.addEventListener('touchstart', e => {
      if (window.innerWidth <= 759) touchStartY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchmove', e => {
      if (window.innerWidth > 759) return;
      const dy = e.touches[0].clientY - touchStartY;
      if (dy > 24) credits.classList.add('revealed');
      else if (dy < -24) credits.classList.remove('revealed');
    }, { passive: true });
  }

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();