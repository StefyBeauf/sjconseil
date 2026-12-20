# CLAUDE.md — Refonte du site SJ Conseil

<!--
À placer à la racine du dépôt sjconseil.fr.
Ce fichier est chargé à chaque session : il reste court et renvoie aux documents détaillés.
Source de vérité des contenus et des consignes : docs/refonte/cahier-des-charges.md (prompt de refonte, version du 20/12/2026).
En cas de contradiction entre ce fichier et le cahier des charges, le cahier des charges fait foi.
Les éléments marqués [à confirmer après audit] sont mis à jour à la fin de l'étape 01.
Ce fichier ne contient et ne doit jamais contenir de secret, clé API, token ou donnée personnelle.
-->

## 1. Projet en une phrase

Faire évoluer le site existant sjconseil.fr (pas le reconstruire) pour présenter à égalité deux univers sous la marque SJ Conseil — **The Dark Lab** et **Recrutement, carrières & formation** — avec un niveau de finition de studio premium, puis livrer une prévisualisation Vercel. Aucune mise en production sans validation de Stéphanie.

## 2. Périmètre de la mission en cours

Quatre pages, dans cet ordre :
1. **Accueil** — premier écran validé et intouchable ; sections suivantes à finaliser.
2. **The Dark Lab** — page commerciale + 6 fiches expériences.
3. **Recrutement, carrières & formation** — cartographie à 3 univers + 19 fiches familles.
4. **À propos**.

Plus les composants partagés : navigation, système de boutons, transition entre univers, footer.

Hors périmètre :
- Page **Références** : ne pas la modifier, la garder dans la navigation (travail ultérieur : logos, partenaires, experts).
- Plateforme **https://thedarklab.vercel.app** : on y renvoie par un lien, on ne touche ni à son code, ni à son authentification, ni à ses données.
- Pages Formats pédagogiques, Pédagogie, Experts, Partenaires, FAQ autonome : pas de création. Si elles existent, les conserver mais retirer les renvois redondants en bas de page (voir § 7).
- Mise en production.

## 3. Contexte métier

- SJ Conseil : organisme de formation créé en 2019 par Stéphanie Beaufumé, formatrice RH, IA & transformation des métiers, et conférencière. Expérience professionnelle depuis 2011.
- La formation est le cœur de l'activité. SJ Conseil n'est ni un cabinet de conseil RH, ni une agence événementielle, ni un organisme exclusivement IA.
- Cibles : entreprises, DRH et professionnels RH, responsables formation, établissements d'enseignement supérieur, organismes de formation, directeurs pédagogiques. Le site ne doit pas laisser croire que SJ Conseil travaille uniquement avec des écoles.
- Le site SJ Conseil **vend** les formations ; le site The Dark Lab **fait vivre** les expériences. Ne pas confondre.
- Stéphanie n'est pas développeuse : les contenus (textes, expériences, familles, galerie, logos, chiffres) vivent dans des fichiers de données séparés du code. [emplacement à confirmer après audit]

## 4. Méthode de travail

- Branche dédiée : `refonte/4-pages`. Jamais de travail direct sur la branche de production. Un commit par étape, message explicite.
- Lire avant d'écrire. Modifications ciblées plutôt que réécritures. Pour chaque élément : conserver, modifier ou créer, avec une justification d'une ligne.
- **Étape 01 (audit)** : lecture seule. Produire un récapitulatif de 10 à 15 lignes (stack, éléments conservés, modifications envisagées, manques), puis enchaîner sur les modifications.
- Avancer en autonomie sur les étapes suivantes. **S'arrêter et demander** uniquement avant : une mise en production, la suppression d'un contenu validé non prévue au cahier des charges, l'ajout d'un logo ou visuel tiers non vérifié, l'ajout d'une dépendance ou d'un service payant, une modification de `vercel.json`, `next.config.*`, des formulaires ou des intégrations externes.
- Toute information manquante (photo, autorisation, URL, texte, route) va dans `docs/refonte/POINTS-A-VALIDER.md`, au fil de l'eau. Ne jamais la combler par une invention.
- Décision technique importante : présenter les options, recommander, puis avancer sur la recommandation si elle est réversible ; sinon attendre validation.

Ordre d'exécution détaillé : voir cahier des charges, étapes 01 à 10.

## 5. Règles de priorité en cas de conflit

1. Exactitude des faits, aucun contenu inventé.
2. Conservation des éléments validés (premier écran, halos, signature éditoriale, galerie).
3. Accessibilité et performance.
4. Direction artistique.
5. SEO.

## 6. Direction artistique — l'essentiel

Signature : noir profond, ivoire chaud, champagne doré en accent ponctuel, courbes sculpturales, halos architecturaux, typographie éditoriale (serif à forte présence pour les titres, sans-serif contemporaine pour les textes et la navigation), photographies authentiques.

Palette indicative (à aligner sur les tokens existants après audit) : noir #0A0A0A · graphite #181818 · ivoire #F7F3EC · blanc chaud #FFFCF7 · champagne #B99558.
Vigilance contraste : le champagne sur ivoire n'atteint probablement pas AA. Vérifier et assombrir si besoin (3:1 texte large, 4,5:1 texte courant).

- **The Dark Lab** : noir dominant, typographie ivoire, lumière chaude maîtrisée, ambiance cinématographique, très peu de décor.
- **Recrutement, carrières & formation** : ivoire dominant, typographie noire, doré très discret, courbes architecturales, compositions éditoriales.
- Même famille graphique, sans être identiques.
- Courbes et halos = signature de continuité entre univers, pas un motif à dupliquer dans chaque section.

Interdits : esthétique SaaS ou startup IA, sections façon tableau de bord, cartes arrondies répétitives, pilules, gros boutons dorés, boutons de bibliothèque non retravaillés, ombres lourdes, néon, dégradés violet/bleu, glassmorphism, pictogrammes décoratifs, illustrations technologiques caricaturales, dorure clinquante, univers parfum ou bling-bling, animations gadgets, slogans non validés, photos de stock ou générées par IA.

Références d'intention (ne pas copier) : magazines haut de gamme, galeries d'art contemporain, studios de création, plateformes cinématographiques premium.

## 7. Composants partagés

**Navigation** — six entrées sur toutes les pages, desktop et mobile : Accueil · The Dark Lab · Recrutement, carrières & formation · Références · À propos · Me contacter. Elle change de couleur selon l'univers, elle ne perd jamais une entrée (bug actuel dans The Dark Lab à corriger). Bouton retour du navigateur fonctionnel. URL stable pour chaque fiche.

**Boutons** — un système unique, documenté dans `docs/refonte/02-design-system.md` :
- trois niveaux : bouton principal raffiné, bouton secondaire discret, lien éditorial souligné ;
- contours fins, flèche fine animée au survol, transitions de couleur ≈ 200–300 ms ;
- états repos, survol, actif, focus clavier visibles sur fond clair et sombre ;
- zones tactiles ≥ 44 × 44 px ;
- **un seul appel à l'action principal par section**. Pas de séries de boutons en bas de page.

**Transition entre univers** — interaction signature du site. Depuis le premier écran, l'arc sombre ou l'arc clair du halo se déploie et investit l'écran, la navigation bascule, la page univers apparaît dans la continuité. Pas un simple fondu. Courte (≈ 700–1100 ms), non bloquante, propriétés GPU uniquement. Repli `prefers-reduced-motion`, navigateur incompatible et mobile peu puissant. Arrivée directe par URL sans transition.

**Motion** — sobre ailleurs : révélations typographiques discrètes, masques photographiques, profondeur légère, micro-interactions, avec un vocabulaire commun (mêmes courbes, mêmes durées). Pas une animation différente par composant. Pas d'animations simultanées concurrentes, pas de scroll détourné, pas de son. Contenu lisible sans JavaScript et avant l'animation.

## 8. Contenus — règles

- Textes du cahier des charges marqués validés : **mot pour mot**. Seule la typographie française est appliquée (espace insécable avant « ? », « ! », « : », « ; » et avant « h »).
- Voix : « SJ Conseil » pour l'organisme, « The Dark Lab » pour les expériences, « je » sur la page À propos et dans la présentation de la fondatrice. Pas de « nous » laissant croire à une équipe salariée.
- N'inventer aucun chiffre, client, logo, témoignage, légende de photo, durée, certification, éligibilité au financement, qualification, modalité d'évaluation, URL ou référence juridique. Toute référence juridique française est vérifiée sur Legifrance.
- Aucun tarif nulle part. Aucune section témoignages, même vide. Aucun bouton inactif, aucun placeholder visible : un composant sans données ne s'affiche pas.

Chiffres validés (présentation en frise éditoriale sur fond ivoire, sans compteur spectaculaire) :
- 2019 — Création de SJ Conseil
- Depuis 2011 — Expérience professionnelle
- Environ 350 — Personnes formées chaque année
- Environ 800 — Heures de formation chaque année
Les volumes annuels sont des estimations moyennes : jamais présentés comme exacts, audités ou cumulés.

**The Dark Lab — 6 expériences**, en trois entrées :
- 01 Comprendre & anticiper : Le monde a changé (2 h) · Destination 2040 (2 h, 15 max)
- 02 Cadrer les décisions : L'Alliance des intelligences (2 h, 15 max) · Zone rouge (3 h, **présentiel uniquement**, 5 à 15)
- 03 Pratiquer & créer : Code DARK (3 h, 15 max) · Protocole 404 (4 h, **10 max**)
CTA fiche : « Organiser cette expérience ». Ne jamais dévoiler les surprises pédagogiques (passage vers 2040, scénarios de Zone rouge, contenu des défis de Code DARK). Visuels : uniquement les six visuels officiels validés.

**Recrutement, carrières & formation — 3 univers, 19 familles** :
- Recrutement : 6 familles
- Carrières & employabilité : 9 familles
- Formation & transformation des organisations : 4 familles (cet intitulé remplace « Formation & management » ; aucune famille Management, Leadership ou Conduite du changement)
Chaque fiche : intitulé, présentation, publics, objectifs, axes modulables, mention commune, CTA. Contenus définitifs, intégraux, sans rien déduire ni ajouter. Aucune durée, aucun horaire, aucun format imposé, aucun catalogue PDF, aucun configurateur ni panier.
CTA unique de tout l'univers RH : **« Construisons votre formation → »**.
Interdits spécifiques : l'intitulé « bilan de compétences » ; la méthode STAR dans la famille Carrières « Préparation aux entretiens » ; un module RPS ; présenter la QVCT comme une expertise en santé au travail ; attribuer à Stéphanie des qualifications financières ; préciser quel expert anime quelle partie de l'offre RSE.

## 9. Accueil — rappels propres à la page

- **Premier écran** : composition, halo, textes, palette, visuels, présentation des deux univers et liens inchangés. Seule l'animation de sortie vers les univers évolue. Vérification par comparaison visuelle avant/après (Playwright).
- Signature éditoriale conservée : « Je ne forme pas simplement aux métiers. / Je prépare à leur évolution. » Aucun slogan ajouté.
- Galerie cinématographique : principe et animations actuels conservés ; exactement les 12 visuels listés au cahier des charges ; « Fond d'écran TEAMS - webinaire (1).webp » remplace `IMG_5654.webp`. Gérer les variantes d'encodage des noms de fichiers. Aucune légende inventée.
- Présentation de la fondatrice courte (« Sérieuse sur le fond. Audacieuse sur la forme. »), lien « Découvrir mon parcours → » vers À propos.
- Frise de chiffres refondue (§ 8).
- « Quelques références » : frise de logos lente, interruptible, navigable à la main. Uniquement des logos présents sur l'ancien site **et** dans les ressources du projet. La Banque Postale et AFEC : pas sans validation.
- Conclusion « ET MAINTENANT ? » → « Échangeons sur votre projet → » vers Contact. Pas de formulaire sur l'accueil.

## 10. Outils et technologies

- Hébergement Vercel : **prévisualisation uniquement** tant que la production n'est pas validée.
- Framework existant du dépôt (Next.js présumé). [à confirmer après audit]
- Vérification (gratuits) : Playwright (captures responsive, avant/après), Lighthouse, GitHub (branche et pull request).
- Pas de nouvelle bibliothèque d'animation si le dépôt ou le CSS natif suffit (View Transitions, `clip-path`, IntersectionObserver). Aucune dépendance « au cas où ».

## 11. Structure du projet

[à confirmer après audit]
- `docs/refonte/cahier-des-charges.md` — prompt de refonte complet : consignes, textes validés des 6 expériences et des 19 familles, checklist de recette. **Source de vérité.**
- `docs/refonte/POINTS-A-VALIDER.md` — manques et validations en attente.
- `docs/refonte/00-audit.md` — récapitulatif d'audit.
- `docs/refonte/01-architecture.md` — arborescence, URL, redirections 301.
- `docs/refonte/02-design-system.md` — couleurs, typographies, boutons, halos, transitions, motion.
- `docs/refonte/CHANGELOG-refonte.md` — modifications par étape.
- Fichiers de données des contenus (galerie, logos, chiffres, expériences, familles) : emplacement fixé après audit.

Ne pas modifier sans prévenir : `vercel.json`, `next.config.*`, composants de formulaire et intégrations externes, composants du premier écran de l'accueil.
Ne jamais lire ni copier les valeurs des fichiers `.env*` (citer seulement le nom d'une variable).
À ignorer : `node_modules/`, `.next/`, `.vercel/`.

## 12. Commandes utiles

[à confirmer après audit, à partir de package.json]

```bash
npm install      # installation
npm run dev      # lancer en local
npm run lint     # qualité
npm run build    # build (écrit dans .next/ : ne pas lancer pendant l'audit en lecture seule)
```

## 13. Tests et définition de terminé

Avant de présenter la prévisualisation :
- build sans erreur, prévisualisation Vercel fonctionnelle ;
- premier écran de l'accueil identique (comparaison avant/après) ;
- liens internes et externes vérifiés, redirections 301 testées pour toute URL modifiée, aucune URL indexée en 404 ;
- formulaire de contact testé de bout en bout ;
- rendu à 320, 375, 768, 1024, 1440 et 1920 px sans débordement horizontal, et avec `prefers-reduced-motion` ;
- navigation clavier complète, focus visibles, interactions tactiles, lightbox et accordéons accessibles ;
- contrastes WCAG 2.2 AA (champagne sur ivoire, ivoire sur photo) ;
- Lighthouse mobile sur les 4 pages (cible indicative) : Performance ≥ 90, Accessibilité ≥ 95, SEO ≥ 95 ; CLS < 0,1 ; LCP de l'accueil non dégradé ;
- checklist de recette du cahier des charges complétée (OK / KO / à valider).

Mission terminée quand les 4 pages sont intégrées, les tests passés, et la prévisualisation validée par Stéphanie. Projet terminé quand la mise en production est explicitement autorisée.

## 14. Rapports

Écrire pour une décideuse non développeuse : la conséquence d'abord, la technique ensuite. Toujours distinguer **FAIT** (avec preuve : fichier, URL, mesure), **HYPOTHÈSE** et **RECOMMANDATION**.

Rapport final : lien de prévisualisation · modifications par page · choix technique de la transition (2 lignes) · éléments conservés · checklist de recette · scores Lighthouse · points à valider classés (autorisations photos et logos / données manquantes / URL et liens / mentions réglementaires) · confirmation qu'aucun déploiement en production n'a eu lieu. Mettre à jour `CHANGELOG-refonte.md`.

## 15. Décisions prises

- Deux univers à égalité sous la marque SJ Conseil ; The Dark Lab est une signature, pas une marque concurrente.
- Le premier écran de l'accueil est validé.
- Aucun tarif ; un seul catalogue RH modulable, deux entrées commerciales (entreprise / établissement de formation) vers la même cartographie.
- Pas de témoignages tant qu'aucun témoignage réel n'existe.
- Pas de formulaire sur l'accueil.
- Nom affiché sur le site : « Stéphanie Beaufumé ».
- Les six expériences sont visibles ensemble dans une même section ; pas de sous-page par entrée ; un carrousel n'est jamais l'accès unique.
- Cartographie RH en carrousel architectural à trois panneaux, sans rotation automatique.

Choix refusés : repartir de zéro ; une grille uniforme de cartes ; reproduire l'expérience immersive de thedarklab.vercel.app sur le site SJ Conseil.

## 16. Questions ouvertes

- Logos manquants par rapport à l'ancien site : à identifier pendant l'audit.
- Autorisations de publication des photos montrant des personnes reconnaissables ou des supports partenaires.
- URL du profil LinkedIn de Stéphanie (ne pas l'inventer).
- Outil de prise de rendez-vous éventuel pour la page Contact.
- Halo de fin de page fourni : à intégrer s'il s'harmonise, sinon à signaler.

Information manquante à faible risque : hypothèse explicite, consignée, et on avance. Risque élevé : demander.
