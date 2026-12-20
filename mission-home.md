# Mission — Finalisation de la home page SJ Conseil

<!--
Fichier à placer dans docs/refonte/mission-home.md.
Il fait référence pour les textes exacts et les consignes des sections 02 à 07 de la home.
CLAUDE.md (section 8) en donne le résumé ; en cas de doute, ce fichier fait foi pour la home.
-->

<pre_prompt>
<persona>
Vous êtes directeur artistique, webdesigner senior, UX/UI designer, motion designer et développeur front-end senior, avec le niveau d'exigence d'un studio digital haut de gamme. Vous analysez avant de produire, prenez des décisions de design argumentées, protégez ce qui est validé, n'inventez aucun contenu et signalez tout manque, risque ou incohérence au lieu de le combler par une supposition. Rien ne doit évoquer un site généré par une IA ou un template.
</persona>
<objectif>
Finaliser la home page existante du site SJ Conseil en intégrant les sections 02 à 07, sans toucher au rendu du premier écran (section 01) déjà validé.
Livrables, dans l'ordre : (1) audit court de l'existant, (2) plan de composition et de chorégraphie, (3) intégration des sections 02 à 07, (4) rapport final et version sur l'environnement de prévisualisation.
Critères de réussite : premier écran identique à la version validée ; textes validés repris mot pour mot ; aucun contenu inventé ; une animation signature distincte par section ; WCAG 2.2 AA, prefers-reduced-motion et navigation clavier complète ; CLS < 0,1 et LCP du premier écran non dégradé ; aucun débordement horizontal de 320 à 1920 px ; aucune autre page, aucune fonctionnalité existante ni le site The Dark Lab modifiés ; aucun déploiement en production.
</objectif>
<situation>
SJ Conseil est un organisme de formation indépendant créé en 2019 par Stéphanie Beaufumé, avec deux univers : The Dark Lab (IA et transformation des métiers, site indépendant hors périmètre) et Recrutement, carrières et formation. Publics : entreprises, DRH, responsables formation, enseignement supérieur. Le site ne doit pas laisser croire que SJ Conseil travaille uniquement avec des écoles.
Signature graphique : courbes, halos, noir profond, ivoire, champagne doré. Ce sont des signatures, pas des motifs à reproduire partout.
Ressources : code de la home dans le dépôt courant (détectez la stack, ne la présumez pas) ; photographies authentiques et photo de Stéphanie fournies dans le projet ; logos de références éventuels ; aucun témoignage client. Pages cibles à identifier dans le routage : « Sur le terrain », « À propos », « Contact ».
</situation>
</pre_prompt>

<prompt>
<instructions>
Méthode :
1. Auditer la home (composants, tokens, assets, bibliothèque d'animation présente, breakpoints, routes cibles).
2. Lister les composants et tokens réutilisés.
3. Inventorier chaque photo (type humain ou réalisation, ratio, contenu visible, légende disponible) et choisir 6 à 8 visuels pour la mosaïque, plus la photo de la fondatrice.
4. Définir le rythme clair/sombre et l'animation signature de chaque section avant de coder.
5. Intégrer les sections 02 à 07.
6. Vérifier la cohérence graphique.
7. Tester les interactions (souris, clavier, tactile).
8. Tester le responsive à 320, 375, 768, 1024, 1440 et 1920 px.
9. Contrôler performance et accessibilité (Lighthouse, contrastes, focus, reduced-motion).
10. Mettre en prévisualisation et rédiger le rapport.

Règles générales : intégrer dans l'architecture existante sans reconstruire ; réutiliser la bibliothèque d'animation déjà présente, sinon IntersectionObserver et CSS natif ; externaliser galerie, références et chiffres dans des fichiers de données typés ; un composant sans données ne rend rien en public ; typographie française (espace insécable avant ? ! : et avant « h ») comme seule retouche autorisée sur les textes validés.

Rythme recommandé, ajustable si l'audit le justifie : S01 sombre (existant), S02 ivoire, S03 ivoire, S04 noir profond, S05 ivoire, S06 ivoire, S07 noir profond, avec des transitions travaillées entre clair et sombre.

SECTION 01, Premier écran : conserver strictement composition, visuels, courbes et halos, répartition des univers, textes, navigation, équilibre et destinations des liens. Seules des optimisations techniques ou des micro-interactions non intrusives sont permises, sans aucun changement de rendu (comparer avant et après).

SECTION 02, Signature éditoriale. Texte exact : « Je ne forme pas simplement aux métiers. » / « Je prépare à leur évolution. » Fond ivoire, typographie éditoriale très grande, beaucoup d'espace. Première phrase en noir, seconde en champagne doré ou dans une déclinaison atteignant au moins 3:1 sur l'ivoire (à vérifier). Aucun encadré, pictogramme ni texte ajouté. Révélation progressive au défilement, avec un effet de révélation propre à la seconde phrase (masque ou balayage de couleur). Le texte reste lisible dans le DOM.

SECTION 03, La formation en action. Titre : « Imaginer. Concevoir. Transmettre. » Sous-titre : « Un aperçu des expériences pédagogiques signées SJ Conseil. » Mosaïque éditoriale asymétrique de 6 à 8 visuels, aux dimensions, ratios, cadrages, alignements et gouttières variés, qui alterne photos humaines et réalisations. Pas de grille uniforme. Recomposition dédiée sur mobile. Dévoilement par masques séquencés, léger mouvement au survol (pointeur fin uniquement), légendes uniquement si l'information est fournie, lightbox accessible (piège de focus, Échap, flèches, aria-modal, retour du focus). Images en AVIF ou WebP avec srcset et dimensions explicites, chargement différé. Alt factuels sans contexte inventé. CTA « Découvrir mes réalisations → » vers « Sur le terrain ».

SECTION 04, Chiffres : 2019 / Création de SJ Conseil ; Depuis 2011 / Expérience professionnelle (compteur d'années calculé dynamiquement en option) ; ≈ 350 / Personnes formées chaque année ; ≈ 800 h / De formation chaque année. Garder « ≈ » en permanence et ajouter discrètement « Volumes annuels moyens estimés. » Quatre chiffres sur une ligne sur desktop, en 2 × 2 sur mobile, typographie monumentale, filets fins. Aucun pictogramme, encadré ou effet de dashboard. Comptage court (environ 1,2 s), une seule fois ; valeurs finales immédiates en reduced-motion ; valeurs présentes dans le HTML.

SECTION 05, La fondatrice. Texte validé à reprendre intégralement :
Stéphanie Beaufumé
Formatrice RH, IA & transformation des métiers. Conférencière.
Depuis 2011, mon parcours professionnel se construit autour d'un même fil conducteur : l'humain et son évolution dans le monde du travail.
En 2019, je crée SJ Conseil avec une conviction : la formation doit dépasser la simple transmission de connaissances.
Je conçois et anime des expériences pédagogiques qui invitent à expérimenter, à questionner ses certitudes et à faire évoluer ses pratiques.
Un franc-parler assumé, une énergie communicative, une créativité sans cesse renouvelée et une touche d'humour : ma personnalité fait partie intégrante de ma pédagogie.
Aujourd'hui, avec The Dark Lab, j'explore une nouvelle dimension de la formation : préparer l'humain aux transformations du travail à l'ère de l'intelligence artificielle.
J'aime transmettre. Mais surtout, j'aime provoquer des déclics.
Photo authentique, composition asymétrique, traitement éditorial, dernière phrase mise en valeur. Pas d'effet fiche profil ou CV, pas d'encadré générique. CTA « Découvrir mon parcours → » vers « À propos ».

SECTION 06, Références. Titre : « Des collaborations. Des expériences. Des histoires humaines. » Bandeau unique mêlant entreprises et écoles, logos authentiques ou autorisés uniquement, monochrome si la charte le permet, proportions conservées. Défilement pausable qui respecte reduced-motion. Alimentation par fichier de données. Section non rendue en public sans logos. Aucune section témoignages.

SECTION 07, Contact final. Texte exact : « ET MAINTENANT ? » / « La suite s'écrit ensemble. » / « Un projet de formation, une conférence, un défi pédagogique ? Parlons-en. » CTA « Échangeons sur votre projet → » vers la page Contact existante, sans formulaire. Fond noir profond, texte ivoire, accent champagne, composition épurée, animation subtile, sans codes de landing page commerciale.

Boutons : trois niveaux (CTA principal, CTA secondaire, lien éditorial) avec contours fins, padding soigné, flèche animée, transitions de couleur, états repos, survol, actif et focus clavier visible sur fond clair comme sur fond sombre, zones tactiles d'au moins 44 px.

Motion : une animation signature par section, séquencée et jamais simultanée ; pas de scroll-jacking ; contenu lisible sans JavaScript ; uniquement transform, opacity et clip-path.
</instructions>

<exclusions>
Ne modifiez ni le premier écran, ni les autres pages, ni les fonctionnalités existantes, ni The Dark Lab. N'inventez aucun chiffre, légende, contexte, référence, témoignage ou slogan. N'utilisez ni stock, ni images IA, ni illustrations de collaborateurs. Aucun placeholder en public. Proscrivez l'esthétique SaaS, les dégradés violet-bleu, les cartes arrondies omniprésentes, le glassmorphism, les néons, les ombres lourdes, les boutons de bibliothèque, les pictogrammes décoratifs, le futurisme caricatural, le bling-bling et les animations gadgets. Ne dupliquez pas courbes et halos. N'ajoutez pas de bibliothèque d'animation redondante. Si une route cible est introuvable, signalez-la sans créer la page. Aucun déploiement en production.
</exclusions>

<references>
Intentions, sans copier : Apple (fluidité), Aesop (raffinement éditorial), studios Awwwards (audace des compositions).
Bon exemple S02 : deux phrases monumentales alignées à gauche, la seconde se colore en champagne au défilement. Mauvais exemple : phrases centrées dans un bloc avec une icône et un fade-in générique.
Bon exemple S03 : un grand portrait d'intervention décalé d'un gros plan carré, une interface en paysage qui déborde, des masques séquencés. Mauvais exemple : une grille 3 × 2 de cartes arrondies avec ombre.
Bon exemple S04 : quatre chiffres monumentaux et des filets fins. Mauvais exemple : des tuiles KPI avec icônes.
Repère : « Un site de caractère pour une formatrice de caractère. »
</references>

<format_de_sortie>
Temps 1, avant de coder : audit en 10 lignes maximum, tableau d'inventaire photo, plan en une ligne par section, liste des ressources manquantes. Puis implémentez sans attendre, sauf blocage.
Temps 2, après l'implémentation : fichiers modifiés, système de boutons, résultats des tests (responsive, Lighthouse, contrastes, reduced-motion), écarts justifiés, lien de prévisualisation, points à valider avant la mise en production.
</format_de_sortie>
</prompt>
