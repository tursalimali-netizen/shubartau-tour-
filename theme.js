(() => {
  const controls = document.querySelector('header .controls');
  const make = (tag, id) => Object.assign(document.createElement(tag), { id });
  const nav = make('nav', 'nav'), tools = make('div', 'tools'), menu = make('button', 'menu-btn');

  // 4 негізгі бөлім
  ['btn-article', 'btn-shezhire', 'btn-quiz', 'btn-next']
    .forEach(id => nav.appendChild(document.getElementById(id)));

  // Мәзір ішінде тек қосымша баптаулар (Әуен сыртта қалады!)
  tools.append(
    document.querySelector('.lang-switch'),
    document.getElementById('theme-toggle'),
    document.querySelector('[onclick="locateUser()"]')
  );

  const label = () => menu.textContent = currentLang === 'en' ? '☰ Menu' : '☰ Мәзір';
  label();

  // Реті: [4 бөлім] [🔊 Әуен] [☰ Мәзір]
  controls.append(nav, document.getElementById('audio-toggle'), menu, tools);

  menu.onclick = () => tools.classList.toggle('open');
  document.addEventListener('click', e => {
    if (e.target.closest('.lang-switch')) label();
    if (!e.target.closest('#menu-btn, #tools')) tools.classList.remove('open');
  });

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();