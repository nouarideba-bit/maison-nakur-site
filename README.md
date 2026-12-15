# Maison Nakûr — site vitrine (pré-lancement)

Site d'une maison de haute pâtisserie marocaine artisanale (Al Hoceïma) à la farine de graines de chanvre du Rif.

**Statut : pré-lancement.** Le site ne doit pas être indexé ni présenté comme une boutique tant que les autorisations ANRAC (loi n°13-21) et l'agrément sanitaire ONSSA n'ont pas été obtenus.

## Contenu

- `index.html` : page d'accueil (HTML + Tailwind CSS via CDN, animations Motion, la version vanilla de Framer Motion).
- `mentions-legales.html` : mentions légales, à compléter après la constitution de la société.

Aucune étape de compilation : ouvrir `index.html` dans un navigateur suffit.

## Identité

- **Marque :** Maison Nakûr, d'après Nakûr (Nekor), l'émirat médiéval établi près d'Al Hoceïma.
- **Produits :** Hilal (corne de gazelle), Ghriba des Cimes, Sellou de la Baie, Coffret Émir (24 pièces), Écrin Méditerranée (6 pièces).
- **Couleurs :** crème `#FAF6EE`, sable `#F1EADB`, vert sauge `#A7B59A`, vert olive `#4A5A3A` / `#344128`, or brossé `#B8945A`, terracotta `#C98B6B`, charbon `#2B2A27`.
- **Typographies :** Cormorant Garamond (titres), Plus Jakarta Sans (texte).

## À faire avant la mise en ligne

1. Vérifier la disponibilité du nom auprès de l'OMPIC (certificat négatif), déposer la marque et réserver le nom de domaine.
2. Remplacer les illustrations provisoires (SVG) par les photos des produits.
3. Renseigner `window.CONTACT_EMAIL` dans `index.html` (formulaires) ou brancher un service de formulaire.
4. Compléter `mentions-legales.html` (société, RC, ICE, hébergeur, CNDP).
5. Ajouter les liens des réseaux sociaux.
6. Après obtention des autorisations : retirer le bandeau de pré-lancement et la balise `noindex`, puis publier les numéros ANRAC et ONSSA.

## Règles de contenu

- Aucun terme évoquant le cannabis récréatif.
- Pas d'allégation de santé ni de mention « bio » sans certification.
- Pas de badge ou de certification affichés avant leur obtention effective.
