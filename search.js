/* Maison Nakûr — recherche sur tout le site (sans serveur).
   Ajoute une loupe « Rechercher » dans l'en-tête de chaque page.
   Raccourcis : « / » ou Ctrl+K (Cmd+K sur Mac) pour ouvrir, Échap pour fermer. */
(function () {
  // ===== Index du site : ajouter une ligne ici pour chaque nouveau contenu =====
  const INDEX = [
    // Produits
    { t: 'Hilal — corne de gazelle', d: 'Amande, fleur d’oranger et chanvre torréfié. Allergènes : gluten, amande, lait.', k: 'corne gazelle kaab ghzal amande croissant patisserie', u: 'index.html#creations', c: 'Création' },
    { t: 'Ghriba des Cimes', d: 'Ghriba fondante et craquelée au miel de montagne. Allergènes : gluten, lait, œuf.', k: 'ghriba biscuit miel montagne fondant', u: 'index.html#creations', c: 'Création' },
    { t: 'Sellou de la Baie', d: 'Farine grillée, amandes, sésame et graines de chanvre, en pot de 250 g. Allergènes : gluten, amande, sésame, lait.', k: 'sellou sfouf slilou pot ramadan sesame', u: 'index.html#creations', c: 'Création' },
    { t: 'Briouate Badis', d: 'Feuille croustillante, amande et miel. À composer dans votre coffret.', k: 'briouate briwat amande miel feuille', u: 'composer.html', c: 'Création' },
    { t: 'Makrout du Rif', d: 'Semoule, pâte de dattes et miel. À composer dans votre coffret.', k: 'makrout maqrout semoule datte', u: 'composer.html', c: 'Création' },
    { t: 'Fekkas Nakûr', d: 'Croquant aux amandes et aux graines. À composer dans votre coffret.', k: 'fekkas fakkas croquant biscotti amande', u: 'composer.html', c: 'Création' },
    { t: 'Écrin Méditerranée — 6 pièces', d: 'Une attention, un accueil en chambre d’hôtel.', k: 'ecrin petit coffret 6 pieces accueil chambre', u: 'composer.html', c: 'Coffret' },
    { t: 'Coffret de la Baie — 12 pièces', d: 'Pour partager à la maison ou offrir.', k: 'coffret moyen 12 pieces partager', u: 'composer.html', c: 'Coffret' },
    { t: 'Coffret Émir — 24 pièces', d: 'La collection complète : fêtes, grandes tables et cadeaux d’affaires.', k: 'coffret emir grand 24 pieces prestige luxe', u: 'index.html#creations', c: 'Coffret' },

    // Services
    { t: 'Composer mon coffret', d: 'Choisissez la taille, garnissez-le pièce par pièce, à offrir ou pour vous.', k: 'composer personnaliser commander precommande boite cadeau soi ruban carte', u: 'composer.html', c: 'Service' },
    { t: 'L’Écrin qui raconte', d: 'Un message secret dans le coffret, révélé par QR code, et l’histoire du lot.', k: 'message secret carte qr code enveloppe surprise histoire lot artisane', u: 'ecrin.html', c: 'Service' },
    { t: 'Bon cadeau', d: 'Offrez un montant à dépenser sur le site grâce à un code personnel (liste d’attente).', k: 'bon cadeau carte cadeau offrir montant code anniversaire', u: 'bon-cadeau.html', c: 'Service' },
    { t: 'Bons de réduction', d: 'Téléchargez un bon avec QR code, à présenter dans les boutiques partenaires.', k: 'reduction promo promotion remise coupon code qr boutique', u: 'bons-de-reduction.html', c: 'Service' },
    { t: 'Vérifier un bon (commerçants)', d: 'Scannez le QR code ou saisissez le code du bon pour le vérifier.', k: 'verifier bon commercant caisse scanner code', u: 'bons-de-reduction.html', c: 'Professionnels' },

    // La Maison
    { t: 'La Maison Nakûr', d: 'Une maison de pâtisserie d’Al Hoceïma, nommée d’après l’émirat de Nakûr (Nekor).', k: 'maison histoire nekor nakur emirat al hoceima rif qui sommes nous', u: 'index.html#maison', c: 'La Maison' },
    { t: 'Les artisanes d’Al Hoceïma', d: 'Chaque pièce est façonnée à la main par des femmes de la région, dans notre atelier.', k: 'artisanes femmes atelier fait main emploi local', u: 'index.html#maison', c: 'La Maison' },
    { t: 'De la mer à la graine — vidéo du Rif', d: 'Survol des terrasses du Rif d’où viennent nos graines.', k: 'video rif terrasses origine graines cooperatives paysage', u: 'index.html#rifTitle', c: 'La Maison' },
    { t: 'Le chanvre du Rif', d: 'Une farine de graines décortiquées, au goût de noisette, riche en protéines végétales.', k: 'chanvre graine farine noisette proteines omega fibres nutrition', u: 'index.html#chanvre', c: 'Ingrédient' },
    { t: 'Sans effet psychotrope', d: 'La graine ne procure aucun effet ; la teneur en THC de chaque lot sera contrôlée en laboratoire.', k: 'thc psychotrope effet drogue cannabis legal analyse laboratoire', u: 'index.html#chanvre', c: 'Ingrédient' },

    // Engagements
    { t: 'Cadre légal — loi n°13-21', d: 'Activité exercée après obtention des autorisations de l’ANRAC.', k: 'loi 13-21 anrac legal autorisation reglementation', u: 'index.html#engagements', c: 'Engagements' },
    { t: 'Traçabilité des lots', d: 'Chaque coffret relié à son lot : coopérative, date, contrôles, destination.', k: 'tracabilite lot origine cooperative rappel', u: 'index.html#engagements', c: 'Engagements' },
    { t: 'Hygiène HACCP et ONSSA', d: 'Atelier conçu selon la méthode HACCP, soumis à l’agrément sanitaire de l’ONSSA.', k: 'haccp onssa hygiene sanitaire securite alimentaire', u: 'index.html#engagements', c: 'Engagements' },
    { t: 'Allergènes', d: 'Gluten, lait, fruits à coque (amande), sésame, œuf selon les créations ; détail sur chaque produit.', k: 'allergene allergie gluten lait amande fruits a coque sesame oeuf', u: 'composer.html', c: 'Engagements' },

    // Professionnels
    { t: 'Espace pro — hôtels, riads, épiceries fines', d: 'Coffrets de bienvenue, gamme revendeur et cadeaux d’affaires.', k: 'pro professionnel hotel riad restaurant epicerie fine b2b cadeaux affaires entreprise', u: 'index.html#pro', c: 'Professionnels' },
    { t: 'Devenir distributeur', d: 'Épiceries fines, concept-stores, grossistes et importateurs : rejoignez le réseau.', k: 'distributeur revendeur grossiste importateur distribution export', u: 'devenir-distributeur.html', c: 'Professionnels' },
    { t: 'Devenir franchisé', d: 'Ouvrez une boutique ou un corner Maison Nakûr dans votre ville.', k: 'franchise franchisee boutique corner ouvrir magasin investissement', u: 'devenir-franchise.html', c: 'Professionnels' },

    // Occasions
    { t: 'Idées cadeaux pour les fêtes', d: 'Ramadan, Aïd, mariages, naissances, fin d’année : composez un coffret à offrir.', k: 'ramadan aid eid fete mariage naissance anniversaire noel fin annee occasion', u: 'composer.html', c: 'Occasions' },

    // Informations
    { t: 'Mentions légales', d: 'Éditeur, autorisations, données personnelles (loi n°09-08), propriété intellectuelle.', k: 'mentions legales contact donnees personnelles rgpd cndp', u: 'mentions-legales.html', c: 'Informations' },
    { t: 'Nous contacter', d: 'Écrivez-nous via le formulaire de l’espace pro ou de chaque page.', k: 'contact email ecrire telephone question', u: 'index.html#pro', c: 'Informations' }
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
  const SUGG = ['Coffret Émir', 'Bon cadeau', 'Allergènes', 'Ramadan', 'Devenir distributeur', 'THC'];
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
  ov.className = 'nk-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Rechercher sur le site');
  ov.innerHTML = `<div class="nk-panel">
      <div class="nk-inwrap">${icon}
        <input class="nk-in" type="search" placeholder="Rechercher une création, un service, une information…" aria-label="Rechercher" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="nk-res">
        <button class="nk-close" type="button" aria-label="Fermer la recherche">Échap</button></div>
      <ul class="nk-res" id="nk-res" role="listbox"></ul>
      <div class="nk-foot">↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer</div></div>`;
  document.body.appendChild(ov);
  const input = ov.querySelector('.nk-in'), list = ov.querySelector('.nk-res');
  let results = [], sel = 0, lastFocus = null;

  function render() {
    const q = input.value.trim();
    input.removeAttribute('aria-activedescendant');
    if (!q) {
      results = [];
      list.innerHTML = `<li class="nk-empty">Suggestions :<div class="nk-sugg">${SUGG.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div></li>`;
      list.querySelectorAll('.nk-sugg button').forEach(b => b.onclick = () => { input.value = b.textContent; render(); input.focus(); });
      return;
    }
    results = search(q); sel = 0;
    if (!results.length) {
      list.innerHTML = `<li class="nk-empty">Aucun résultat pour « ${esc(q)} ». Essayez « coffret », « cadeau » ou « allergènes ».</li>`;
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
    b.type = 'button'; b.className = 'nk-sbtn' + (extraClass ? ' ' + extraClass : ''); b.setAttribute('aria-label', 'Rechercher sur le site');
    b.innerHTML = `${icon}<span class="nk-lbl">Rechercher</span><kbd>${isMac ? '⌘K' : 'Ctrl K'}</kbd>`;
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
