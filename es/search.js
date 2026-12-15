/* Maison Nakûr — recherche sur tout le site (sans serveur).
   Ajoute une loupe « Rechercher » dans l'en-tête de chaque page.
   Raccourcis : « / » ou Ctrl+K (Cmd+K sur Mac) pour ouvrir, Échap pour fermer. */
(function () {
  // ===== Index du site : ajouter une ligne ici pour chaque nouveau contenu =====
  const INDEX = [
    // Produits
    { t: 'Hilal — cuerno de gacela', d: 'Almendra, azahar y cáñamo tostado. Alérgenos: gluten, almendra, leche.', k: 'cuerno gacela kaab ghzal almendra media luna pasteleria corne gazelle', u: 'index.html#creations', c: 'Creación' },
    { t: 'Ghriba de las Cumbres', d: 'Ghriba tierna y craquelada con miel de montaña. Alérgenos: gluten, leche, huevo.', k: 'ghriba galleta miel montaña tierna cumbres', u: 'index.html#creations', c: 'Creación' },
    { t: 'Sellou de la Bahía', d: 'Harina tostada, almendras, sésamo y semillas de cáñamo, en tarro de 250 g. Alérgenos: gluten, almendra, sésamo, leche.', k: 'sellou sfouf slilou tarro ramadan sesamo bahia', u: 'index.html#creations', c: 'Creación' },
    { t: 'Briouate Badis', d: 'Hoja crujiente, almendra y miel. Para componer en su caja.', k: 'briouate briwat almendra miel hoja', u: 'composer.html', c: 'Creación' },
    { t: 'Makrout del Rif', d: 'Sémola, pasta de dátiles y miel. Para componer en su caja.', k: 'makrout maqrout semola datil', u: 'composer.html', c: 'Creación' },
    { t: 'Fekkas Nakûr', d: 'Crujiente de almendras y semillas. Para componer en su caja.', k: 'fekkas fakkas crujiente biscotti almendra', u: 'composer.html', c: 'Creación' },
    { t: 'Estuche Mediterráneo — 6 piezas', d: 'Un detalle, una bienvenida en la habitación de hotel.', k: 'estuche caja pequeña 6 piezas bienvenida habitacion mediterraneo', u: 'composer.html', c: 'Caja' },
    { t: 'Caja de la Bahía — 12 piezas', d: 'Para compartir en casa o regalar.', k: 'caja mediana 12 piezas compartir bahia', u: 'composer.html', c: 'Caja' },
    { t: 'Caja Emir — 24 piezas', d: 'La colección completa: fiestas, grandes mesas y regalos de empresa.', k: 'caja emir grande 24 piezas prestigio lujo', u: 'index.html#creations', c: 'Caja' },

    // Services
    { t: 'Componer mi caja', d: 'Elija el tamaño y llénela pieza a pieza, para regalar o para usted.', k: 'componer personalizar pedir reserva caja regalo para mi cinta tarjeta', u: 'composer.html', c: 'Servicio' },
    { t: 'El Estuche que cuenta', d: 'Un mensaje secreto en la caja, revelado por código QR, y la historia del lote.', k: 'mensaje secreto tarjeta codigo qr sobre sorpresa historia lote artesana', u: 'ecrin.html', c: 'Servicio' },
    { t: 'Tarjeta regalo', d: 'Regale un importe para gastar en la web gracias a un código personal (lista de espera).', k: 'tarjeta regalo bono regalar importe codigo cumpleaños', u: 'bon-cadeau.html', c: 'Servicio' },
    { t: 'Cupones de descuento', d: 'Descargue un cupón con código QR, para presentar en las tiendas asociadas.', k: 'descuento promo promocion rebaja cupon codigo qr tienda', u: 'bons-de-reduction.html', c: 'Servicio' },
    { t: 'Verificar un cupón (comerciantes)', d: 'Escanee el código QR o introduzca el código del cupón para verificarlo.', k: 'verificar cupon comerciante caja escanear codigo', u: 'bons-de-reduction.html', c: 'Profesionales' },

    // La Maison
    { t: 'La Maison Nakûr', d: 'Una casa de pastelería de Alhucemas, llamada así por el emirato de Nakûr (Nekor).', k: 'maison casa historia nekor nakur emirato alhucemas al hoceima rif quienes somos', u: 'index.html#maison', c: 'La Maison' },
    { t: 'Las artesanas de Alhucemas', d: 'Cada pieza está elaborada a mano por mujeres de la región, en nuestro taller.', k: 'artesanas mujeres taller hecho a mano empleo local', u: 'index.html#maison', c: 'La Maison' },
    { t: 'Del mar a la semilla — vídeo del Rif', d: 'Vuelo sobre las terrazas del Rif de donde vienen nuestras semillas.', k: 'video rif terrazas origen semillas cooperativas paisaje', u: 'index.html#rifTitle', c: 'La Maison' },
    { t: 'El cáñamo del Rif', d: 'Una harina de semillas descascarilladas, con sabor a avellana, rica en proteínas vegetales.', k: 'cañamo semilla harina avellana proteinas omega fibra nutricion', u: 'index.html#chanvre', c: 'Ingrediente' },
    { t: 'Sin efecto psicotrópico', d: 'La semilla no produce ningún efecto; el contenido de THC de cada lote se controlará en laboratorio.', k: 'thc psicotropico efecto droga cannabis legal analisis laboratorio', u: 'index.html#chanvre', c: 'Ingrediente' },

    // Engagements
    { t: 'Marco legal — ley n.º 13-21', d: 'Actividad ejercida tras la obtención de las autorizaciones de la ANRAC.', k: 'loi 13-21 anrac legal autorisation reglementation', u: 'index.html#engagements', c: 'Compromisos' },
    { t: 'Trazabilidad de los lotes', d: 'Cada caja vinculada a su lote: cooperativa, fecha, controles, destino.', k: 'trazabilidad lote origen cooperativa retirada', u: 'index.html#engagements', c: 'Compromisos' },
    { t: 'Higiene HACCP y ONSSA', d: 'Taller diseñado según el método HACCP, sometido a la autorización sanitaria de la ONSSA.', k: 'haccp onssa higiene sanitaria seguridad alimentaria', u: 'index.html#engagements', c: 'Compromisos' },
    { t: 'Alérgenos', d: 'Gluten, leche, frutos de cáscara (almendra), sésamo, huevo según las creaciones; detalle en cada producto.', k: 'alergeno alergia gluten leche almendra frutos de cascara sesamo huevo', u: 'composer.html', c: 'Compromisos' },

    // Professionnels
    { t: 'Espacio pro — hoteles, riads, tiendas gourmet', d: 'Cajas de bienvenida, gama para revendedores y regalos de empresa.', k: 'pro profesional hotel riad restaurante tienda gourmet b2b regalos empresa', u: 'index.html#pro', c: 'Profesionales' },
    { t: 'Ser distribuidor', d: 'Tiendas gourmet, concept stores, mayoristas e importadores: únase a la red.', k: 'distribuidor revendedor mayorista importador distribucion exportacion', u: 'devenir-distributeur.html', c: 'Profesionales' },
    { t: 'Ser franquiciado', d: 'Abra una tienda o un corner Maison Nakûr en su ciudad.', k: 'franquicia franquiciado tienda corner abrir local inversion', u: 'devenir-franchise.html', c: 'Profesionales' },

    // Occasions
    { t: 'Ideas de regalo para las fiestas', d: 'Ramadán, Eid, bodas, nacimientos, fin de año: componga una caja para regalar.', k: 'ramadan eid fiesta boda nacimiento cumpleaños navidad fin de año ocasion', u: 'composer.html', c: 'Ocasiones' },

    // Informations
    { t: 'Aviso legal', d: 'Editor, autorizaciones, datos personales (ley n.º 09-08), propiedad intelectual.', k: 'aviso legal contacto datos personales rgpd cndp', u: 'mentions-legales.html', c: 'Información' },
    { t: 'Contáctenos', d: 'Escríbanos mediante el formulario del espacio pro o de cada página.', k: 'contacto correo escribir telefono pregunta', u: 'index.html#pro', c: 'Información' }
  ];
  // ============================================================================

  const norm = s => (s || '').toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'—–-]/g, ' ');
  const DOCS = INDEX.map(e => ({ ...e, nt: norm(e.t), nd: norm(e.d), nk: norm(e.k) }));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // tolérance d'une faute de frappe
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, diff = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++diff > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return diff + (a.length - i) + (b.length - j) <= 1;
  }
  function score(doc, words) {
    let total = 0;
    for (const w of words) {
      let s = 0;
      if (doc.nt.includes(w)) s = doc.nt.startsWith(w) ? 12 : 8;
      else if (doc.nk.split(' ').some(k => k.startsWith(w))) s = 6;
      else if (doc.nk.includes(w)) s = 4;
      else if (doc.nd.includes(w)) s = 3;
      else if (w.length > 3 && (doc.nt + ' ' + doc.nk).split(/\s+/).some(x => near(x, w))) s = 2;
      if (!s) return 0; // chaque mot tapé doit correspondre
      total += s;
    }
    return total;
  }
  function search(q) {
    const words = norm(q).split(/\s+/).filter(w => w.length > 1);
    if (!words.length) return [];
    return DOCS.map(d => ({ d, s: score(d, words) })).filter(r => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 8).map(r => r.d);
  }

  // ===== Interface =====
  const SUGG = ['Caja Emir', 'Tarjeta regalo', 'Alérgenos', 'Ramadán', 'Ser distribuidor', 'THC'];
  const style = document.createElement('style');
  style.textContent = `
  .nk-sbtn{display:inline-flex;align-items:center;gap:.45rem;font:inherit;font-size:.875rem;background:none;border:0;cursor:pointer;color:inherit;padding:.25rem .1rem;white-space:nowrap}
  .nk-sbtn:hover{color:#4A5A3A}
  .nk-sbtn kbd{font:500 .65rem "Plus Jakarta Sans",sans-serif;border:1px solid rgba(43,42,39,.25);padding:.05rem .35rem;color:rgba(43,42,39,.55)}
  .nk-ov{position:fixed;inset:0;z-index:100;background:rgba(43,42,39,.55);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:10vh 1rem 1rem}
  .nk-ov.open{display:flex}
  .nk-panel{width:100%;max-width:640px;background:#FAF6EE;box-shadow:0 30px 80px rgba(0,0,0,.3);font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:#2B2A27}
  .nk-inwrap{display:flex;align-items:center;gap:.75rem;border-bottom:1px solid rgba(184,148,90,.4);padding:1rem 1.25rem}
  .nk-in{flex:1;min-width:0;border:0;background:transparent;outline:none;font:400 1.1rem "Plus Jakarta Sans",sans-serif;color:#2B2A27}
  .nk-close{background:none;border:1px solid rgba(43,42,39,.25);font-size:.7rem;padding:.15rem .45rem;cursor:pointer;color:rgba(43,42,39,.6)}
  .nk-res{max-height:60vh;overflow:auto;list-style:none;margin:0;padding:.5rem 0}
  .nk-res a{display:block;padding:.8rem 1.25rem;text-decoration:none;color:inherit;border-left:3px solid transparent}
  .nk-res a[aria-selected=true],.nk-res a:hover{background:rgba(74,90,58,.07);border-left-color:#B8945A}
  .nk-cat{font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:#B8945A}
  .nk-t{font:500 1.3rem "Cormorant Garamond",Georgia,serif;color:#344128;margin-top:.1rem}
  .nk-d{font-size:.82rem;color:rgba(43,42,39,.7);margin-top:.15rem}
  .nk-empty{padding:1.25rem;font-size:.9rem;color:rgba(43,42,39,.7)}
  .nk-sugg{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem}
  .nk-sugg button{font:inherit;font-size:.8rem;border:1px solid rgba(43,42,39,.2);background:transparent;padding:.35rem .75rem;cursor:pointer}
  .nk-sugg button:hover{border-color:#4A5A3A;color:#4A5A3A}
  .nk-foot{border-top:1px solid rgba(184,148,90,.25);padding:.6rem 1.25rem;font-size:.7rem;color:rgba(43,42,39,.5)}
  .nk-in::-webkit-search-cancel-button{-webkit-appearance:none;display:none}
  .nk-mob{margin-left:auto;margin-right:.75rem}
  @media (max-width:1535px){header nav ul .nk-sbtn kbd,header nav ul .nk-sbtn .nk-lbl{display:none}}
  @media (min-width:1280px){.nk-mob{display:none!important}}
  @media (max-width:640px){.nk-sbtn kbd,.nk-sbtn .nk-lbl{display:none}.nk-ov{padding-top:4vh}.nk-foot{display:none}}`;
  document.head.appendChild(style);

  const icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  const ov = document.createElement('div');
  ov.className = 'nk-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Buscar en el sitio');
  ov.innerHTML = `<div class="nk-panel">
      <div class="nk-inwrap">${icon}
        <input class="nk-in" type="search" placeholder="Buscar una creación, un servicio, una información…" aria-label="Buscar" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="nk-res">
        <button class="nk-close" type="button" aria-label="Cerrar la búsqueda">Esc</button></div>
      <ul class="nk-res" id="nk-res" role="listbox"></ul>
      <div class="nk-foot">↑ ↓ para navegar · Intro para abrir · Esc para cerrar</div></div>`;
  document.body.appendChild(ov);
  const input = ov.querySelector('.nk-in'), list = ov.querySelector('.nk-res');
  let results = [], sel = 0, lastFocus = null;

  function render() {
    const q = input.value.trim();
    input.removeAttribute('aria-activedescendant');
    if (!q) {
      results = [];
      list.innerHTML = `<li class="nk-empty">Sugerencias:<div class="nk-sugg">${SUGG.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div></li>`;
      list.querySelectorAll('.nk-sugg button').forEach(b => b.onclick = () => { input.value = b.textContent; render(); input.focus(); });
      return;
    }
    results = search(q); sel = 0;
    if (!results.length) {
      list.innerHTML = `<li class="nk-empty">Ningún resultado para « ${esc(q)} ». Pruebe «caja», «regalo» o «alérgenos».</li>`;
      return;
    }
    list.innerHTML = results.map((r, i) => `<li><a href="${r.u}" id="nk-o${i}" role="option" aria-selected="${i === sel}">
        <div class="nk-cat">${esc(r.c)}</div><div class="nk-t">${esc(r.t)}</div><div class="nk-d">${esc(r.d)}</div></a></li>`).join('');
    input.setAttribute('aria-activedescendant', 'nk-o0');
    list.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }
  function move(dir) {
    if (!results.length) return;
    sel = (sel + dir + results.length) % results.length;
    list.querySelectorAll('a').forEach((a, i) => a.setAttribute('aria-selected', i === sel));
    const a = list.querySelector('#nk-o' + sel); a.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', a.id);
  }
  function open() {
    lastFocus = document.activeElement; ov.classList.add('open'); document.body.style.overflow = 'hidden';
    input.value = ''; render(); setTimeout(() => input.focus(), 10);
  }
  function close() {
    ov.classList.remove('open'); document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && results[sel]) { e.preventDefault(); const u = results[sel].u; close(); location.href = u; }
  });
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  ov.querySelector('.nk-close').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    const el = document.activeElement, typing = el && (/INPUT|TEXTAREA|SELECT/.test(el.tagName) || el.isContentEditable);
    if (e.key === 'Escape' && ov.classList.contains('open')) { close(); return; }
    if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); ov.classList.contains('open') ? close() : open(); }
  });

  // ===== Bouton « Rechercher » dans l'en-tête =====
  function makeBtn(extraClass) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'nk-sbtn' + (extraClass ? ' ' + extraClass : ''); b.setAttribute('aria-label', 'Buscar en el sitio');
    b.innerHTML = `${icon}<span class="nk-lbl">Buscar</span><kbd>${isMac ? '⌘K' : 'Ctrl K'}</kbd>`;
    b.addEventListener('click', open);
    return b;
  }
  const header = document.querySelector('header');
  const deskNav = header && header.querySelector('nav ul');
  const menuBtn = document.getElementById('menuBtn');
  if (deskNav) {                                   // page d'accueil
    const li = document.createElement('li'); li.appendChild(makeBtn()); deskNav.appendChild(li);
    if (menuBtn) menuBtn.parentNode.insertBefore(makeBtn('nk-mob'), menuBtn);
  } else if (header && header.querySelector('nav')) { // autres pages
    const nav = header.querySelector('nav'); nav.insertBefore(makeBtn(), nav.firstChild);
  } else {                                          // page sans en-tête (Écrin, vue destinataire)
    const f = makeBtn();
    Object.assign(f.style, { position: 'fixed', top: '1rem', right: '1rem', zIndex: 90, background: '#FAF6EE', padding: '.5rem .75rem', boxShadow: '0 4px 16px rgba(0,0,0,.15)' });
    document.body.appendChild(f);
  }
  window.nakurSearch = { open, close, search };
})();
