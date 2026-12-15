// Envoi des formulaires sans messagerie : la demande part directement
// vers window.CONTACT_EMAIL via le service FormSubmit (formsubmit.co).
// Au tout premier envoi, FormSubmit adresse un e-mail d'activation à
// CONTACT_EMAIL : il faut cliquer une fois sur le lien pour l'activer.
window.envoyer = async function (sujet, corps, msg, ok, replyTo) {
  const form = msg.closest('form');
  const btn = form && form.querySelector('[type=submit]');
  if (msg.dataset.base === undefined) msg.dataset.base = msg.className.replace(/\btext-(terracotta|olive)\b/g, '').trim();
  const show = (txt, cls) => { msg.className = (msg.dataset.base + ' ' + cls).trim(); msg.textContent = txt; };
  if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Enviando…'; }
  show('Enviando…', 'text-olive');
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + window.CONTACT_EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ _subject: sujet, message: corps, email: replyTo || '', _template: 'box', _captcha: 'false' })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || r.status);
    show(ok, 'text-olive');
    if (form) form.reset();
  } catch (e) {
    show('No se ha podido enviar. Inténtelo de nuevo en un momento o escríbanos a ' + window.CONTACT_EMAIL + '.', 'text-terracotta');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
  }
};
