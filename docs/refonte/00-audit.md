# Audit de l'existant sjconseil.fr (Phase 0)

Statut : validé par Stéphanie le 17 décembre 2026.
Méthode : lecture seule. Aucun fichier du projet modifié, aucun commit, aucun déploiement. Pages publiques de The Dark Lab uniquement (`/acces` et `/dark-map` non ouvertes).

Légende : FAIT = constaté avec preuve. HYPOTHÈSE = à confirmer. RECOMMANDATION = proposition.

## 1. Synthèse décideur

- Le site est une seule page statique (HTML, CSS, JavaScript) hébergée sur GitHub Pages. Ce n'est ni du Next.js ni du Vercel : les deux hypothèses du cahier sont fausses, donc le choix de la technologie devient la première décision.
- Le site est rapide (texte principal en 1,8 s, aucun décalage de mise en page), mais le visuel d'accueil pèse 1,8 Mo et 14 Mo d'images inutilisées traînent dans le dépôt.
- Le site contredit la plateforme The Dark Lab : « 7 expériences de 2 heures » contre 6 expériences de 1 h 30 à 3 h, et aucun lien vers elle.
- Aucune mention légale, aucune politique de confidentialité, aucun numéro de déclaration d'activité. Le « formulaire » ouvre seulement la messagerie du visiteur. Pas de mesure d'audience.
- Une seule URL à préserver pour le SEO, mais GitHub Pages ne sait pas faire de redirections 301. Les chiffres clés (12+ ans, 4 000+ étudiants, 100+ professionnels) sont à faire confirmer.

## 2. Inventaire des accès

| Ressource | Statut | Preuve ou ce qu'il faut fournir |
|---|---|---|
| Dépôt Git | Accessible | `/Users/stephaniebeaufume/Documents/Claude Code/sjconseil`, branche `main`, distant `git@github.com:StefyBeauf/sjconseil.git`. Le site en ligne a la même taille que `index.html` local (20 081 octets). |
| Framework | Accessible | Aucun. Pas de `package.json`, pas de composants. |
| Configuration de déploiement | Accessible | `CNAME` (`www.sjconseil.fr`). Pas de `vercel.json`. En-têtes HTTP : `server: GitHub.com`. |
| Site en ligne sjconseil.fr | Accessible | HTTP 200. `sjconseil.fr` redirige vers `www`. |
| The Dark Lab, pages publiques | Accessible | Accueil, `/a-propos`, 3 portes, 6 expériences. |
| The Dark Lab, `/acces` et `/dark-map` | Non audité | Volontaire : zone participant, statut public de `/dark-map` inconnu. |
| Sitemap | Accessible | `sitemap.xml` avec 1 seule URL. |
| Analytics | Inaccessible | Aucun outil dans le code. À fournir : outil éventuel. |
| Cahier des charges | Accessible | `cahier-des-charges.md` à la racine (`docs/refonte/` n'existait pas avant cet enregistrement). |
| Maquettes, image de fond HD | Non audité, accès indisponible | À fournir (facultatives pour l'audit). |
| Photos de Stéphanie et des 4 experts | Partiel | 1 photo de Stéphanie et 10 photos d'interventions. Aucune photo des experts. |
| MCP Vercel | Non utilisé | Le site n'est pas sur Vercel. |
| Legifrance | Non utilisé | Aucune référence juridique citée sur le site. |
| Lighthouse | Non audité, outil indisponible | Non installé. Le service PageSpeed de Google a répondu quota dépassé (erreur 429). L'installer demande une autorisation. |

## 3. Audit technique

| Sujet | Constat | Statut |
|---|---|---|
| Structure | `index.html` (346 lignes), `styles.css` (1 599 lignes), `script.js` (201 lignes), `assets/` (26 Mo). Page unique à ancres (`#accueil`, `#formation-rh`, `#cooperation-ia`, `#the-dark-lab`, `#terrain`, `#references`, `#apropos`, `#contact`). Aucune ancre cassée. | FAIT |
| Hébergement | GitHub Pages. Redirections 301 impossibles. | FAIT |
| Documentation trompeuse | Le `README.md` annonce une direction « ivoire champagne », mais `styles.css` utilise un fond noir `#080706` et la variable `--ivory` vaut ce noir (`styles.css:2`). | FAIT |
| Couleurs et polices | Doré `#d2ad68`. Cormorant Garamond (titres) et DM Sans (texte), chargées depuis Google Fonts (`index.html:15-17`). | FAIT |
| Navigation | 6 liens : Accueil, Formation & RH, Métiers & IA, Références, À propos, Contact. Menu mobile. Pas de lien d'évitement pour le clavier. | FAIT |
| Animations | Apparition au défilement. `prefers-reduced-motion` respecté en CSS (`styles.css:1582`) et JS (`script.js:5`). | FAIT |
| Formulaire | N'envoie rien : ouvre la messagerie avec un e-mail prérempli. Champ anti-spam sans utilité dans ce cas. Pas de consentement. | FAIT |
| Intégrations externes | Google Fonts uniquement. Pas d'analytics, de rendez-vous ni de lien vers The Dark Lab. | FAIT |
| Dépendances | Sans objet : pas de `package.json`, donc ni `npm outdated` ni `npm audit`. | FAIT |
| Poids des images | `hero-v3.png` 1,8 Mo (aussi image de partage). 10 pictogrammes PNG de 400 à 650 Ko. Photo de Stéphanie 1,45 Mo. Une photo d'atelier 1,85 Mo. 2 fichiers WebP et 1 SVG seulement. | FAIT |
| Fichiers inutilisés | Environ 14 Mo : `hero-v2.png`, `hero-abstract.png`, `hero-abstract1.png`, 3 `picto-offre-*.png`, dossier `assets/expertises/`. Accessibles en ligne. | FAIT |
| Mesures (navigateur intégré, bureau 1 024 px, une mesure) | LCP 1 808 ms (élément : `hero-v3.png`). CLS 0,0001. Chargement complet 1,2 s. Environ 5 Mo transférés. | FAIT |
| INP | Non mesurable sans interaction réelle. | Non audité |
| Responsive | 3 seuils CSS (1 100, 860, 560 px). Rendu sur appareil non vérifié. | HYPOTHÈSE |
| Accessibilité | `lang="fr"`, un seul H1, aucune image sans `alt`, focus visible (`styles.css:56`). Contrastes non mesurés. | FAIT / HYPOTHÈSE |
| SEO technique | Titre, description, canonical, Open Graph et données structurées présents. Pas de balises Twitter, pas de favicon (`/favicon.ico` en 404), page 404 GitHub par défaut. | FAIT |
| Positionnement dans les métadonnées | Titre, description et données structurées parlent de « consulting » et « Conseil RH », contraire au cahier. | FAIT |
| Dette technique | Un seul gros CSS. Textes écrits dans le HTML. Deux anciens prototypes à la racine (`apercu-sjconseil.html`, `apercu-sjconseil-v16.html`). | FAIT |

Framework et hébergement : aucun changement recommandé dans l'audit. Comparaison coût, risque, gain au point 11 (validation requise).

## 4. Audit éditorial

| Contenu | État sur le site | Verdict | Preuve |
|---|---|---|---|
| Présentation de SJ Conseil | Phrase du hero et pied de page. Seul « Depuis 2019 » mentionne la fondation. | Adapter | `index.html`, hero et `.proof-grid` |
| Présentation de Stéphanie | 2 phrases et une photo. Nom « Stéphanie Beaufumé » (sans -Jung). Pas de « Dark Vador du recrutement ». | Adapter | `#apropos` |
| Offres de formation | 5 pôles en cartes. Aucune des 21 thématiques. | Adapter, puis manquant | `#formation-rh` |
| Formats pédagogiques | Absents. | Manquant | |
| Pédagogie SJ Conseil | Absente. | Manquant | |
| The Dark Lab | « 7 expériences de 2 heures », « 100 % accompagnées par une consultante ». Erroné par rapport à la plateforme. | Adapter | `#the-dark-lab` |
| Experts partenaires | Absents. | Manquant | |
| Références clients | 11 logos sous « Ils me font confiance ». Aucun témoignage. | Conserver, à confirmer | `#references` |
| Chiffres clés | 12+ ans, 4 000+ étudiants, 100+ professionnels. Aucune preuve dans le dépôt. | À vérifier | `.proof-grid` |
| Photos d'interventions | 10 photos. Droit à l'image non vérifié. | Conserver, à vérifier | `assets/photos-terrain/` |
| Photo de Stéphanie | `Photo Stephanie.png`. Authenticité non confirmable par l'audit. | À confirmer par Stéphanie | `assets/Photo Stephanie.png` |
| Coordonnées | E-mail, téléphone, LinkedIn. | Conserver | `#contact`, pied de page |
| Mentions légales | Absentes. `/mentions-legales` renvoie 404. | Manquant | HTTP 404 |
| Politique de confidentialité | Absente (une phrase sous le formulaire). | Manquant | `.privacy-note` |
| Déclaration d'activité, certification | Absentes. Pas de conclusion juridique. À vérifier sur Legifrance. | Manquant | Recherche textuelle |
| Signature | « Du concret. Dès demain. » | À arbitrer | `.signature` |
| Cadrage conseil | « Consulting » dans le formulaire, le titre et la description. | Adapter | `index.html` |

## 5. Audit UX

Clics comptés d'après les liens du code, pas par parcours chronométré. Notes sur 5 : appréciation. Le formulaire ne s'envoie pas : il faut valider l'e-mail dans la messagerie.

Profil A, DRH

| Critère | Note | Justification |
|---|---|---|
| Positionnement en moins de 5 s | 3 | Titre poétique, clarifié par les deux portes. |
| Identification des offres | 3 | 5 pôles lisibles, sans détail. |
| Clics vers l'offre, puis le contact | 3 | 1 clic, puis 1 clic plus l'envoi. |
| Bénéfices | 2 | Des sujets, pas des bénéfices. |
| Formats pédagogiques | 2 | Absents. |
| Crédibilité | 3 | Logos et chiffres, sans mentions légales ni témoignage. |
| Prise de contact | 3 | Coordonnées et bouton flottant, pas de rendez-vous. |

Profil B, responsable formation : positionnement 3, offres 2 (pas de programme, objectifs ni modalités), clics 3, bénéfices 2, formats 2, crédibilité 3, contact 3.

Profil C, directeur pédagogique : positionnement 3 (rien sur l'intégration en cursus), offres 2 (pas de cours, module ni séminaire nommés), clics 3, bénéfices 2, formats 2, crédibilité 4 (logos d'écoles, photos d'étudiants), contact 3.

Profil D, responsable carrière : positionnement 3, offres 3 (pôle « Insertion & carrière » : CV, LinkedIn, pitch, entretiens), clics 3, bénéfices 2, formats 2, crédibilité 4, contact 3.

## 6. Audit The Dark Lab et écarts

La plateforme compte 3 portes de 2 expériences, soit 6 expériences. Le cahier ne mentionne pas ce regroupement. Visuels officiels dans `/trois-portes/` (`porte-*.webp`, `experience-*.webp`).

| # | Intitulé exact | Porte | Format affiché | Durée plateforme | Durée du cahier | Lien |
|---|---|---|---|---|---|---|
| 01 | Le monde a changé | Comprendre | Conférence immersive | 1 h 30 à 2 h | 1 h 30 à 2 h | `/experiences/le-monde-a-change` |
| 02 | Destination 2040 | Comprendre | Atelier immersif de prospective | 2 h | À vérifier | `/experiences/destination-2040` |
| 03 | Code DARK | Maîtriser | Laboratoire d'expérimentation ChatGPT | 3 h | 3 h | `/experiences/code-dark` |
| 04 | Zone rouge | Maîtriser | Jeu immersif de prise de décision | 2 h | À vérifier | `/experiences/zone-rouge` |
| 05 | L'Alliance des intelligences | Réinventer | Atelier de transformation professionnelle | 2 h | À vérifier | `/experiences/alliance-des-intelligences` |
| 06 | Protocole 404 | Réinventer | Laboratoire d'innovation et de prototypage | 3 h | À vérifier | `/experiences/protocole-404` |

Écarts :

1. `sjconseil.fr` annonce 7 expériences, la plateforme en affiche 6 (FAIT).
2. Le site dit « de 2 heures » pour toutes ; la plateforme affiche 3 h pour Code DARK et Protocole 404, 1 h 30 à 2 h pour Le monde a changé (FAIT).
3. Les durées « À vérifier » du cahier sont maintenant sourcées : Destination 2040, Zone rouge, L'Alliance des intelligences 2 h ; Protocole 404 3 h. Prérequis techniques de Protocole 404 : non affichés, à fournir.
4. Les libellés de format diffèrent du cahier (par exemple « Laboratoire d'innovation et de prototypage » contre « Laboratoire de création ») : à arbitrer.
5. Les modalités du cahier (« à distance », « présentiel ou distanciel ») n'apparaissent pas sur la plateforme publique.
6. La page publique de Destination 2040 nomme « The Dark Twin » et cite une réplique : à regarder au regard de la consigne de ne pas dévoiler le scénario (HYPOTHÈSE).
7. Les liens de contact utilisent encore `experience=laboratoire-des-prompts` (Code DARK) et `experience=architecte` (Protocole 404), probablement d'anciens noms (HYPOTHÈSE).
8. La page `/a-propos` de la plateforme affiche en public « TODO(contenu) » et écrit « Stéphanie Beaufumé » sans -Jung (FAIT).
9. Aucun lien de `sjconseil.fr` vers la plateforme (FAIT).

## 7. Inventaire des URL

| URL | Statut | Title | Meta description | H1 | Rôle | Destination probable |
|---|---|---|---|---|---|---|
| `/` | 200 | SJ Conseil - Formation RH et évolution des métiers à l'ère de l'IA | « SJ Conseil accompagne les organisations en formation RH… consulting… » | Faire grandir les talents. Révéler l'humain. | Accueil | Accueil refondu |
| `/apercu-sjconseil.html` | 200 | SJ Conseil - Formation, RH et cooperation humain-IA | Présente | Non relevé | Ancien prototype | Retirer ou rediriger vers `/` (validation requise) |
| `/apercu-sjconseil-v16.html` | 200 | SJ Conseil - Formation RH et coopération humain-IA | Non relevée | Faire évoluer les compétences. Renforcer la valeur humaine. | Ancien prototype, canonique vers `/` | Idem |
| `/assets/README.md` | 200 | Sans objet | Sans objet | Sans objet | Fichier interne exposé | Retirer |
| `/mentions-legales`, URL inexistantes | 404 | Page 404 GitHub | Sans objet | Sans objet | Aucun | Page 404 de marque à créer |
| `/favicon.ico` | 404 | Sans objet | Sans objet | Sans objet | Absent | À créer |

`CLAUDE.md` et `cahier-des-charges.md` ne sont pas en ligne (404) : ils ne sont pas encore poussés dans le dépôt.

## 8. Tableau de restitution

| Élément existant | Diagnostic | Conserver | Modifier | Créer | Priorité · Effort |
|---|---|---|---|---|---|
| Hébergement GitHub Pages, site statique | FAIT : pas de 301, pas de multi-pages simple | Décision d'abord | Éventuel passage Next.js / Vercel (validation requise) | Plan de bascule DNS | P0 · M |
| Mentions légales, confidentialité, déclaration d'activité | FAIT : absents | | | Pages et pied de page | P0 · M |
| Formulaire de contact | FAIT : ne s'envoie pas | Champs de base | Vrai envoi, consentement | Notification des demandes | P1 · M |
| Bloc The Dark Lab | FAIT : 7 expériences, 2 h, aucun lien | Titre, ton | Chiffres et durées | Galerie des 6, liens vers la plateforme | P0 · M |
| Chiffres clés | HYPOTHÈSE : non prouvés | | Vérifier ou retirer | | P1 · S |
| Cartes des 5 pôles RH | FAIT : sujets sans détail | Textes | Aligner sur les 3 familles | 21 pages thématiques | P1 · L |
| Signature et cadrage « consulting » | FAIT | | Titre, description, données structurées | | P1 · S |
| Photos terrain, logos | FAIT : valeur forte | Oui | Poids, droit à l'image | | P2 · S |
| Photo de Stéphanie | HYPOTHÈSE : authenticité inconnue | À confirmer | | Photos réelles | P1 · S |
| Hero `hero-v3.png` | FAIT : 1,8 Mo | | WebP plus léger | Visuel sans texte | P2 · S |
| Palette et polices | FAIT : fond noir, serif + sans-serif | Polices | Introduire l'ivoire (univers RH) | Variables claires | P2 · M |
| Fichiers inutilisés et aperçus | FAIT : 14 Mo, 2 pages en ligne | | Retirer après validation | | P2 · S |
| Navigation (6 liens, 1 page) | FAIT | | Passer en multi-pages | Menu à 2 univers | P1 · M |
| Mesure d'audience | FAIT : absente | | | Outil simple, avec consentement | P2 · S |
| Favicon, 404, Open Graph | FAIT : absents ou par défaut | Titres | | Favicon, 404, balises | P3 · S |
| Formats, pédagogie, experts, FAQ, références | FAIT : absents | | | Sections complètes | P1 · L |

## 9. Composants réutilisables

| Bloc | Fichiers | Usage prévu |
|---|---|---|
| En-tête et menu mobile | `index.html` (header, `.mobile-menu`), `script.js` | Base de la navigation refondue |
| Hero à deux entrées | `.hero`, `.hero-universes`, `.universe-panel` | Deux portes égales cliquables |
| Cartes de pôles | `.expertise-grid`, `.expertise-card` | Base des 3 familles RH |
| Bloc The Dark Lab | `.dark-lab`, `--lab-gold` | Base de la galerie des 6 expériences |
| Carrousel photos | `.field-carousel`, `script.js` | Photos d'interventions (pas pour les expériences) |
| Carrousel de logos | `.logo-carousel` | Références, version plus sobre |
| Formulaire | `.contact-form`, `script.js` | À reprendre avec un vrai envoi |
| Apparition au défilement | `[data-reveal]`, `script.js`, bloc `prefers-reduced-motion` | À conserver |
| Contact flottant | `.floating-contact` | Appel à l'action permanent |

## 10. Risques techniques

| Risque | Probabilité | Impact | Prévention |
|---|---|---|---|
| Changement d'hébergement : coupure ou perte de référencement | Moyenne | Élevé | Préparer sur un sous-domaine, DNS en dernier, plan de repli |
| Absence de mentions légales et de politique de confidentialité | Élevée | Élevé | Les créer en priorité, vérifier sur Legifrance |
| Google Fonts chargées depuis l'extérieur (données personnelles) | Moyenne | Moyen | Héberger les polices soi-même (HYPOTHÈSE sur le niveau de risque) |
| Chiffres ou logos non confirmés | Moyenne | Élevé | Confirmation écrite de Stéphanie avant publication |
| Contradictions (7 vs 6 expériences, durées) | Élevée | Moyen | Aligner sur la plateforme, source unique des durées |
| Images lourdes sur mobile | Moyenne | Moyen | WebP, chargement à la demande |
| Prototypes et fichiers internes indexables | Moyenne | Faible | Retirer après validation |
| Documents de travail poussés par erreur | Faible | Moyen | Ranger dans `docs/`, vérifier avant chaque publication |

## 11. Décisions à arbitrer, avec recommandation

1. Nom d'usage : « Stéphanie Beaufumé » ou « Stéphanie Beaufumé-Jung ». Recommandation : une seule forme partout, y compris dans les données structurées.
2. Signature : « Apprendre autrement. Agir concrètement. Anticiper demain. » ou « Du concret. Dès demain. ». Recommandation : la première en signature de marque, la seconde en accroche d'appel à l'action.
3. Nombre d'expériences : la plateforme en compte 6. Recommandation : corriger le site à 6.
4. Navigation définitive : pas de doublon aujourd'hui. Recommandation : deux entrées (The Dark Lab, Recrutement carrières et formation), plus À propos, Références et Contact.
5. Hébergement et technologie (validation requise) :
   - Rester en statique sur GitHub Pages : coût nul, risque faible, mais pas de 301 ni de pages dynamiques.
   - Passer sur Vercel en statique : coût nul, redirections possibles, risque moyen sur le DNS.
   - Passer sur Next.js / Vercel : meilleur gain pour environ 30 pages, risque moyen, effort L.
   Recommandation : Vercel avec un site statique ou Next.js léger, car les redirections 301 deviennent possibles. À valider avant l'étape 2.
6. Outil de prise de rendez-vous : à préciser.
7. Édition des contenus : recommandation, fichiers de données séparés.

## 12. Ressources à fournir

- Maquettes validées (accueil, galerie, page expérience, page formation).
- Image de fond HD sans texte.
- Photos authentiques de Stéphanie en intervention ; confirmation que `Photo Stephanie.png` est une vraie photo.
- Photos, noms, domaines et présentations des 4 experts.
- Références confirmées, témoignages autorisés, indicateurs de satisfaction vérifiés.
- Preuves ou retrait des chiffres 12+ ans, 4 000+, 100+.
- Informations réglementaires (numéro de déclaration d'activité, certification éventuelle).
- Prérequis techniques de Protocole 404.
- Outil d'audience éventuel et accès Google Search Console.
- Accès aux paramètres DNS du domaine.
- Autorisation d'installer Lighthouse pour des mesures complètes (LCP, INP, CLS).

## 13. Plan de refonte progressif

| Étape | Contenu | Point de validation |
|---|---|---|
| 2. Architecture | Arborescence, plan de redirections, choix d'hébergement | Validation de l'hébergement et de la navigation |
| 3. Design system | Couleurs, polices, composants, halos, à partir des maquettes | Validation des maquettes et du style |
| 4. Pages pilotes | Accueil, galerie Dark Lab, page expérience, 3 familles RH, page formation | Validation des 5 pages avant la suite |
| 5. Contenus | 6 expériences, 21 thématiques, formats, pédagogie, À propos, experts, références, contact, FAQ | Validation des textes |
| 6. Recette | Liens, formulaire, responsive, accessibilité, performances, SEO | Validation du rapport |
| 7. Mise en production | Prévisualisation finale, redirections testées, bascule | Validation finale obligatoire |
