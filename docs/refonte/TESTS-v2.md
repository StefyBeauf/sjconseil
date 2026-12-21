# Recette de la passe DA v2 (21/12/2026)

Réalisée en local (navigateur intégré, serveur statique du dossier `site/`), par l'auteur des modifications. Aucun contrôleur indépendant, Lighthouse non exécuté (CLS et performance non mesurés).

| Interaction / contrôle | Ordinateur | Mobile | Clavier | Animations réduites | Statut |
|---|---|---|---|---|---|
| Débordement horizontal, 8 largeurs (1920, 1440, 1280, 1024, 768, 430, 390, 375) | OK | OK | n/a | n/a | OK sur accueil, Dark Lab, une fiche, Recrutement (3 pages), Références, À propos |
| Cibles tactiles ≥ 44 px (liens et boutons) | OK après correction de la navigation | OK | n/a | n/a | OK (mesuré à 375 et 1440) |
| Dark Lab : générique d'ouverture, contenu lisible sous 2 s | OK | OK (capture) | n/a | CSS prévu, non testé | Partiel |
| Dark Map : choix d'une intention, trajectoires, texte | OK (clic) | Liste structurée (non testée au toucher) | Boutons natifs, non parcourus à la main | CSS prévu, non testé | Partiel |
| Rotation des arches (clic) | OK, 0,85 s, adresse mise à jour | Liste d'accès direct | Flèches : code d'origine, non retesté | CSS prévu, non testé | Partiel |
| Branches : clic sur une expertise, objectif affiché | OK | non testé | Boutons natifs | CSS prévu | Partiel |
| Orientation par public | OK (attribut posé, opacité) | non testé | n/a | n/a | Partiel, classement par mots-clés à relire |
| Frise de logos de l'accueil : avance, bouton Pause | OK | non testé | Focus : non confirmé (page sans focus clavier) | Pas de défilement automatique (code) | Partiel |
| Transition galerie vers fiche (View Transitions) | non vue en action | non testée | n/a | désactivée par CSS | Non vérifié |
| Transitions entre univers, 5 allers-retours | non retestées dans cette passe | non | n/a | n/a | Non vérifié |
| Contenus validés mot pour mot (Références, À propos, Dark Lab, RH) | OK (repris des données) | OK | n/a | n/a | À relire par Stéphanie |

## Passe accueil (21/12/2026, suite)

Modifications : suppression du halo de fin, de la vague noire, du fond pêche et du fond décoratif de la galerie ; fond ivoire uni sous l'ouverture avec fondu doux ; portrait de Stéphanie plus compact (320 px, arrondi ovale, sans décalage ombré) ; chiffres resserrés ; lien « Toutes les références » ajouté sous la frise ; titre de mention lisible sur mobile.

Contrôles faits : build sans erreur ; 1271 liens et sources internes vérifiés, 0 cassé ; 19 familles RH (6 + 9 + 4) ; 6 expériences avec durées et modalités conformes à la fiche ; URL The Dark Lab répond (200) ; aucun débordement horizontal à 375 px ; captures des 5 pages à 1440, 768 et 375 px dans `screenshots/` (premier écran uniquement).

Non fait : Playwright absent, donc pas de test automatisé ; clavier, animations réduites et survol tactile de l'accueil non retestés ; pas de Lighthouse ; aucun déploiement.

## Recette automatisée (21/12/2026)

Outil : Playwright (playwright-core, installé hors du dépôt) avec Chrome local. Scripts dans `docs/refonte/tests-playwright/` (`t.mjs` pages et débordements, `i.mjs` accueil et clavier, `j.mjs` RH et Dark Lab). Pour les relancer : serveur local sur le port 4176, puis `npm i playwright-core` dans un dossier à part.

| Contrôle | Résultat |
|---|---|
| 7 pages × 3 largeurs (1440, 768, 375) : débordement horizontal, erreurs console | 0 débordement. 1 seule erreur : `/favicon.ico` absent (404) |
| Accueil : survol Dark Lab et RH | `data-halo` passe bien à `lab` puis `rh` |
| Accueil : tabulation sur 14 éléments | focus visible partout, ordre logique |
| Frise de logos : avance seule, bouton Pause au clavier | OK |
| Animations réduites : frise immobile, aucune animation infinie | OK |
| RH : 3 arches visibles ensemble, clic, flèche droite, adresse mise à jour | OK |
| RH : familles par univers | 6 + 9 + 4 = 19 |
| RH : branche ouverte au clavier (Entrée), `aria-expanded`, aucun prix ni durée | OK |
| RH mobile : 6 familles visibles | OK |
| Dark Lab : 3 intentions de la Dark Map, choix au clavier | OK |
| Fiche Zone rouge : durée 3 h, présentiel exclusivement, aucun prix | OK |

Défauts trouvés et corrigés : lien « Consulter le programme » coupé en trois lignes avec flèche superposée (la grille de la liste s'appliquait au lien) ; ombres portées retirées des arches.

Reste : favicon absente ; survol tactile réel de l'accueil non testé sur appareil ; Lighthouse non lancé ; relecture humaine des textes.

## Accueil aligné sur la planche (21/12/2026)

Référence : planche d'accueil fournie par Stéphanie. Changements : manifeste plus grand et plus affirmé, collé à l'ouverture ; titre « Imaginer. Concevoir. Transmettre. » en italique, sans surtitre ni sous-titre ; présentation en bandeau horizontal (devise, filet, portrait rond, nom, rôle, lien) sans paragraphe ; chiffres sur une ligne avec les libellés de la planche (« Formatrice et intervenante », « Personnes formées », « D'animation et de formation », valeurs « ≈ 350/an » et « ≈ 800 h/an ») ; titre « Quelques références » à filets, logos séparés par des points ; fin de page réduite au titre et au lien ; pied de page plus compact avec filets verticaux.

Écarts assumés avec la planche : la ligne des secteurs reste sous « Quelques références » (exigée par la fiche) ; le bouton « Pause » de la frise reste visible ; le texte « Un projet de formation, une conférence… » est retiré de la fin de page (planche) mais conservé dans les données ; l'en-tête (bouton noir « Me contacter ») n'est pas modifié pour rester identique sur tout le site.

Contrôles : aucun débordement à 1024, 1440 et 375 px ; captures `screenshots/accueil-planche-*.png`.

## Thème global de l'accueil, deux mondes (21/12/2026)

Audit de l'existant : la bascule ne réagissait qu'au texte des deux portes, se réinitialisait à la sortie du curseur, ne touchait que le haut de page, et le reste de l'accueil utilisait des couleurs écrites en dur.

Mise en œuvre : neuf variables de thème `--th-*` (fond, texte, texte doux, filets, bandeau de logos, filet du pied) déclarées sur le `body` de l'accueil et enregistrées avec `@property`, ce qui les fait s'animer d'elles-mêmes en 1 s (courbe douce) sur tous les éléments qui les utilisent. Le thème se pilote par `data-theme="rh|lab"` sur le `body`. Halo : même image, copie assombrie par filtre en fondu d'opacité (les lignes dorées restent visibles). Logo d'en-tête : les deux versions fournies, noire et blanche, se fondent l'une dans l'autre, sans inversion. Photographies de la galerie : inchangées. Logos de références (fond blanc, opaques) : défilent sur un bandeau ivoire en thème sombre, sans inversion.

Comportement : tout l'arc réagit (reconnaissance du contour sous le curseur), le thème est conservé quand le curseur quitte le halo, le clic sur la surface d'un arc ouvre l'univers, le focus clavier d'une porte donne son thème, au toucher la porte la plus proche de 38 % de la hauteur d'écran donne son thème pendant le défilement et un seul toucher ouvre la page. Animations réduites : bascule quasi instantanée.

Contrôles : aucun déplacement d'élément entre les deux thèmes (positions comparées) ; contrastes en thème sombre de 10 à 17 (minimum visé 4,5) ; 0 débordement à 375, 768 et 1440 px ; recette précédente rejouée sans régression (19 familles, arches, branches).

Limites : les pages internes ne sont pas concernées (elles gardent leur thème propre) ; en tactile le thème sombre ne s'applique qu'après un premier défilement, pour garder l'accueil ivoire à l'ouverture ; rendu du halo sombre jugé sur captures, à valider par Stéphanie.

Halo sombre adouci (21/12/2026) : filtre du halo passé de « brightness 0,36 / saturation 1,9 / contraste 1,2 » à « 0,58 / 1,45 / 1,08 » ; fondu de bas de bannière allongé et lissé en cinq paliers ; porte inactive moins atténuée (0,88) pour rester lisible. Lignes dorées toujours visibles.

## Références en thème sombre
- Logos raster dérivés en versions monochromes claires par `site-src/logos-clairs.py` (ce ne sont pas des logos officiels blancs). Fondu d'opacité entre version d'origine et version claire, plus de bandeau ivoire. Logo EFAB (SVG) inchangé. Thème ivoire inchangé.

## Page Recrutement d'après la planche
- Titre sur une ligne, sous-titre entre filets, trois arches à plat (l'univers choisi au centre, plus grand), carte mentale (noyau + une branche courbe par famille, 6/9/4 = 19 familles), fiche éditoriale au clic (texte validé, public, objectifs, axes, lien vers le programme), blocs « entreprise / établissement de formation », conclusion unique.
- Test `tests-playwright/rec2.mjs` à 1440, 768 et 375 px : aucun débordement, URLs d'univers conservées, flèches clavier, Entrée ouvre la fiche, Échap la ferme, aucun prix ni durée dans les fiches, mise en avant par public.

## À propos et Références d'après les planches
- Mise en page seule (textes et visuels déjà validés conservés ; pas de logos Ascencia/Efrei, de montage photo ni de carnet, qui n'existent pas dans les fichiers). Bandeau photo en haut de Références, grille de logos à filets verticaux, ligne des secteurs, conclusion sur fond sombre. Aucun débordement à 375, 768 et 1440 px.

## Texte À propos fourni par Stéphanie
- Page À propos réécrite avec le texte transmis (Derrière SJ Conseil, Un parcours une conviction, Trois questions pour me connaître, Au-delà du métier, Et si nous faisions connaissance). Pas de photo de carnet (fichier non fourni). Aucun débordement à 375, 768 et 1440 px.

## Espace d'exploration interactif (page Recrutement, carrières & formation)

Moteur : `site/js/cartographie.js` (sans librairie, SVG + Web Animations), données lues dans le catalogue embarqué (`#catalogue`).

Recette automatisée (Chrome, scripts `tests-playwright/explore-full.mjs` et `explore-nav.mjs`) : 292 vérifications OK sur 1440, 768 (tactile), 375 (tactile) et 1280 avec animations réduites.
- Les 19 familles (6/9/4) sont explorées : nombre de familles, de branches et d'axes conforme aux données ; aucun chevauchement de textes ni débordement horizontal à chaque état.
- Fiche ouverte (titre, objectifs, axes présents, aucun prix ni durée) pour toutes les familles testées au bureau ; retour fiche → famille → carte → trois univers.
- Survol : une seule rotation, sans oscillation, curseur immobile 4 s. Clic = confirmation. Tactile : un geste amène l'arche au centre, un second entre.
- Historique : adresses /formations/, /formations/<univers>/, ?famille=, /formations/<univers>/<famille>/ ; Précédent/Suivant cohérents ; Échap remonte d'un niveau ; changement d'univers sans rechargement.
- Clavier : flèches, Tab, Entrée. Console sans erreur.
Non testé : appareil tactile réel.
