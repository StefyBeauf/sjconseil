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
