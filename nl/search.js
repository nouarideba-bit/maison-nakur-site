/* Maison Nakûr — recherche sur tout le site (sans serveur).
   Ajoute une loupe « Rechercher » dans l'en-tête de chaque page.
   Raccourcis : « / » ou Ctrl+K (Cmd+K sur Mac) pour ouvrir, Échap pour fermer. */
(function () {
  // ===== Index du site : ajouter une ligne ici pour chaque nouveau contenu =====
  const INDEX = [
    // Produits
    { t: 'Hilal — gazellenhoorntje', d: 'Amandel, oranjebloesem en geroosterde hennep. Allergenen: gluten, amandel, melk.', k: 'gazellenhoorn gazellenhoorntje kaab ghzal amandel halve maan gebak corne gazelle', u: 'index.html#creations', c: 'Creatie' },
    { t: 'Ghriba van de Toppen', d: 'Smeltende ghriba met barstjes en berghoning. Allergenen: gluten, melk, ei.', k: 'ghriba koekje honing berg smeltend toppen', u: 'index.html#creations', c: 'Creatie' },
    { t: 'Sellou van de Baai', d: 'Geroosterd meel, amandelen, sesam en hennepzaad, in een pot van 250 g. Allergenen: gluten, amandel, sesam, melk.', k: 'sellou sfouf slilou pot ramadan sesam baai', u: 'index.html#creations', c: 'Creatie' },
    { t: 'Briouate Badis', d: 'Krokant deeg, amandel en honing. Om in uw cassette samen te stellen.', k: 'briouate briwat amandel honing deeg', u: 'composer.html', c: 'Creatie' },
    { t: 'Makrout uit de Rif', d: 'Griesmeel, dadelpasta en honing. Om in uw cassette samen te stellen.', k: 'makrout maqrout griesmeel dadel', u: 'composer.html', c: 'Creatie' },
    { t: 'Fekkas Nakûr', d: 'Krokant met amandelen en zaden. Om in uw cassette samen te stellen.', k: 'fekkas fakkas krokant biscotti amandel', u: 'composer.html', c: 'Creatie' },
    { t: 'Etui Mediterraan — 6 stuks', d: 'Een attentie, een welkomstgebaar op de hotelkamer.', k: 'etui kleine cassette doos 6 stuks welkom kamer mediterraan', u: 'composer.html', c: 'Cassette' },
    { t: 'Cassette van de Baai — 12 stuks', d: 'Om thuis te delen of te schenken.', k: 'cassette doos middel 12 stuks delen baai', u: 'composer.html', c: 'Cassette' },
    { t: 'Cassette Emir — 24 stuks', d: 'De complete collectie: feestdagen, grote tafels en relatiegeschenken.', k: 'cassette doos emir groot 24 stuks prestige luxe', u: 'index.html#creations', c: 'Cassette' },

    // Services
    { t: 'Mijn cassette samenstellen', d: 'Kies het formaat en vul haar stuk voor stuk, om te geven of voor uzelf.', k: 'samenstellen personaliseren bestellen pre-order doos cadeau voor mezelf lint kaart', u: 'composer.html', c: 'Dienst' },
    { t: 'Het Etui dat vertelt', d: 'Een geheime boodschap in de cassette, onthuld via een QR-code, en het verhaal van de partij.', k: 'geheime boodschap kaart qr code envelop verrassing verhaal partij ambachtsvrouw', u: 'ecrin.html', c: 'Dienst' },
    { t: 'Cadeaubon', d: 'Geef een bedrag dat op de website kan worden besteed, met een persoonlijke code (wachtlijst).', k: 'cadeaubon cadeaukaart geven schenken bedrag code verjaardag', u: 'bon-cadeau.html', c: 'Dienst' },
    { t: 'Kortingsbonnen', d: 'Download een bon met QR-code, te gebruiken in de partnerwinkels.', k: 'korting promo actie kortingsbon coupon code qr winkel', u: 'bons-de-reduction.html', c: 'Dienst' },
    { t: 'Een bon controleren (winkeliers)', d: 'Scan de QR-code of voer de code van de bon in om hem te controleren.', k: 'controleren bon winkelier kassa scannen code', u: 'bons-de-reduction.html', c: 'Zakelijk' },

    // La Maison
    { t: 'La Maison Nakûr', d: 'Een patisseriehuis uit Al Hoceïma, vernoemd naar het emiraat Nakûr (Nekor).', k: 'maison huis geschiedenis nekor nakur emiraat al hoceima rif over ons', u: 'index.html#maison', c: 'La Maison' },
    { t: 'De ambachtsvrouwen van Al Hoceïma', d: 'Elk stuk wordt met de hand gemaakt door vrouwen uit de regio, in ons atelier.', k: 'ambachtsvrouwen vrouwen atelier handgemaakt lokale werkgelegenheid', u: 'index.html#maison', c: 'La Maison' },
    { t: 'Van de zee tot het zaad — video van de Rif', d: 'Vlucht over de terrassen van de Rif waar onze zaden vandaan komen.', k: 'video rif terrassen herkomst zaden cooperaties landschap', u: 'index.html#rifTitle', c: 'La Maison' },
    { t: 'Hennep uit de Rif', d: 'Een meel van gepelde zaden, met een hazelnootsmaak, rijk aan plantaardige eiwitten.', k: 'hennep zaad meel hazelnoot eiwitten omega vezels voeding', u: 'index.html#chanvre', c: 'Ingrediënt' },
    { t: 'Geen psychoactief effect', d: 'Het zaad heeft geen enkel effect; het THC-gehalte van elke partij wordt in een laboratorium gecontroleerd.', k: 'thc psychoactief effect drugs cannabis legaal analyse laboratorium', u: 'index.html#chanvre', c: 'Ingrediënt' },

    // Engagements
    { t: 'Wettelijk kader — wet nr. 13-21', d: 'Activiteit pas na het verkrijgen van de vergunningen van het ANRAC.', k: 'loi 13-21 anrac legal autorisation reglementation', u: 'index.html#engagements', c: 'Beloften' },
    { t: 'Traceerbaarheid van de partijen', d: 'Elke cassette gekoppeld aan haar partij: coöperatie, datum, controles, bestemming.', k: 'traceerbaarheid partij herkomst cooperatie terugroepen', u: 'index.html#engagements', c: 'Beloften' },
    { t: 'HACCP-hygiëne en ONSSA', d: 'Atelier ontworpen volgens de HACCP-methode, onderworpen aan de sanitaire erkenning van het ONSSA.', k: 'haccp onssa hygiene sanitair voedselveiligheid', u: 'index.html#engagements', c: 'Beloften' },
    { t: 'Allergenen', d: 'Gluten, melk, noten (amandel), sesam, ei, afhankelijk van de creatie; details bij elk product.', k: 'allergeen allergie gluten melk amandel noten sesam ei', u: 'composer.html', c: 'Beloften' },

    // Professionnels
    { t: 'Zakelijk — hotels, riads, delicatessenzaken', d: 'Welkomstcassettes, wederverkoopassortiment en relatiegeschenken.', k: 'zakelijk professioneel hotel riad restaurant delicatessen b2b relatiegeschenken bedrijf', u: 'index.html#pro', c: 'Zakelijk' },
    { t: 'Distributeur worden', d: 'Delicatessenzaken, conceptstores, groothandels en importeurs: sluit u aan bij het netwerk.', k: 'distributeur wederverkoper groothandel importeur distributie export', u: 'devenir-distributeur.html', c: 'Zakelijk' },
    { t: 'Franchisenemer worden', d: 'Open een winkel of corner van Maison Nakûr in uw stad.', k: 'franchise franchisenemer winkel corner openen zaak investering', u: 'devenir-franchise.html', c: 'Zakelijk' },

    // Occasions
    { t: 'Cadeau-ideeën voor de feestdagen', d: 'Ramadan, Suikerfeest, bruiloften, geboortes, eindejaar: stel een cassette samen om te schenken.', k: 'ramadan suikerfeest eid feest bruiloft geboorte verjaardag kerst eindejaar gelegenheid', u: 'composer.html', c: 'Gelegenheden' },

    // Informations
    { t: 'Juridische informatie', d: 'Uitgever, vergunningen, persoonsgegevens (wet nr. 09-08), intellectuele eigendom.', k: 'juridische informatie contact persoonsgegevens avg privacy cndp', u: 'mentions-legales.html', c: 'Informatie' },
    { t: 'Contact', d: 'Stuur ons een bericht via het formulier van de zakelijke ruimte of op elke pagina.', k: 'contact e-mail schrijven telefoon vraag', u: 'index.html#pro', c: 'Informatie' }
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
  const SUGG = ['Cassette Emir', 'Cadeaubon', 'Allergenen', 'Ramadan', 'Distributeur worden', 'THC'];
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
  ov.className = 'nk-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Zoeken op de website');
  ov.innerHTML = `<div class="nk-panel">
      <div class="nk-inwrap">${icon}
        <input class="nk-in" type="search" placeholder="Zoek een creatie, een dienst, informatie…" aria-label="Zoeken" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="nk-res">
        <button class="nk-close" type="button" aria-label="Zoeken sluiten">Esc</button></div>
      <ul class="nk-res" id="nk-res" role="listbox"></ul>
      <div class="nk-foot">↑ ↓ om te navigeren · Enter om te openen · Esc om te sluiten</div></div>`;
  document.body.appendChild(ov);
  const input = ov.querySelector('.nk-in'), list = ov.querySelector('.nk-res');
  let results = [], sel = 0, lastFocus = null;

  function render() {
    const q = input.value.trim();
    input.removeAttribute('aria-activedescendant');
    if (!q) {
      results = [];
      list.innerHTML = `<li class="nk-empty">Suggesties:<div class="nk-sugg">${SUGG.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div></li>`;
      list.querySelectorAll('.nk-sugg button').forEach(b => b.onclick = () => { input.value = b.textContent; render(); input.focus(); });
      return;
    }
    results = search(q); sel = 0;
    if (!results.length) {
      list.innerHTML = `<li class="nk-empty">Geen resultaten voor „ ${esc(q)} ”. Probeer „cassette”, „cadeau” of „allergenen”.</li>`;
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
    b.type = 'button'; b.className = 'nk-sbtn' + (extraClass ? ' ' + extraClass : ''); b.setAttribute('aria-label', 'Zoeken op de website');
    b.innerHTML = `${icon}<span class="nk-lbl">Zoeken</span><kbd>${isMac ? '⌘K' : 'Ctrl K'}</kbd>`;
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
