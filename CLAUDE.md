# CLAUDE.md — Refonte du site SJ Conseil

<!--
À placer à la racine du dépôt sjconseil.fr. Chargé à chaque session : rester court, renvoyer aux documents détaillés.
Sources de vérité :
  - docs/refonte/cahier-des-charges.md (20/12/2026) → textes validés, contenus des 6 expériences et des 19 familles, checklist de recette.
  - docs/refonte/cahier-des-charges-v2-experience.md (21/12/2026) → direction artistique, UX, interactions, rythme des pages.
Ordre de priorité en cas de contradiction : v2 pour l'expérience et la mise en scène ; v1 pour les contenus et les textes ; ce fichier pour la méthode et les garde-fous.
Les éléments [à confirmer après audit] sont mis à jour à la fin de l'étape 01.
Ce fichier ne contient et ne doit jamais contenir de secret, clé API, token ou donnée personnelle.
-->

## 1. Mission

Faire **monter en gamme** le site existant sjconseil.fr, sans le reconstruire : passer d'une succession de sections à une **scénographie**, éliminer tout ce qui fait « site généré par IA », puis livrer une **prévisualisation Vercel**. Aucune mise en production sans validation explicite de Stéphanie.

Le problème n'est plus éditorial : il est dans la composition, le rythme, les boutons et les interactions. Devise : **moins de composants, plus de composition.**

## 2. Périmètre et priorités

Pages : Accueil · The Dark Lab (+ 6 fiches) · Recrutement, carrières & formation (+ 19 fiches) · À propos. Composants partagés : navigation, boutons, transitions, footer.

Ordre de priorité de l'effort :
1. **Trois interactions signatures** (§ 7) — elles doivent être abouties ; le reste du site est calme.
2. **Rythme de l'accueil** : supprimer le vide entre galerie, portrait, chiffres, références et fin de page (recomposer, pas corriger marge par marge).
3. Page The Dark Lab en quatre temps.
4. Page Recrutement + fiches des 19 familles.
5. Système de boutons.
6. À propos.

Hors périmètre :
- Page **Références** : ne pas la modifier, la garder dans la navigation.
- **https://thedarklab.vercel.app** : on y renvoie par un lien ; ne toucher ni à son code, ni à son authentification, ni à ses données.
- Pages Formats pédagogiques, Pédagogie, Experts, Partenaires, FAQ autonome : pas de création. Si elles existent, les conserver et retirer les renvois redondants en bas de page.
- Mise en production.

## 3. Contexte métier

- SJ Conseil : organisme de formation créé en 2019 par **Stéphanie Beaufumé** (nom affiché), formatrice RH, IA & transformation des métiers, conférencière. Expérience depuis 2011.
- La formation est le cœur de l'activité : ni cabinet de conseil RH, ni agence événementielle, ni organisme exclusivement IA.
- Cibles : entreprises, DRH, responsables formation, établissements d'enseignement supérieur, organismes de formation, directeurs pédagogiques. Ne jamais laisser croire que SJ Conseil ne travaille qu'avec des écoles.
- Le site SJ Conseil **vend** les formations ; le site The Dark Lab **fait vivre** les expériences.
- Stéphanie n'est pas développeuse : les contenus (textes, expériences, familles, galerie, logos, chiffres) vivent dans des fichiers de données séparés du code. [emplacement à confirmer après audit]

## 4. Méthode de travail

- Branche `refonte/4-pages`. Jamais de travail direct sur la branche de production. Un commit par étape, message explicite en français.
- **Étape 01 (audit, lecture seule)** :
  1. `docs/refonte/CONTENUS-INVENTAIRE.md` — extraction de tous les textes validés et visuels présents (référence de non-régression).
  2. Captures Playwright avant modification (320 → 1920 px) de chaque page, dont le premier écran de l'accueil.
  3. `docs/refonte/00-audit.md` — 10 à 15 lignes de synthèse + liste précise des éléments « template / site IA » (page, élément, cause CSS ou composant, correction décidée).
  4. Cause racine du déclenchement aléatoire de l'ouverture circulaire de The Dark Lab, identifiée dans le code avant toute correction.
  Puis enchaîner sur les modifications.
- Avancer en autonomie : les décisions artistiques et techniques réversibles se prennent sans demander, avec une justification d'une ligne dans `CHANGELOG-refonte.md`.
- **S'arrêter et demander** uniquement avant : mise en production ; suppression d'un contenu validé non prévue par les cahiers des charges ; ajout d'un logo ou visuel tiers non vérifié ; ajout d'une dépendance ou d'un service payant ; modification de `vercel.json`, `next.config.*`, des formulaires ou des intégrations externes.
- Toute information manquante va dans `docs/refonte/POINTS-A-VALIDER.md`, au fil de l'eau. Jamais comblée par une invention. Faible risque : hypothèse explicite consignée, et on avance.
- Supprimer la *présentation* d'un bloc n'est pas supprimer son *contenu* : chaque information utile est d'abord inventoriée, puis transférée (fiche, autre section) avant retrait du bloc.

## 5. Règles de priorité en cas de conflit

1. Exactitude des faits, aucun contenu inventé.
2. Conservation des éléments validés (premier écran au repos, halos, signature éditoriale, galerie, visuels).
3. Accessibilité et performance.
4. Direction artistique et interactions.
5. SEO.

## 6. Direction artistique

Signature commune : noir profond, ivoire chaud, champagne en accent rare, courbes sculpturales, halos architecturaux, typographie éditoriale (serif à forte présence pour les titres, sans-serif contemporaine pour le texte et la navigation), photographies authentiques.

Palette indicative (à aligner sur les tokens existants) : noir #0A0A0A · graphite #181818 · ivoire #F7F3EC · blanc chaud #FFFCF7 · champagne #B99558. Le champagne sur ivoire n'atteint probablement pas AA : vérifier, assombrir si besoin.

- **The Dark Lab** : noir dominant, typographie ivoire, lumière ambrée maîtrisée, cinématographique, quasi sans décor.
- **Recrutement, carrières & formation** : ivoire dominant, matières minérales, typographie noire, champagne discret, architecture contemporaine, élégance éditoriale.
- Même famille, deux identités nettes : pas une simple déclinaison de couleurs d'un même template.

Composer avec : asymétrie, grande typographie, filets fins, alignements éditoriaux, hauteurs dictées par le contenu (pas de `min-height: 100vh` sans fonction).

Interdits : esthétique SaaS ou startup IA, tableaux de bord, cartes arrondies répétitives, schéma « titre + sous-titre + trois cartes », pilules, badges, encadrés omniprésents, gros boutons dorés ou de bibliothèque non retravaillés, ombres lourdes, néon, dégradés violet/bleu, glassmorphism, pictogrammes décoratifs, surtitres en majuscules multipliés, compteurs animés, dorure clinquante, animations gadgets, slogans non validés, photos de stock ou générées par IA. Remplacer un composant générique par un autre composant générique ne compte pas comme une correction.

Références d'intention (ne pas copier) : magazines haut de gamme, galeries d'art contemporain, musées, studios de création, sites d'architectes, cinéma.

## 7. Interactions signatures

**A. Halo de l'accueil.** Au repos, le premier écran reste strictement identique (vérification Playwright avant/après). Au survol de la zone The Dark Lab, toute la composition s'assombrit progressivement ; au survol de l'univers RH, l'ivoire et la lumière chaude se diffusent ; sortie de zone = retour fluide à l'équilibre. Au clic, l'arc du halo se déploie et investit l'écran, la navigation bascule, la page univers apparaît dans la continuité : on franchit une frontière, pas un fondu. ≈ 700–1100 ms, non bloquant. Mobile : pas de faux survol, alternative tactile naturelle.

**B. Ouverture circulaire de The Dark Lab.** Ouverture monumentale, presque architecturale : profondeur, matière sombre, lumière ambrée diffuse, mouvement cinématographique. Pas de portail néon, de cercle brillant, de particules ni de rendu jeu vidéo. Elle se joue à **chaque entrée** sur la page : depuis l'accueil (elle prolonge alors la transition A), le menu, un lien direct, un retour navigateur, une actualisation, sur mobile. Courte, interruptible, le contenu reste lisible sans JavaScript et dès la fin de l'ouverture.

**C. Trois panneaux de l'univers RH.** Carrousel architectural, sans rotation automatique. Survol : le panneau s'élargit légèrement et s'éclaire, les autres se resserrent. Clic : le panneau rejoint réellement le centre, les autres se repositionnent, la perspective évolue, les familles de l'univers apparaissent dans la continuité. Changement direct d'univers, transition inverse vers la cartographie, URL propre par univers, bouton retour fonctionnel, clavier (Entrée/Espace), alternative mobile. Principe de mouvement inspiré des trois portes de thedarklab.vercel.app, sans en reprendre l'identité. Le carrousel n'est jamais l'accès unique aux familles.

Contraintes communes : propriétés GPU (`transform`, `opacity`, `clip-path`), View Transitions avec repli, repli `prefers-reduced-motion`, navigateur incompatible et mobile peu puissant. Pas de nouvelle bibliothèque d'animation si le CSS natif ou le dépôt suffit.

**Motion ailleurs** : sobre, ponctuel, vocabulaire commun (mêmes courbes, mêmes durées) : révélations typographiques, masques photographiques, micro-interactions. Pas d'animations permanentes ou concurrentes, pas de scroll détourné, pas de parallaxe excessive, pas de son.

## 8. Composants partagés

**Navigation** — six entrées sur toutes les pages, desktop et mobile : Accueil · The Dark Lab · Recrutement, carrières & formation · Références · À propos · Me contacter. Couleur adaptée à l'univers ; elle ne perd jamais une entrée (bug actuel sur The Dark Lab à corriger). URL stable pour chaque fiche.

**Boutons** — système unique documenté dans `docs/refonte/02-design-system.md`, décliné clair/sombre : bouton principal dessiné pour SJ Conseil, bouton secondaire discret, lien éditorial à soulignement animé. Contours fins, flèche fine animée, transitions ≈ 200–300 ms, états repos/survol/actif/focus visibles, zones tactiles ≥ 44 × 44 px. **Un seul appel à l'action principal par section**, jamais de série de boutons en bas de bloc.

## 9. Contenus

- Textes validés : **mot pour mot**. Seule la typographie française est appliquée (espace insécable avant « ? », « ! », « : », « ; » et avant « h »).
- Voix : « SJ Conseil » pour l'organisme, « The Dark Lab » pour les expériences, « je » sur À propos et dans la présentation de la fondatrice. Pas de « nous » laissant croire à une équipe salariée.
- N'inventer aucun chiffre, client, logo, témoignage, légende, durée, certification, éligibilité au financement, qualification, modalité d'évaluation, URL ou référence juridique (toute référence juridique française est vérifiée sur Legifrance).
- Aucun tarif. Aucune section témoignages, même vide. Aucun bouton inactif ni placeholder visible : un composant sans données ne s'affiche pas.

**Chiffres validés** (frise éditoriale sur ivoire, prolongeant la présentation de la fondatrice, sans compteur ni carte) : 2019 — Création de SJ Conseil · Depuis 2011 — Expérience professionnelle · Environ 350 — Personnes formées chaque année · Environ 800 — Heures de formation chaque année. Volumes présentés comme estimations moyennes, jamais exacts ni cumulés.

**The Dark Lab — 6 expériences**, visibles ensemble, en trois intentions :
- 01 Comprendre & anticiper : Le monde a changé (2 h) · Destination 2040 (2 h, 15 max)
- 02 Cadrer les décisions : L'Alliance des intelligences (2 h, 15 max) · Zone rouge (3 h, présentiel uniquement, 5 à 15)
- 03 Pratiquer & créer : Code DARK (3 h, 15 max) · Protocole 404 (4 h, 10 max)
CTA fiche : « Organiser cette expérience ». Ne jamais dévoiler les surprises pédagogiques. Uniquement les six visuels officiels, affichés en entier, sans zoom spectaculaire ; survols actuels conservés.

**Recrutement, carrières & formation — 3 univers, 19 familles** : Recrutement (6) · Carrières & employabilité (9) · Formation & transformation des organisations (4 ; aucune famille Management, Leadership ou Conduite du changement). Fiche : intitulé, présentation, publics, objectifs, axes modulables, mention commune, CTA. Aucune durée, aucun format imposé, aucun catalogue PDF, configurateur ni panier. CTA unique de l'univers : **« Construisons votre formation → »**.
Interdits : l'intitulé « bilan de compétences » ; la méthode STAR dans « Préparation aux entretiens » ; un module RPS ; la QVCT présentée comme expertise en santé au travail ; des qualifications financières attribuées à Stéphanie ; préciser quel expert anime quelle partie de l'offre RSE.

## 10. Rappels par page

**Accueil** — progression : univers → réalisations (galerie) → la personne → son expertise (chiffres) → références → contact.
- Premier écran inchangé au repos ; seules les interactions A évoluent.
- Signature conservée : « Je ne forme pas simplement aux métiers. / Je prépare à leur évolution. » Section « Imaginer. Concevoir. Transmettre. » conservée.
- Galerie : principe et animations conservés, exactement les 12 visuels listés ; « Fond d'écran TEAMS - webinaire (1).webp » remplace `IMG_5654.webp` (gérer les variantes d'encodage des noms). Aucune légende inventée. Vérifier fluidité, cadrages, mobile, continuité.
- Fondatrice : composition de double page de magazine, asymétrique, reliée visuellement à la galerie, sans encadré ni hauteur artificielle. « Sérieuse sur le fond. Audacieuse sur la forme. » + texte validé + « Découvrir mon parcours → » vers À propos.
- « Quelques références » : frise compacte, rapprochée des chiffres, lente, interruptible, navigable à la main, lien discret vers Références. Uniquement des logos présents sur l'ancien site **et** dans les ressources du projet ; La Banque Postale et AFEC pas sans validation.
- Conclusion « ET MAINTENANT ? » → « Échangeons sur votre projet → » vers Contact. Pas de formulaire sur l'accueil.

**The Dark Lab** — quatre temps :
1. Immersion : ouverture circulaire (B), nom, accroche forte, présentation courte.
2. Exploration : les 6 expériences en 3 intentions.
3. Accès : juste sous les expériences, « Accéder à The Dark Lab → » vers https://thedarklab.vercel.app/ (nouvel onglet), lien-bouton singulier, rien autour.
4. Philosophie et rencontre : composition typographique forte autour de « L'IA exécute. L'humain décide. », une phrase sur les expériences vécues seules ou combinées, une invitation à échanger.
Supprimer la présentation actuelle des blocs « Construire son parcours », bénéfices, « L'IA est le sujet », FAQ, CTA répétés et encadrés, après transfert des informations utiles (§ 4).

**Recrutement, carrières & formation** — cartographie (C), familles de l'univers choisi seulement, en index éditorial (pas de grille de cartes). Les entrées entreprise / établissement de formation sont intégrées dans l'introduction et la navigation, pas en deux grosses cartes. Notions conservées : sur mesure, modularité, pédagogie active, adaptation au public. Fiches des 19 familles en publication professionnelle haut de gamme, un seul CTA.

**À propos** — page incarnée et personnelle, progression narrative ; parcours, expertise, convictions, pédagogie, personnalité, passions, création de The Dark Lab. Pas de CV, pas de reprise des 12 photographies, pas de cartes de passions.

## 11. Outils et technologies

- Vercel : **prévisualisation uniquement**.
- Framework existant (Next.js présumé). [à confirmer après audit]
- Vérification : Playwright (captures responsive, avant/après), Lighthouse, GitHub (branche, pull request).
- Aucune dépendance « au cas où ».

## 12. Structure du projet

[à confirmer après audit]
- `docs/refonte/cahier-des-charges.md` — contenus et textes validés, checklist de recette (v1, 20/12).
- `docs/refonte/cahier-des-charges-v2-experience.md` — DA, UX, interactions (v2, 21/12).
- `docs/refonte/CONTENUS-INVENTAIRE.md` — référence de non-régression.
- `docs/refonte/POINTS-A-VALIDER.md` — manques et validations en attente.
- `docs/refonte/00-audit.md` · `01-architecture.md` (arborescence, URL, redirections 301) · `02-design-system.md` · `CHANGELOG-refonte.md`.
- Fichiers de données des contenus : emplacement fixé après audit.

Ne pas modifier sans prévenir : `vercel.json`, `next.config.*`, formulaires, intégrations externes. Composants du premier écran : uniquement pour brancher les interactions A, sans changer le rendu au repos.
Ne jamais lire ni copier les valeurs des fichiers `.env*` (citer seulement le nom d'une variable).
À ignorer : `node_modules/`, `.next/`, `.vercel/`.

## 13. Commandes utiles

[à confirmer après audit, à partir de package.json]

```bash
npm install      # installation
npm run dev      # lancer en local
npm run lint     # qualité
npm run build    # build (écrit dans .next/ : pas pendant l'audit en lecture seule)
```

## 14. Définition de terminé

- Build sans erreur, prévisualisation Vercel fonctionnelle.
- Premier écran de l'accueil identique au repos (comparaison avant/après).
- Non-régression : tous les contenus de `CONTENUS-INVENTAIRE.md` présents.
- Interaction B testée sur les 6 points d'entrée ; interaction C testée sur les 3 panneaux, changement d'univers, retour, URL directes, clavier.
- Liens internes et externes vérifiés, redirections 301 testées, aucune URL indexée en 404 ; formulaire de contact testé de bout en bout.
- Rendu à 320, 375, 768, 1024, 1440 et 1920 px sans débordement, et avec `prefers-reduced-motion`.
- Navigation clavier complète, focus visibles, tactile, lightbox et accordéons accessibles ; contrastes WCAG 2.2 AA.
- Lighthouse mobile sur les 4 pages (cible indicative) : Performance ≥ 90, Accessibilité ≥ 95, SEO ≥ 95 ; CLS < 0,1 ; LCP de l'accueil non dégradé.
- Auto-évaluation de directeur artistique faite et corrigée : chaque page répond « non » à « ressemble-t-elle encore à un site IA ? ».
- Checklist de recette complétée (OK / KO / à valider).

Mission terminée quand les 4 pages sont intégrées, les tests passés et la prévisualisation validée par Stéphanie. Projet terminé quand la mise en production est explicitement autorisée.

## 15. Rapports

Écrire pour une décideuse non développeuse : la conséquence d'abord, la technique ensuite. Toujours distinguer **FAIT** (preuve : fichier, URL, mesure), **HYPOTHÈSE** et **RECOMMANDATION**.

Rapport final : lien de prévisualisation et branche · modifications par page · décisions artistiques (une ligne chacune) · choix techniques des 3 interactions (2 lignes chacune) · cause et correction de l'ouverture circulaire · éléments conservés · résultat de non-régression · checklist de recette · scores Lighthouse · captures avant/après · points à valider classés (autorisations photos et logos / données manquantes / URL et liens / mentions réglementaires) · confirmation qu'aucun déploiement en production n'a eu lieu. Mettre à jour `CHANGELOG-refonte.md`.

## 16. Décisions prises

- Deux univers à égalité sous la marque SJ Conseil ; The Dark Lab est une signature, pas une marque concurrente.
- Premier écran de l'accueil validé ; seules ses interactions évoluent.
- Aucun tarif ; un seul catalogue RH modulable, deux entrées commerciales (entreprise / établissement de formation) vers la même cartographie.
- Pas de témoignages tant qu'aucun témoignage réel n'existe. Pas de formulaire sur l'accueil.
- Les six expériences sont visibles ensemble ; pas de sous-page par intention.
- Page The Dark Lab en quatre temps, sans FAQ ni grille commerciale.
- Cartographie RH en carrousel architectural à trois panneaux qui se déplacent réellement, sans rotation automatique.
- Graphie officielle : « Code DARK » (jamais « Code Dark »), partout sur le site et dans les documents.

Choix refusés : repartir de zéro ; une grille uniforme de cartes ; reproduire l'expérience immersive de thedarklab.vercel.app sur le site SJ Conseil.

## 17. Questions ouvertes

- Logos manquants par rapport à l'ancien site : à identifier pendant l'audit.
- Autorisations de publication des photos montrant des personnes reconnaissables ou des supports partenaires.
- URL du profil LinkedIn de Stéphanie (ne pas l'inventer).
- Outil de prise de rendez-vous éventuel pour la page Contact.
- Halo de fin de page fourni : à intégrer s'il s'harmonise, sinon à signaler.
