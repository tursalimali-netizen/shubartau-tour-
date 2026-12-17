(() => {
  const controls = document.querySelector('header .controls');
  const make = (tag, id) => Object.assign(document.createElement(tag), { id });
  const nav = make('nav', 'nav'), tools = make('div', 'tools'), menu = make('button', 'menu-btn');

  // Бар батырмалар тек орнын ауыстырады, функциялары сақталады
  ['btn-article', 'btn-shezhire', 'btn-quiz', 'btn-next']
    .forEach(id => nav.appendChild(document.getElementById(id)));
  tools.append(
    document.querySelector('.lang-switch'),
    document.getElementById('theme-toggle'),
    document.getElementById('audio-toggle'),
    document.querySelector('[onclick="locateUser()"]')
  );
  const label = () => menu.textContent = currentLang === 'en' ? '☰ Menu' : '☰ Мәзір';
  label();
  controls.append(nav, menu, tools);

  menu.onclick = () => tools.classList.toggle('open');
  document.addEventListener('click', e => {
    if (e.target.closest('.lang-switch')) label();
    if (!e.target.closest('#menu-btn, #tools')) tools.classList.remove('open');
  });

  map.invalidateSize();
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();
