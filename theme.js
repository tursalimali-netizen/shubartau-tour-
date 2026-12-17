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

  // Телефонда авторлар блогын беттің ең төменгі бөлігіне орналастыру (төменге түскенде ашылады)
  const placeCredits = () => {
    const credits = document.querySelector('.credits-box');
    const sheet = document.getElementById('cards-container');
    if (!credits || !sheet) return;
    if (window.innerWidth <= 759) {
      if (credits.parentElement !== document.body) document.body.appendChild(credits);
    } else {
      if (credits.parentElement !== sheet) sheet.appendChild(credits);
    }
  };
  placeCredits();
  window.addEventListener('resize', placeCredits);

  menu.onclick = () => tools.classList.toggle('open');
  document.addEventListener('click', e => {
    if (e.target.closest('.lang-switch')) label();
    if (!e.target.closest('#menu-btn, #tools')) tools.classList.remove('open');
  });

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();