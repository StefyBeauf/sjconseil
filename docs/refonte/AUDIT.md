# Audit (passe premium)

Périmètre réellement audité : code source et rendu en 1440 px et 375 px de l'accueil, de The Dark Lab et de Recrutement. Les captures sont des vérifications faites pendant la session, non archivées dans le dépôt.

## Cause de l'ouverture à déclenchement aléatoire (FAIT, vérifié dans le code)

Dans `site-src/build.mjs`, un petit script lu avant l'affichage ne jouait l'effet d'arrivée que si deux conditions étaient réunies : une trace `passage` écrite par la page d'accueil au moment du clic dans la mémoire de session, et un délai inférieur à 6 secondes. Conséquences :
- depuis le menu, un lien direct, une actualisation ou le retour navigateur : aucune trace, donc aucune ouverture ;
- depuis l'accueil : l'effet dépendait d'une écriture puis d'une lecture faites sur deux pages différentes, et se jouait aussi pour l'univers Recrutement.
Correction : l'ouverture dépend uniquement de l'adresse `/the-dark-lab/`, est écrite en CSS (`html.ouverture`), et est rejouée au retour navigateur (`pageshow`, `main.js`).

## Constats (page, élément, cause, correction)

| Page | Élément | Cause | Correction |
|---|---|---|---|
| Accueil | Survol des deux univers sans effet sur la bannière | Aucune réaction de la lumière | Halo réactif (`accueil.css`, `passage.js`) — fait |
| Recrutement | Panneaux avec dégradés et ombre portée | `univers.css` | Aplats, filet, `scale` au survol — fait |
| Recrutement | Familles affichées sans transition | Panneau simplement montré | Apparition en fondu — fait |
| Accueil | Hauteurs de sections importantes (galerie 1115 px, présentation 829 px, suite 691 px à 1440 px) | Marges de section très larges | À reprendre — non fait |
| Dark Lab | Blocs après les expériences (différence, fin) | Sections génériques | À recomposer en quatre temps — non fait |
| Tout le site | Surtitres en majuscules multipliés | Classe `.surtitre`, titres `h3` des rangées | À réduire à un niveau — non fait |
