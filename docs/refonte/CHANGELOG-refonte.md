# Journal de la refonte

## Refonte quatre pages (20 décembre 2026)

Branche `refonte-4-pages` (le nom `refonte/4-pages` était impossible à côté de la branche `refonte`). Prévisualisation uniquement, rien en production.

- Système commun : navigation à six entrées, pied de page unique, boutons à contour fin, variables de courbe et de durée (`css/systeme.css`).
- Accueil : signature validée, présentation avec portrait, frise de chiffres, galerie de 12 photos, frise de logos avec pause, conclusion.
- Transition entre univers depuis l'arc choisi (`js/passage.js`), désactivée si les animations sont réduites.
- The Dark Lab : page repensée et six fiches avec les visuels officiels.
- Recrutement, carrières et formation : trois univers et 19 fiches (`js/cartographie.js`).
- À propos : nouveau contenu à la première personne.
- Redirections 301 des anciennes adresses (`site/vercel.json`).
- Performance : styles de l'accueil intégrés à la page, visuel du premier écran en AVIF.
- Points en attente : `POINTS-A-VALIDER.md`.

Les contenus se modifient dans `site-src/data/`, puis `node site-src/build.mjs`.

## Étape 4 : pages pilotes (17 décembre 2026)

Branche : `refonte` (le site en ligne sur `main` n'est pas modifié). Aucun commit, aucun déploiement.

Ajouts (aucun fichier existant modifié ni supprimé) :
- `site/` : le nouveau site statique (pages, `css/style.css`, `js/main.js`, `assets/`).
- `site-src/data/` : les contenus modifiables (`site.json`, `experiences.json`, `formations.json`).
- `site-src/build.mjs` : génère les pages de `site/` à partir des données. Commande : `node site-src/build.mjs`.

Pages pilotes :
1. Accueil : `/`
2. Galerie The Dark Lab : `/the-dark-lab/`
3. Page expérience : `/the-dark-lab/le-monde-a-change/`
4. Les 3 familles RH : `/formations/`
5. Page formation : `/formations/recrutement/fondamentaux-du-recrutement/`

Choix appliqués : doré `#B99558`, Cormorant Garamond et DM Sans, gris `#5C564C` et `#B5AEA2`, logo manuscrit, « Organiser cette expérience », navigation sans « Expertises ».
Images : logo, fond d'accueil et visuels découpés dans les maquettes fournies par Stéphanie (`site/assets/visuels/` : 6 vignettes de la galerie, planète de la page expérience, bureau de la page formation). Ce sont des découpes d'images réduites (390 à 760 px de large) : les fichiers d'origine en haute définition sont à fournir. L'image de la page formation contient du texte incrusté (« Recrutement, Besoin, Sourcing... »). Seule la photo de Stéphanie reste en emplacement réservé.
Pages en `noindex` (non référencées) tant que la mise en production n'est pas validée.

Vérifications faites : liens et ancres internes, une seule balise H1 par page, aucun dépassement horizontal à 375 px, menu mobile et clavier (Échap), contrastes calculés sur les 5 pages.
Non fait : Lighthouse, INP, test sur appareils réels, lecteur d'écran.

Accueil retravaillé après retour de Stéphanie : ajout d'une bande sombre The Dark Lab avec les 6 visuels sous l'image d'accueil, et réduction de l'emplacement réservé de la photo.

## Étape 5 : déploiement des contenus (17 décembre 2026)

Branche `refonte`. Aucun commit, aucun déploiement. 43 pages générées (42 dans `sitemap.xml` + `404.html`), conformes à `01-architecture.md`.

Ajouts :
- `site-src/data/pages.json` : contenus des pages communes (formats, pédagogie, à propos, experts, références, contact, FAQ, mentions légales, confidentialité, 404).
- `experiences.json` : les 5 expériences restantes, textes du cahier (section 8). Le scénario de The Dark Twin n'est pas dévoilé.
- `formations.json` : les 20 fiches restantes (accroche, sujets abordés, et description pour la famille Recrutement : cahier, sections 10 à 12).
- 3 pages de famille (`/formations/<famille>/`), toutes les thématiques cliquables.
- Navigation : Références, À propos et Me contacter mènent vers leurs pages. Pied de page : formats, pédagogie, experts, FAQ, contact, mentions légales, confidentialité.
- `site/sitemap.xml` et `site/robots.txt` (aperçu : `Disallow: /` tant que `apercuNonIndexe` vaut vrai dans `site.json`).

Vérifications : 0 lien ou ancre cassé, 1 H1 par page, aucune page orpheline, aucun dépassement horizontal à 375 px, aucune image manquante, aucun défaut de contraste calculé.

À fournir ou à valider (aucun contenu inventé) :
- Compétences développées des 20 thématiques (absentes du cahier) : le bloc n'est pas affiché.
- Visuels des 20 thématiques : visuel éditorial (image d'accueil recadrée) en attendant des visuels authentiques.
- Visuels des expériences 02 à 06 : vignettes de la maquette agrandies (basse définition).
- Durées et prérequis : Destination 2040, Zone rouge, L'Alliance des intelligences (durées issues de la plateforme, cahier : « à vérifier »), prérequis techniques de Protocole 404.
- Photo de Stéphanie, parcours détaillé, expertises ; nom, photo et présentation des 4 experts ; références, témoignages et indicateurs confirmés.
- Mentions légales et politique de confidentialité : champs « À fournir » (forme juridique, SIRET, adresse, directrice de publication, hébergeur, DAE). Les polices Google transmettent l'adresse IP : à héberger sur le site avant la mise en production.
- Réponses de la FAQ à valider.
- Outil de prise de rendez-vous ; formulaire (aujourd'hui : e-mail uniquement).
- Nom d'usage : « Stéphanie Beaufumé » (site actuel) ou « Stéphanie Beaufumé-Jung » (cahier).
- Redirections 301 (plan de l'étape 2) et configuration Vercel : étape 7.

## Étape 6 : recette (17 décembre 2026)

Rapport : `03-recette.md`. Corrections : titres et descriptions des pages, niveau de titre de la galerie, accueil sur tablette et mobile. Ajouts : `site/vercel.json` (redirections 301 et en-têtes), script de redirection des anciennes ancres dans `site/js/main.js`.

## Prévisualisation en ligne (17 décembre 2026)

Publiée sur Vercel (équipe BEAUFUME, projet `sjconseil-previsualisation`) : https://sjconseil-previsualisation.vercel.app (dossier `site/`, via l'outil `vercel`). `noindex` et `robots.txt` en `Disallow: /`. Domaine `sjconseil.fr`, DNS et e-mails OVH inchangés.
Tests en ligne : pages en 200, 404 de marque, `/index.html`, `/apercu-sjconseil.html` et `/apercu-sjconseil-v16.html` vers `/` (308), `/mentions-legales` vers `/mentions-legales/` (308), en-têtes de sécurité présents. Correction : option `cleanUrls` retirée de `vercel.json` (elle interceptait la redirection des anciennes pages).
Le projet Vercel a été connecté au dépôt GitHub `StefyBeauf/sjconseil` (réponse « yes » à la question de l'outil). Premier déploiement affecté à « Production » du projet de prévisualisation.

## Polices hébergées (17 décembre 2026)

Blocage n°3 de la recette levé, avec l'accord de Stéphanie. 8 fichiers `.woff2` (sous-ensemble latin, licence OFL, source Google Fonts) téléchargés dans `site/fonts/` : Cormorant Garamond 500, 600, 700, 500 italique, 600 italique ; DM Sans 400, 500, 600 (environ 295 Ko). Règles `@font-face` en tête de `site/css/style.css`, préchargement de deux polices dans `build.mjs`, liens vers Google retirés. Texte de la page de confidentialité mis à jour (plus de transmission d'adresse IP à un service de polices). Prévisualisation redéployée et vérifiée : polices en 200, 0 requête vers Google.

## Fond The Dark Lab (17 décembre 2026)

Image fournie par Stéphanie (`site/assets/fond-lab.webp`, 149 Ko) en fond de la galerie The Dark Lab (remplace le dessin provisoire) et des 6 pages d'expérience (avec voile sombre pour la lisibilité). Rendu validé par Stéphanie. Prévisualisation redéployée.

## Accueil : sections 02 à 07 (18 décembre 2026)

Branche `refonte`, aucun commit, aucune mise en production. Source : `mission-home.md`.
- Sous le premier écran (inchangé), les anciens blocs (bande The Dark Lab, entrées par profil, présentation, références, à propos, contact) sont remplacés par les sections 02 à 07. Copie de l'ancien accueil : `docs/refonte/sauvegarde-accueil-avant-mission/`.
- Contenus modifiables : `site-src/data/gallery.json`, `stats.json`, `references.json`, `site.json`. Après ajout d'une photo ou d'un logo : `python3 site-src/images.py`, puis `node site-src/build.mjs`.
- Nouveaux fichiers : `site/css/accueil.css`, `site/js/accueil.js`, `site/assets/accueil/`.
- Mesures (local, Lighthouse mobile) : performance 92 (avant 93), LCP 3,3 s (avant 3,2 s), accessibilité 100, CLS inférieur à 0,02, aucun débordement de 320 à 1920 px.
- Prévisualisation : https://sjconseil-previsualisation-n8hfmz7kc-beaufume.vercel.app (connexion Vercel requise).
- À valider : droit à l'image des personnes photographiées, autorisation des logos, suppression de la bande The Dark Lab.
- Retour « page trop longue » (18 décembre) : sections 02 à 07 resserrées, mosaïque en deux rangées de 6 photos. Hauteur ordinateur divisée par près de deux (7 700 à 4 150 px).
- Retour « ça fait trop IA » (18 décembre) : direction éditoriale (mosaïque décalée en noir et blanc chaud, portrait fondu dans une section noire, chiffres sur fond ivoire, liens soulignés, halo du contact retiré).
- Retour (18 décembre) : photos de nouveau en couleur, portrait de la fondatrice réduit.

## Accueil : nouvelle direction artistique sous la bannière (18 décembre 2026)

Brief de Stéphanie. Remplace la mise en page précédente des sections 02 à 07 ; bannière et pages intérieures inchangées.
- Signature compacte avec courbes fines ; « La formation en action. » : 3 photos alignées ; chiffres en bande sobre, sans compteur animé ; portrait et texte sur fond ivoire ; « Ils me font confiance. » : logos fixes (bandeau et bouton pause supprimés) ; contact refermé par un arc ; pied de page propre à l'accueil, en 4 colonnes.
- `mission-home.md` demandait une mosaïque de 6 à 8 visuels, un comptage et un bandeau défilant : remplacés à la demande de Stéphanie.

## Direction « La galerie de lumière » : scène 1 (18 décembre 2026)

- Stéphanie fournit un décor sans personnes (`docs/docs/decors/mur.webp`), par exception à la règle « pas d'images générées par IA ».
- Scène 1 : la signature est posée sur ce décor, révélation au défilement. Scènes 2 à 6 inchangées en attente des autres décors.
- Version précédente conservée en ligne (https://sjconseil-previsualisation-n8hfmz7kc-beaufume.vercel.app) et dans `docs/refonte/sauvegarde-version-avant-galerie/`.
- Nouvelle prévisualisation : https://sjconseil-previsualisation-8tbu01rao-beaufume.vercel.app

## Scène 1 : la galerie est remplacée par le halo (18 décembre 2026)

- À la demande de Stéphanie, le décor d'architecture de la scène 1 est remplacé par `docs/docs/decors/halo-suite.webp`, qui prolonge la bannière.
- Raccord préparé par `site-src/images.py` (haut de l'image recalé sur le bas de la bannière) et calé à l'écran par `site/js/accueil.js`. Bannière inchangée.
- Version galerie conservée : https://sjconseil-previsualisation-8tbu01rao-beaufume.vercel.app et `docs/refonte/sauvegarde-version-galerie/`.
- Nouvelle prévisualisation : https://sjconseil-previsualisation-6nzntnoc0-beaufume.vercel.app

## Galerie immersive « La formation en action » (18 décembre 2026)

- Nouveau décor `docs/docs/decors/galerie.webp`, trois emplacements alignés en pourcentages sur l'image ; 12 photos authentiques (`site-src/data/gallery.json`), 4 tableaux de 3 (une par une sous 900 px).
- Changement automatique toutes les 6,5 s, pause au survol, bouton Pause, rien d'automatique si les animations sont réduites. Agrandissement des 12 photos au clic.
- Sous-titre supprimé. Jonction : la galerie recouvre en fondu le bas de la scène 1.
- Version précédente : https://sjconseil-previsualisation-6nzntnoc0-beaufume.vercel.app et `docs/refonte/sauvegarde-version-avant-galerie-photo/`.
- À confirmer : droit à l'image des personnes visibles sur les photos.
- Nouvelle prévisualisation : https://sjconseil-previsualisation-hiy0ik3gg-beaufume.vercel.app

## Nouveau texte de la scène 1 (18 décembre 2026)

- La phrase signature est remplacée par le texte fourni par Stéphanie (`site-src/data/site.json`, `accueil.manifeste`).
- Version précédente : https://sjconseil-previsualisation-hiy0ik3gg-beaufume.vercel.app et `docs/refonte/sauvegarde-version-avant-manifeste/`.
- Nouvelle prévisualisation : https://sjconseil-previsualisation-fibqzhvv8-beaufume.vercel.app

## 2026-12-18 — Nouveau décor derrière le texte de présentation
- Image 2 remplacée par le décor fourni (docs/docs/decors/halo-suite-2.webp). Raccord : fondu sur le bas libre de la bannière (l ancien raccord au pixel ne convenait pas à cette image).
- Mobile : décor agrandi et recadré sur les courbes.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-nouveau-halo/.
- Prévisualisation : https://sjconseil-previsualisation-ifbguuq3f-beaufume.vercel.app

## 2026-12-18 — Galerie placée juste sous la bannière
- Nouveau décor de galerie (docs/docs/decors/galerie-2.webp), raccordé à la bannière ; texte de présentation déplacé après, avec le décor aux courbes.
- La bannière reste intacte sur grand écran ; fondu sur son bas libre sur écrans moyens et mobiles.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-galerie-en-2/.
- Prévisualisation : https://sjconseil-previsualisation-5vtz04ojl-beaufume.vercel.app

## 2026-12-18 — Galerie cinématographique
- Carrousel en profondeur (12 photographies authentiques), nouveaux textes et bouton, décor issu de docs/docs/decors/galerie-3.webp raccordé à la bannière.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-carrousel/.
- Prévisualisation : https://sjconseil-previsualisation-8r16oxbtu-beaufume.vercel.app

## 2026-12-18 — Jonctions des décors
- Décor de galerie recalé sur la bannière (cadrage puis bloc par bloc) et superposé en fondu sur son bas libre ; fondu allongé vers la section de texte.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-jonction/.
- Prévisualisation : https://sjconseil-previsualisation-8pb0zirin-beaufume.vercel.app

## 2026-12-18 — Phrase sur la jonction et nouveaux textes
- Ajout de « Je forme aux métiers d aujourd hui. Je prépare aux transformations de demain. » sur un voile de lumière à la jonction.
- Nouveaux textes fournis : manifeste, chiffres, présentation de Stéphanie.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-phrase/.
- Prévisualisation : https://sjconseil-previsualisation-cwk22pxq5-beaufume.vercel.app

## 2026-12-18 — Nouveau texte de présentation
- Texte du manifeste remplacé ; section de présentation en doublon retirée ; portrait remonté à côté du texte.
- Sauvegarde : docs/refonte/sauvegarde-version-avant-texte-photo/.
- Prévisualisation : https://sjconseil-previsualisation-2fhj8pccn-beaufume.vercel.app

## 2026-12-18 — Refonte de la partie basse de l accueil
- Portrait (photo authentique) dans une ouverture courbe sculptée ; chiffres en bandeau incurvé ; logos sans cadres ; halo final vers le noir ; pied de page simplifié.
- Nouveau décor : docs/docs/decors/final.webp (fourni, sans personne).
- Sauvegarde : docs/refonte/sauvegarde-version-avant-partie-basse/.
- Prévisualisation : https://sjconseil-previsualisation-rfbcaemld-beaufume.vercel.app

## 2026-12-18 — Portrait retiré
- Photo retirée de l accueil ; texte de présentation élargi.
- Version avec portrait conservée : docs/refonte/sauvegarde-version-avec-portrait-sculpte/.
- Prévisualisation : https://sjconseil-previsualisation-a89a33qml-beaufume.vercel.app
