/* Maison Nakûr — sélecteur de langue FR · ES · NL.
   Ajoute les trois langues dans l'en-tête de chaque page et renvoie vers la même page dans l'autre langue. */
(function () {
  var LANGS = [['fr', 'FR', 'Français'], ['es', 'ES', 'Español'], ['nl', 'NL', 'Nederlands']];
  var path = location.pathname, m = path.match(/\/(es|nl)\/[^\/]*$/);
  var cur = m ? m[1] : 'fr';
  var file = path.split('/').pop() || 'index.html';
  var base = m ? '../' : '';
  // Drapeaux en SVG (les émojis drapeaux ne s'affichent pas sous Windows)
  var FLAGS = {
    fr: '<rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#EF4135"/>',
    es: '<rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/>',
    nl: '<rect width="3" height="2" fill="#21468B"/><rect width="3" height="1.333" fill="#fff"/><rect width="3" height=".667" fill="#AE1C28"/>'
  };
  function flag(c) {
    return '<svg class="nk-flag" viewBox="0 0 3 2" width="18" height="12" aria-hidden="true" focusable="false">' + FLAGS[c] + '</svg>';
  }
  var wrap = document.createElement('div');
  wrap.className = 'nk-lang';
  wrap.setAttribute('role', 'navigation');
  wrap.setAttribute('aria-label', { fr: 'Langue', es: 'Idioma', nl: 'Taal' }[cur]);
  wrap.innerHTML = LANGS.map(function (l) {
    var href = base + (l[0] === 'fr' ? '' : l[0] + '/') + file + location.search + location.hash;
    return l[0] === cur
      ? '<span aria-current="true" title="' + l[2] + '">' + flag(l[0]) + l[1] + '</span>'
      : '<a href="' + href + '" hreflang="' + l[0] + '" lang="' + l[0] + '" title="' + l[2] + '">' + flag(l[0]) + l[1] + '</a>';
  }).join('<i aria-hidden="true">·</i>');
  var st = document.createElement('style');
  st.textContent = '.nk-lang{display:inline-flex;align-items:center;gap:.35rem;font-size:.72rem;letter-spacing:.14em;white-space:nowrap}' +
    '.nk-lang a,.nk-lang span{display:inline-flex;align-items:center;gap:.3rem}' +
    '.nk-flag{flex:none;border-radius:1px;box-shadow:0 0 0 1px rgba(43,42,39,.15)}.nk-lang a .nk-flag{opacity:.75}.nk-lang a:hover .nk-flag{opacity:1}' +
    '.nk-lang a{color:rgba(43,42,39,.6);text-decoration:none}.nk-lang a:hover{color:#4A5A3A}' +
    '.nk-lang span{color:#344128;font-weight:600;border-bottom:1px solid #B8945A}.nk-lang i{font-style:normal;color:#B8945A}' +
    '.nk-lang-fixed{position:fixed;top:1rem;left:1rem;z-index:90;background:#FAF6EE;padding:.5rem .75rem;box-shadow:0 4px 16px rgba(0,0,0,.15)}';
  document.head.appendChild(st);
  var header = document.querySelector('header');
  var nav = header && header.querySelector('nav');
  if (nav) {
    var ul = nav.querySelector(':scope > ul');
    if (ul) {
      // Page d'accueil : sélecteur hors du menu, toujours visible (ordinateur et mobile)
      st.textContent += '@media (max-width:1700px){#top nav > ul{gap:.9rem;font-size:.8rem}#top .nk-sbtn kbd,#top .nk-sbtn .nk-lbl{display:none}}@media (max-width:900px){#top nav > a[href="composer.html"]{padding-left:.7rem;padding-right:.7rem;letter-spacing:.08em}}@media (max-width:480px){#top nav > a:first-child .tracking-luxe{letter-spacing:.1em}.nk-lang{gap:.2rem;letter-spacing:.04em;font-size:.68rem}.nk-lang a,.nk-lang span{gap:.18rem}.nk-flag{width:15px;height:10px}#top .nk-mob{margin-left:.4rem!important;margin-right:.4rem!important}}@media (max-width:1279px){#top .nk-lang{margin-left:auto;margin-right:.25rem}#top .nk-mob{margin-left:.75rem}}@media (min-width:1280px){#top .nk-lang{margin:0 .75rem}}';
      ul.parentNode.insertBefore(wrap, ul.nextSibling);
    } else {
      // Autres pages : liens texte masqués quand la place manque
      st.textContent += '@media (max-width:1279px){header nav > a:not([class*="uppercase"]){display:none}}' +
        '@media (max-width:640px){header nav{gap:.75rem!important}header nav > a[class*="uppercase"]{display:none}.nk-lang{gap:.2rem;letter-spacing:.04em}}';
      nav.appendChild(wrap);
    }
  } else { wrap.className += ' nk-lang-fixed'; document.body.appendChild(wrap); }
})();
