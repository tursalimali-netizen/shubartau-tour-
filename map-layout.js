(() => {
  // Селекторлар (қажет болса осында ғана түзетіңіз)
  const CFG = { frame: '.map-frame', cards: '#cards-container', toggle: '.panel-toggle, #panel-toggle' };

  const frame = document.querySelector(CFG.frame);
  const cards = document.querySelector(CFG.cards);
  if (!frame || !cards) { console.warn('map-layout: .map-frame немесе панель табылмады'); return; }
  const mapEl = map.getContainer();

  // Элементтің рамканың тікелей баласы болатын атасын табу (рамкада болмаса, ішіне көшіру)
  const childOfFrame = el => {
    if (!frame.contains(el)) { frame.appendChild(el); return el; }
    while (el.parentElement && el.parentElement !== frame) el = el.parentElement;
    return el;
  };
  const mapRoot = childOfFrame(mapEl);
  const panelRoot = childOfFrame(cards);
  mapRoot.classList.add('map-root');
  panelRoot.classList.add('panel-root');
  panelRoot.id = panelRoot.id || 'places-panel';

  // Батырма: ескі логикасын алып тастап, рамка ішіне қою
  let btn = document.querySelector(CFG.toggle);
  if (btn) { const c = btn.cloneNode(true); c.removeAttribute('onclick'); btn.replaceWith(c); btn = c; }
  else { btn = document.createElement('button'); btn.type = 'button'; btn.textContent = '☰ Тарихи нысандар'; }
  btn.classList.add('panel-toggle');
  frame.appendChild(btn);
  btn.setAttribute('aria-controls', panelRoot.id);

  const setOpen = open => {
    frame.classList.toggle('panel-open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => setOpen(!frame.classList.contains('panel-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  map.on('click', () => { if (innerWidth < 760) setOpen(false); });
  setOpen(false);

  // Карта өлшемін Leaflet-пен синхрондау: ResizeObserver кадр сайын, transitionend соңында
  let raf = 0;
  const sync = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => map.invalidateSize({ pan: false })); };
  new ResizeObserver(sync).observe(mapRoot);
  mapRoot.addEventListener('transitionend', e => { if (e.target === mapRoot && e.propertyName === 'left') sync(); });
  ['resize', 'orientationchange', 'load'].forEach(ev => addEventListener(ev, sync));

  map.invalidateSize({ pan: false });
  map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
})();
