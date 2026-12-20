# Étape 3 : Design system

Statut : proposition PROVISOIRE, en attente de validation de Stéphanie.
Base : `cahier-des-charges.md` (sections 5, 20, 21), `01-architecture.md` (validée), CSS actuel (`styles.css`).

Mise à jour : les 6 maquettes ont été reçues le 17 décembre 2026 (voir point 0). Elles font foi : là où elles diffèrent de ce document, ce sont elles qui priment, sauf mention contraire. Aucun visuel n'a été créé ni copié dans le projet.

Légende : FAIT = constaté ou mesuré. HYPOTHÈSE = à confirmer. RECOMMANDATION = proposée, à valider.

## 0. Analyse des 6 maquettes reçues

Fichiers reçus (dans la conversation, non copiés dans le dépôt) : 1) page formation détaillée, 2) page formation en version courte, 3) page expérience The Dark Lab, 4) galerie des 6 expériences, 5) accueil, 6) image de fond sans texte.

| Maquette | Ce que je relève (FAIT) | Utilisation |
|---|---|---|
| 5. Accueil | Fond ivoire. Deux grandes formes courbes (noire à gauche, dorée et ivoire à droite) qui se croisent sur un filet lumineux doré. « The Dark Lab » et « Recrutement, carrières & formation » en grand serif gras, sous-titre en italique, flèche ronde cliquable. Mention supérieure en capitales espacées. Menu : Accueil, Expertises, Formations, The Dark Lab, Références, À propos, bouton noir « Me contacter ». | Hero de l'accueil |
| 6. Image de fond | Même composition que l'accueil, sans texte. Fichier reçu environ 1 672 par 941 pixels. | Fond du hero. Le fichier HD d'origine reste à fournir |
| 4. Galerie | Fond noir. Titre « The Dark Lab » à gauche, cercle ivoire à droite avec « L'Alliance des intelligences. Deux intelligences. Une nouvelle façon de travailler. ». 6 vignettes verticales côte à côte, chacune avec son visuel, son intitulé et une courte barre dorée. Menu : Accueil, Expériences, Méthode, À propos, bouton « Accès participant ». | Galerie. Les 6 sont visibles ensemble, sans carrousel (conforme au cahier) |
| 3. Page expérience | Fond noir. Image à gauche (planète et lever de soleil, courbes dorées), à droite : mention « EXPÉRIENCE », titre serif ivoire, sous-titre italique, 3 repères (type, durée, modalité), bouton à contour doré « Demander cette expérience », lien « Voir les autres expériences », flèche de retour. | Modèle de la page expérience |
| 1. Page formation détaillée | Fond ivoire. Image à gauche découpée en courbe avec filet doré, fil d'Ariane, mention « RECRUTEMENT », titre serif gras, sous-titre italique, paragraphe, 4 repères à icônes, deux colonnes « Sujets abordés » et « Compétences développées » avec coches, bouton doré « Demander un programme » et bouton à contour « Échanger sur votre projet ». | Modèle de la page formation |
| 2. Page formation courte | Même structure avec 3 repères et le lien « Voir les autres formations ». Image d'escalier et courbes. | Variante du hero de page formation |

Ce que les maquettes confirment : fond ivoire clair pour l'univers RH, noir profond pour The Dark Lab, doré, serif gras pour les titres, serif italique pour les sous-titres, sans-serif pour les textes, courbes et halos, images à gauche environ 45 %.

Ce qu'elles précisent par rapport à mon design system provisoire :

| # | Écart | Mesure (FAIT, couleurs lues sur les images, approximatives) | Conséquence |
|---|---|---|---|
| 1 | Fond ivoire plus chaud que `#F7F3EC` | Environ `#F9EDE4` à `#FAF2EB` | Ajuster l'ivoire à la valeur exacte des maquettes |
| 2 | Doré des boutons plus ambré que `#B99558` | Environ `#B37518` à `#BE7E1D` | Deux dorés : doré maquette pour boutons et filets, doré de texte plus foncé |
| 3 | Sous-titres en serif italique | Visible sur les 5 maquettes | Ajouter ce style à l'échelle typographique |
| 4 | Mentions supérieures en capitales très espacées, précédées d'un petit filet doré | Visible sur toutes les maquettes | Ajouter le composant « mention supérieure » |
| 5 | Boutons : principal doré avec texte serif, secondaire à contour, lien souligné | Maquettes 1, 2, 3 | Reprendre ces trois niveaux |
| 6 | Repères à icônes (3 ou 4) séparés par des filets verticaux | Maquettes 1, 2, 3 | Nouveau composant « repères » |
| 7 | Rouge pour « Zone rouge » dans la galerie | Environ `#D31C08` | Accent d'expérience, à limiter à cette vignette |

Points de vigilance relevés sur les maquettes :

1. **Contraste du bouton doré.** Texte ivoire sur le doré lu dans la maquette : environ 3,75 (minimum 4,5 pour du texte courant). Non conforme. Deux corrections possibles : texte noir sur le doré (5,16), ou doré plus foncé (par exemple `#8A5A12`, 5,34 sur ivoire, à valider).
2. **Texte gris du fil d'Ariane et des liens secondaires** : lu à environ 2,6 sur ivoire (HYPOTHÈSE, couleur lue sur l'image). À foncer pour atteindre 4,5.
3. **Image avec du texte intégré** (maquette 1) : la feuille « Recrutement, Besoin, Sourcing... » est incrustée dans la photo. C'est contraire à la règle « textes en HTML, jamais dans l'image » si c'est destiné à être publié tel quel.
4. **Images à caractère artificiel** (tasse et feuille, escalier, planète) : elles ressemblent à des images générées. Le cahier exige des photographies authentiques pour Stéphanie et ses interventions. Pour le reste, des visuels éditoriaux sont admis (section 9.5), mais l'origine est à confirmer. Je ne les copie pas dans le dépôt tant que vous ne me confirmez pas leur statut et leurs droits d'usage.
5. **Navigation différente de l'architecture validée.** Les maquettes affichent à la fois « Expertises » et « Formations » (doublon que le cahier demande d'éviter), et « Références » seulement sur l'accueil. Les pages Dark Lab ont leur propre menu (Accueil, Expériences, Méthode, À propos). Voir décision 6 ci-dessous.
6. **Mention supérieure incohérente** : la maquette 2 affiche « FORMATION » au-dessus d'un titre de la famille Recrutement.
7. **Logo incohérent** : « CONSEIL » en serif gras sur les maquettes 1 et 2, en sans-serif espacé sur la maquette 5.
8. **Libellés des boutons** : la maquette dit « Demander cette expérience », le cahier dit « Organiser cette expérience ». La maquette de formation propose « Demander un programme » et « Échanger sur votre projet ».
9. **« Conférence interactive »** (maquette 3) contre « Conférence immersive » sur la plateforme et dans le cahier.
10. **« Accès participant »** (maquettes 3 et 4) mène à la zone privée de la plateforme : un simple lien est possible, mais la zone elle-même reste hors périmètre.
11. **Dimensions** : les images reçues font environ 1 672 par 941. Le fond HD d'origine sans texte est nécessaire pour une qualité nette sur grand écran.

Légende de lecture pour la suite : les couleurs indiquées ci-dessus sont lues sur des images réduites et compressées, donc approximatives. Les codes exacts sont à confirmer avec les fichiers de conception d'origine.

## 1. Principes

- Deux univers, une même marque : The Dark Lab (sombre) et Recrutement, carrières & formation (ivoire). Ils partagent polices, espacements, composants et doré.
- Concept : le mouvement. Courbes et halos servent de lien entre les univers, jamais répétés mécaniquement.
- La qualité vient du détail : pas de cartes partout, pas de gros boutons, pas de néon, pas de verre excessif, pas de dégradés systématiques (interdits du cahier, section 5.6).
- Tous les textes du hero sont en HTML, jamais dans l'image.

## 2. Couleurs

Base : palette indicative du cahier, mesurée pour le contraste (norme WCAG, minimum AA = 4,5 pour le texte courant, 3 pour le grand texte).

| Nom | Code | Usage |
|---|---|---|
| Noir profond | `#0A0A0A` | Fond The Dark Lab, texte sur ivoire |
| Noir graphite | `#181818` | Surfaces sur fond noir |
| Ivoire | `#F7F3EC` | Fond de l'univers RH, texte sur noir |
| Blanc chaud | `#FFFCF7` | Surfaces claires, champs de formulaire |
| Doré champagne | `#B99558` | Accent sur fond sombre, filets, flèches |
| Doré foncé (à valider) | `#7A5C27` | Texte doré sur fond clair |
| Gris texte secondaire clair (à valider) | `#5C564C` | Texte secondaire sur ivoire |
| Gris texte secondaire sombre (à valider) | `#B5AEA2` | Texte secondaire sur noir |

Contrastes mesurés (FAIT, calcul sur les codes) :

| Texte | Fond | Rapport | Verdict AA texte courant |
|---|---|---|---|
| Ivoire `#F7F3EC` | Noir `#0A0A0A` | 17,9 | Réussi |
| Ivoire | Graphite `#181818` | 16,05 | Réussi |
| Noir `#0A0A0A` | Ivoire | 17,9 | Réussi |
| Doré `#B99558` | Noir `#0A0A0A` | 7,07 | Réussi |
| Doré `#B99558` | Graphite | 6,34 | Réussi |
| Doré `#B99558` | Ivoire | 2,53 | Raté (réservé aux éléments décoratifs) |
| Doré `#B99558` | Blanc chaud | 2,73 | Raté |
| Doré foncé `#7A5C27` | Ivoire | 5,6 | Réussi |
| Gris `#5C564C` | Ivoire | 6,57 | Réussi |
| Gris `#B5AEA2` | Noir | 8,99 | Réussi |

Règles :
1. Le doré `#B99558` n'est jamais utilisé comme couleur de texte sur fond clair. Sur ivoire : doré foncé `#7A5C27` pour le texte, `#B99558` seulement pour un filet décoratif.
2. Le doré reste un accent : pas de dominante jaune ou orange, pas d'effet métallique.
3. Aucun dégradé de fond systématique. Un dégradé n'est admis que pour les halos (point 6).

Écart avec le CSS actuel (FAIT) : le site utilise un doré plus clair (`#d2ad68`, rapport 9,85 sur noir), un fond `#080706` et une variable `--ivory` qui contient en réalité du noir (`styles.css:2`). Les variables doivent être renommées pour dire ce qu'elles contiennent.

## 3. Typographie

| Rôle | Police | Poids | Origine |
|---|---|---|---|
| Titres | Cormorant Garamond (serif éditoriale, déjà utilisée) | 500 et 600 | Déjà sur le site |
| Textes et navigation | DM Sans (sans-serif contemporaine, déjà utilisée) | 400, 500, 600 | Déjà sur le site |

- Conserver ces deux polices : elles correspondent à la consigne du cahier et évitent un changement visuel inutile.
- RECOMMANDATION : héberger les polices sur le site au lieu de les charger depuis Google (performance et données personnelles, voir risque de l'audit). Format WOFF2, uniquement les poids utilisés.
- HYPOTHÈSE : les maquettes peuvent imposer d'autres polices. À ajuster à leur réception.

Échelle proposée (RECOMMANDATION) :

| Niveau | Bureau | Mobile | Usage |
|---|---|---|---|
| Titre principal (H1) | 64 px | 38 px | Hero, une seule fois par page |
| Titre de section (H2) | 44 px | 30 px | Sections |
| Titre de bloc (H3) | 28 px | 22 px | Cartes, expériences |
| Texte courant | 18 px | 17 px | Paragraphes |
| Petit texte | 15 px | 15 px | Mentions, légendes (jamais en dessous de 14 px) |
| Mention supérieure | 13 px, capitales, espacement large | 12 px | « FORMATION · RH · TRANSFORMATION DES MÉTIERS » |

Interligne : 1,6 pour le texte courant, 1,1 à 1,2 pour les titres. Longueur de ligne : 60 à 75 caractères.

## 4. Espacements et grille

- Grille 12 colonnes sur bureau, largeur de contenu maximale 1 180 px (valeur déjà utilisée, `--max` dans `styles.css`).
- Unité de base 8 px. Espaces entre sections : 120 px sur bureau, 72 px sur mobile. Univers RH : espaces plus généreux que The Dark Lab.
- Marges latérales : 24 px sur mobile, 48 px sur tablette, au-delà centré.
- Seuils responsive proposés : mobile jusqu'à 640 px, tablette 641 à 1 024 px, bureau au-dessus. Le site actuel en utilise trois (560, 860 et 1 100 px) : à harmoniser.
- Composition spécifique par format, pas une simple réduction du bureau.

## 5. Composants

Les composants du site actuel (audit, point 9) sont réutilisés quand c'est pertinent. Légende : C = conserver, M = modifier, N = nouveau.

| Composant | Description | Statut | Origine |
|---|---|---|---|
| En-tête | Logo, 5 entrées et bouton « Prendre rendez-vous », menu mobile | M | En-tête actuel |
| Deux portes (hero) | Deux zones entièrement cliquables, flèches discrètes, poids visuel égal | M | `.universe-panel` |
| Bouton principal | Rectangle sobre, texte court, doré en accent. Hauteur 48 px, jamais volumineux | M | `.button` |
| Lien-flèche | Texte souligné avec flèche animée discrètement | N | |
| Carte famille RH | 3 compositions graphiques distinctes dans une même identité | M | `.expertise-card` |
| Liste de thématiques | Sans carte : typographie et filets | N | |
| Visuel d'expérience | Image officielle, intitulé, accroche courte, indication de navigation | M | `.dark-lab` |
| Page expérience | Image à gauche (environ 45 %), titre, accroche, description, informations pratiques, bouton à droite | N | |
| Page formation | Image à gauche, titre, accroche, sujets abordés, compétences, formats possibles, bouton à droite | N | |
| Bloc formats pédagogiques | 6 formats, un verbe chacun | N | |
| Carrousel photos | Réservé aux photos d'interventions, jamais seul accès aux expériences | C | `.field-carousel` |
| Références | Présentation éditoriale sobre plutôt qu'un mur de logos | M | `.logo-carousel` |
| Formulaire | Peu de champs, état d'erreur et de succès lisibles, consentement | M | `.contact-form` |
| Contact flottant | Appel à l'action permanent, discret | C | `.floating-contact` |
| FAQ | Questions repliables, accessibles au clavier | N | |
| Pied de page | FAQ, mentions légales, confidentialité, contact | M | |

Boutons : un seul bouton principal par écran. Pas de bouton volumineux, pas de dégradé, pas d'ombre portée forte.
Images : visuels officiels uniquement. Pas de pictogrammes décoratifs en série. Format WebP, texte alternatif obligatoire, dimensions déclarées pour éviter les décalages.

## 6. Halos, courbes et matières

C'est le cœur de la direction artistique. Sans maquettes, rien n'est figé : je propose seulement des règles d'usage.

| Règle | Détail |
|---|---|
| Fonction | Les courbes et halos relient les pages et symbolisent trajectoires, évolution, rencontre des intelligences |
| Univers The Dark Lab | Halo sombre, atmosphère cinématographique, contrastes maîtrisés |
| Univers RH | Halo lumineux, composition éditoriale, espaces généreux |
| Fréquence | Pas répétés mécaniquement sur toutes les pages |
| Format technique | Image optimisée (WebP) ou dégradé radial en CSS pour les halos simples. Pas de vidéo lourde |
| Matières | Surfaces mates, textures fines, ombres naturelles, lumière chaude. Pas de verre excessif |
| Source | Image de fond HD sans texte : à fournir |

## 7. Animations

Conforme au cahier (section 20) et à `prefers-reduced-motion` déjà géré par le site actuel.

| Animation | Durée | Règle |
|---|---|---|
| Transition entre les univers (halo qui s'étend) | 0,6 à 0,8 s | Passe en simple fondu si l'utilisateur réduit les animations |
| Image qui se déplace vers la gauche, contenu qui apparaît | 0,5 s | Alternative sans animation si elle nuit aux performances |
| Apparition au défilement | 0,3 à 0,5 s | Réutilise le système existant (`[data-reveal]`) |
| Survol, flèches | 0,2 s | Discret |
| Interdit | | Scroll imposé, son automatique, animation longue qui bloque, vidéo lourde en lecture automatique |

Si l'utilisateur a demandé moins d'animations : tout apparaît immédiatement, sans mouvement.

## 8. Accessibilité

- Contraste AA minimum partout (voir point 2).
- Focus visible sur tous les éléments interactifs (existe déjà, `styles.css:56`). À renforcer : contour doré 2 px avec décalage.
- Lien d'évitement « Aller au contenu » en début de page (absent aujourd'hui).
- Zones cliquables d'au moins 44 par 44 px.
- Navigation complète au clavier, y compris menu et FAQ.
- Textes alternatifs pour tous les visuels informatifs. Décoratifs : alternative vide.
- Les deux portes de l'accueil restent identifiables sur mobile.
- Objectif Lighthouse sur les pages pilotes (cible indicative du cahier) : performance 90, accessibilité 95, SEO 95. Non mesuré aujourd'hui (outil indisponible).

## 9. Fichiers et organisation

RECOMMANDATION, à valider avec l'architecture :
- Variables de couleur, de police et d'espacement regroupées dans un seul fichier, avec des noms parlants (`--noir-profond`, `--ivoire`, `--or`).
- Un fichier de styles par composant, au lieu d'un seul CSS de 1 600 lignes.
- Textes dans des fichiers de données séparés du code (décision 7 de l'architecture).

## 10. Points à arbitrer

| # | Décision | Options | Recommandation |
|---|---|---|---|
| 1 | Doré du site | `#B99558` (cahier) / `#d2ad68` (actuel) | Décidé par Stéphanie : `#B99558`. Il reste en accent (boutons, filets, flèches) ; `#7A5C27` pour le texte doré sur fond clair |
| 2 | Fond du site | Tout sombre (actuel) / deux univers (cahier) | Deux univers : sombre pour The Dark Lab, ivoire pour le reste |
| 3 | Polices | Conserver Cormorant Garamond et DM Sans / changer | Décidé par Stéphanie : Cormorant Garamond et DM Sans, hébergées sur le site |
| 4 | Gris de texte secondaire | `#5C564C` et `#B5AEA2` / autres | Décidé par Stéphanie : `#5C564C` sur fond clair, `#B5AEA2` sur fond sombre |
| 5 | Maquettes | Reçues le 17 décembre 2026 | Fait. Reste à fournir les fichiers sources et le fond HD |
| 6 | Navigation | Maquettes / architecture validée | Décidé par Stéphanie : sans « Expertises », « Formations » remplacé par « Recrutement, carrières & formation ». Menu propre aux pages The Dark Lab conservé |
| 7 | Bouton doré | Texte ivoire (maquette, contraste 2,7 avec `#B99558`) / texte noir / doré plus foncé | Conséquence du choix `#B99558` : fond `#B99558` avec texte noir `#0A0A0A` (contraste 7,07). Le doré plus foncé `#8A5A12` n'est plus nécessaire. À confirmer par Stéphanie |
| 8 | Visuels des maquettes | Utiliser tels quels / remplacer | Décidé par Stéphanie : pas d'image pour l'instant, elle les fournira. Les pages pilotes utiliseront des emplacements réservés et signalés |
| 9 | Logo | Serif / sans-serif espacé / signature manuscrite actuelle | Signature manuscrite « SJ Conseil » de Stéphanie (fichier actuel, 263 par 136 pixels, trop petit). Version vectorielle (SVG) à fournir, en noir et en blanc |
| 10 | Libellés des boutons | « Organiser / Demander cette expérience », « Demander un programme » | Décidé par Stéphanie : « Organiser cette expérience » pour The Dark Lab. « Demander un programme » (maquette) conservé pour les formations |

## 11. Ressources à fournir

- Maquettes : reçues (6 images). Reste à fournir les fichiers sources avec les codes couleur exacts et les polices utilisées.
- Image de fond HD sans texte (la version reçue fait environ 1 672 par 941 pixels).
- Visuels officiels des 6 expériences (déjà accessibles sur la plateforme, `/trois-portes/`, à récupérer avec votre accord).
- Photos authentiques de Stéphanie et des 4 experts.
- Logo SJ Conseil en haute définition (le fichier actuel ne pèse que 9 Ko, FAIT).

## 12. Prochaine étape

Étape 4 : les 5 pages pilotes (Accueil, Galerie The Dark Lab, Page expérience, 3 familles RH, Page formation) sur une adresse de test Vercel. Elle démarre uniquement après votre validation du design system et la réception des maquettes.
