# SJ Conseil — Refonte du site internet
## Cahier des charges stratégique, éditorial, graphique et technique

> **Emplacement :** `docs/refonte/cahier-des-charges.md`
> **Statut :** document de référence validé. En cas de doute, il prime sur toute autre source, sauf instruction contraire de Stéphanie.
> **Version :** décembre 2026
> **Lien avec CLAUDE.md :** CLAUDE.md résume le projet et les règles de travail. Ce document contient le détail complet et les textes validés.

---

## Sommaire

0. [Règles de lecture](#0-règles-de-lecture)
1. [Contexte](#1-contexte)
2. [Méthode de travail et étapes de validation](#2-méthode-de-travail-et-étapes-de-validation)
3. [Phase 0 — Audit de l'existant](#3-phase-0--audit-de-lexistant)
4. [Positionnement et stratégie éditoriale](#4-positionnement-et-stratégie-éditoriale)
5. [Direction artistique](#5-direction-artistique)
6. [Page d'accueil](#6-page-daccueil)
7. [The Dark Lab — pages](#7-the-dark-lab--pages)
8. [The Dark Lab — textes des six expériences](#8-the-dark-lab--textes-des-six-expériences)
9. [Recrutement, carrières & formation — pages](#9-recrutement-carrières--formation--pages)
10. [Catalogue Recrutement](#10-catalogue-recrutement)
11. [Catalogue Carrières & employabilité](#11-catalogue-carrières--employabilité)
12. [Catalogue Formation & développement des compétences](#12-catalogue-formation--développement-des-compétences)
13. [Formats pédagogiques](#13-formats-pédagogiques)
14. [La pédagogie SJ Conseil](#14-la-pédagogie-sj-conseil)
15. [À propos](#15-à-propos)
16. [Experts partenaires](#16-experts-partenaires)
17. [Références et preuves](#17-références-et-preuves)
18. [Contact](#18-contact)
19. [FAQ](#19-faq)
20. [Motion design et navigation](#20-motion-design-et-navigation)
21. [Responsive, accessibilité, performance](#21-responsive-accessibilité-performance)
22. [SEO et continuité technique](#22-seo-et-continuité-technique)
23. [Règles impératives](#23-règles-impératives)
24. [Points à arbitrer et ressources à fournir](#24-points-à-arbitrer-et-ressources-à-fournir)
25. [Ambition finale](#25-ambition-finale)

---

## 0. Règles de lecture

- **Textes validés :** les textes des sections 8 à 19 sont la base éditoriale. On ne les adapte que pour la lisibilité, sans modifier la nature des prestations.
- **[À vérifier]** : l'information doit être confirmée sur l'existant (site actuel ou plateforme The Dark Lab) ou par Stéphanie avant publication.
- **[À fournir]** : la ressource n'est pas encore disponible. On ne la remplace par aucun contenu inventé.
- **Rien n'est inventé :** aucun chiffre, témoignage, logo, référence, durée, certification, éligibilité au financement, référence juridique ou tarif.
- **Distinction systématique** dans tous les rapports : FAIT (constaté, avec preuve), HYPOTHÈSE (à confirmer) et RECOMMANDATION (proposée).

---

## 1. Contexte

### 1.1. SJ Conseil

SJ Conseil est un organisme de formation fondé en 2019 par Stéphanie Beaufumé-Jung *(nom d'usage à arbitrer, voir section 24)*.

Stéphanie est formatrice RH. Elle est spécialiste du recrutement, de l'employabilité, de l'ingénierie pédagogique et de la transformation des métiers à l'ère de l'intelligence artificielle. Elle intervient aussi comme conférencière et est connue sous le nom de « Dark Vador du recrutement ».

**Publics accompagnés :**
- entreprises ;
- DRH ;
- responsables formation ;
- responsables du développement des compétences ;
- établissements d'enseignement supérieur ;
- directeurs pédagogiques ;
- responsables carrière ;
- organismes de formation.

SJ Conseil est une structure indépendante incarnée par Stéphanie. Elle s'appuie sur un réseau de **quatre experts partenaires**. Stéphanie reste l'interlocutrice commerciale principale.

### 1.2. Évolution du positionnement

La refonte accompagne le développement de SJ Conseil en 2027, et notamment le **lancement commercial de The Dark Lab**.

Le site présente deux univers complémentaires, **à égalité** :

| | Univers | Promesse |
|---|---|---|
| 01 | **The Dark Lab** | Des expériences immersives consacrées à l'IA, à la transformation des métiers et aux nouvelles pratiques professionnelles. |
| 02 | **Recrutement, carrières & formation** | Des formations RH, des cours, des ateliers et des dispositifs pédagogiques pour développer les compétences et l'employabilité. |

- **SJ Conseil** est la marque principale.
- **The Dark Lab** est une marque et une signature pédagogique développées par SJ Conseil.

### 1.3. Écosystème digital

| Site | URL | Rôle | Périmètre |
|---|---|---|---|
| Site commercial | https://www.sjconseil.fr | Présente, explique, rassure et commercialise les offres | **Objet de la refonte** |
| Plateforme immersive | https://thedarklab.vercel.app | Fait découvrir et vivre les expériences | **Hors périmètre** : consultation des pages publiques et liens uniquement |

Le site SJ Conseil présente commercialement les six expériences The Dark Lab, **sans reproduire la plateforme immersive**.

Les fonctionnalités pédagogiques, les accès participants, les interfaces formatrice, les bases de données et l'authentification de The Dark Lab sont **préservés et intouchables**.

---

## 2. Méthode de travail et étapes de validation

Chaque étape se termine par une **validation explicite de Stéphanie** avant la suivante.

| Étape | Contenu | Livrable | Validation |
|---|---|---|---|
| **1. Audit** | Analyse de l'existant (section 3) | `docs/refonte/00-audit.md` | ✅ requise |
| **2. Architecture** | Arborescence, parcours utilisateurs, pages conservées, modifiées et créées, redirections | `docs/refonte/01-architecture.md` | ✅ requise |
| **3. Design system** | Couleurs, typographies, composants, halos, matières, espacements, animations, règles responsive (à partir des maquettes) | `docs/refonte/02-design-system.md` | ✅ requise |
| **4. Pages pilotes** | 1. Accueil · 2. Galerie des 6 expériences · 3. Page expérience · 4. Les 3 familles RH · 5. Page formation | Prévisualisation Vercel | ✅ requise avant toute autre page |
| **5. Déploiement des contenus** | 6 expériences, 21 thématiques, formats, pédagogie, À propos, experts, références, contact, FAQ | Prévisualisation Vercel | ✅ requise |
| **6. Recette** | Liens, formulaires, navigation, animations, responsive, accessibilité, performances, SEO, cohérence éditoriale, préservation des fonctionnalités | Rapport d'anomalies et de corrections | ✅ requise |
| **7. Mise en production** | Prévisualisation finale, puis publication | — | ✅ **validation finale obligatoire** |

**Règles de développement :**
- réutiliser les composants pertinents ;
- préserver les fonctionnalités opérationnelles ;
- ne pas reconstruire sans justification ;
- ne pas ajouter de dépendance inutile ;
- ne supprimer aucune ressource sans validation ;
- travailler sur une branche dédiée ;
- documenter chaque modification dans `docs/refonte/CHANGELOG-refonte.md` ;
- tester après chaque étape.

**Interdit :** publier automatiquement sur le site officiel.

---

## 3. Phase 0 — Audit de l'existant

> **Ne pas commencer par reconstruire le site.** L'objectif est d'identifier ce qui fonctionne, ce qui doit être conservé, ce qui doit évoluer et ce qui doit être créé.
> **Pendant l'audit : lecture seule.** Aucun fichier modifié, aucun commit, aucun déploiement. Toute commande qui écrit (build, install) est soumise à autorisation.

### 3.0. Inventaire des accès

Pour chaque ressource, indiquer son statut : accessible / partiel / inaccessible.

Ressources à inventorier : dépôt, framework, configuration de déploiement, pages publiques de sjconseil.fr et de The Dark Lab, maquettes, image de fond, photographies, sitemap, analytics.

**Ne jamais prétendre avoir audité une ressource inaccessible.**

### 3.1. Audit technique

À analyser, avec chemins de fichiers à l'appui :
- arborescence du projet ;
- framework et version ;
- routeur ;
- pages et routes ;
- layouts ;
- composants, avec repérage de ceux qui sont réutilisables ;
- feuilles de style, variables, couleurs et polices déclarées ;
- systèmes de navigation ;
- animations existantes et respect de `prefers-reduced-motion` ;
- formulaires : service d'envoi, validation, anti-spam, état de fonctionnement ;
- intégrations externes ;
- dépendances : obsolètes, inutilisées, lourdes, vulnérables ;
- ressources graphiques, photographies et polices : formats et poids ;
- configurations de déploiement ;
- performances : Core Web Vitals mesurés (LCP, INP, CLS) ;
- responsive ;
- accessibilité ;
- métadonnées SEO ;
- problèmes techniques et dette technique.

Ne changer ni de framework, ni d'hébergement, ni d'architecture sans justification (coût, risque, gain) et validation préalable.

Ne jamais afficher la valeur d'un secret : citer seulement le nom de la variable et le fichier.

### 3.2. Audit éditorial

Contenus à relever :
- présentation de SJ Conseil ;
- présentation de Stéphanie ;
- offres de formation ;
- expertises ;
- références clients ;
- témoignages ;
- photographies d'intervention ;
- informations pratiques et coordonnées ;
- liens externes ;
- mentions légales et politique de confidentialité ;
- informations réglementaires liées à l'activité de formation : numéro de déclaration d'activité, certification éventuelle. Relever leur présence ou leur absence, sans conclusion juridique, et marquer [À vérifier sur Legifrance].

Verdict pour chaque contenu : conserver / adapter / obsolète / manquant.

Ne supprimer aucun texte automatiquement. Ne pas réécrire un contenu déjà satisfaisant.

### 3.3. Audit commercial et UX

| Profil | Besoin |
|---|---|
| A — DRH | Une formation pour ses collaborateurs ou ses managers |
| B — Responsable formation | Une intervention, un programme, des objectifs pédagogiques, des modalités |
| C — Directeur pédagogique | Un cours, un module, un séminaire ou une expérience à intégrer dans un cursus |
| D — Responsable carrière | Des ateliers pour développer l'employabilité des étudiants |

Pour chaque profil, noter de 1 à 5 avec justification :
- compréhension immédiate du positionnement (moins de 5 secondes) ;
- identification des offres ;
- nombre de clics **mesuré**, jusqu'à l'offre puis jusqu'au contact ;
- compréhension des bénéfices ;
- visibilité des formats pédagogiques ;
- crédibilité de l'organisme ;
- facilité de prise de contact.

### 3.4. Audit de l'écosystème The Dark Lab

Sur les **pages publiques uniquement**, relever pour chaque expérience :
- intitulé exact ;
- visuel officiel ;
- description ;
- durée ;
- modalités ;
- liens pertinents ;
- éléments réutilisables.

Comparer ce relevé aux textes validés de la section 8 et signaler tout écart, y compris sur le nombre d'expériences.

Ne pas toucher aux accès participants, aux interfaces privées, aux bases de données ni aux expériences.

### 3.5. Inventaire SEO

- Lister toutes les URL actuelles, à partir du sitemap et des liens internes.
- Pour chaque URL, relever : title, meta description, H1, statut HTTP, rôle commercial et destination probable après refonte.
- Cet inventaire sert de base au plan de redirections 301.

### 3.6. Restitution

1. Synthèse décideur (5 lignes maximum).
2. Inventaire des accès.
3. Audits technique, éditorial, UX, The Dark Lab et SEO.
4. Tableau de restitution :

| Élément existant | Diagnostic (FAIT / HYPOTHÈSE) | Conserver | Modifier | Créer | Priorité · Effort |
|---|---|---|---|---|---|

5. Points forts, problèmes prioritaires, composants réutilisables, contenus à conserver.
6. Risques techniques : probabilité, impact, prévention.
7. Décisions à arbitrer, avec recommandation.
8. Ressources à fournir.
9. Plan de refonte progressif.

**Échelle de priorité :**
- P0 : bloquant ou risque ;
- P1 : impact commercial fort ;
- P2 : amélioration notable ;
- P3 : finition.

**Échelle d'effort :**
- S : moins d'une demi-journée ;
- M : 1 à 2 jours ;
- L : plus de 2 jours.

> **À la fin de la Phase 0 : arrêt et attente de validation.**

---

## 4. Positionnement et stratégie éditoriale

### 4.1. Positionnement

SJ Conseil est identifié comme un **organisme de formation** spécialisé dans :
- le recrutement ;
- les carrières et l'employabilité ;
- les ressources humaines ;
- le développement des compétences ;
- l'ingénierie pédagogique ;
- l'intelligence artificielle ;
- la transformation des métiers.

Le cœur de l'activité est la formation. SJ Conseil n'est **pas** positionné en priorité comme cabinet de conseil RH.

### 4.2. Signature éditoriale

**Proposée :** « Apprendre autrement. Agir concrètement. Anticiper demain. »

Elle doit relier les deux univers. *(À arbitrer avec la signature existante « Du concret. Dès demain. », voir section 24.)*

### 4.3. Différenciation

À valoriser :
- une expertise métier issue du terrain ;
- une expérience du recrutement ;
- une connaissance approfondie de l'enseignement supérieur ;
- une maîtrise de l'ingénierie pédagogique ;
- une expertise RH ;
- une expertise en intelligence artificielle ;
- une capacité à créer des dispositifs pédagogiques originaux ;
- une pédagogie active et expérientielle.

À retenir aussi :
- La gamification est un **levier pédagogique**, pas la promesse commerciale principale.
- SJ Conseil n'est pas une agence événementielle.
- On ne reproduit pas le positionnement de concurrents comme FindYourWay. On retient seulement leur capacité à rendre l'offre **immédiatement compréhensible pour les décideurs**.

### 4.4. Règle éditoriale fondamentale

> **Le décideur doit comprendre ce qu'il achète. Le participant doit avoir envie de découvrir ce qu'il va vivre.**
> Le mystère peut concerner le scénario pédagogique, jamais la nature de la prestation.

### 4.5. Voix et pronoms

| Usage | Formulation |
|---|---|
| L'organisme et les offres | « SJ Conseil » |
| Les expériences | « The Dark Lab » |
| Page À propos, prises de parole de Stéphanie | « je » |
| Présentation des formations | Formulations directes |
| Collaborateurs externes | « les experts partenaires de SJ Conseil » |

À éviter : le « nous » institutionnel, qui laisserait croire à une équipe salariée.

> **SJ Conseil est la marque. Stéphanie en est l'incarnation. The Dark Lab en est la signature innovante.**

---

## 5. Direction artistique

### 5.1. Références graphiques

Les maquettes validées et l'image de fond HD sans texte **[À fournir]** constituent la direction artistique prioritaire. Ce ne sont pas de simples inspirations.

À analyser précisément :
- composition et proportions ;
- lumière et matières ;
- courbes et halos ;
- contrastes ;
- typographie ;
- espaces négatifs ;
- hiérarchie visuelle.

### 5.2. Concept créatif : le mouvement

Les courbes et les halos symbolisent :
- les trajectoires professionnelles ;
- l'évolution des compétences ;
- la transformation des métiers ;
- la rencontre des intelligences ;
- le développement des talents.

Ils créent une continuité graphique entre les univers, **sans être répétés mécaniquement** sur toutes les pages.

### 5.3. Palette indicative

À ajuster selon les maquettes.

| Nom | Code |
|---|---|
| Noir profond | `#0A0A0A` |
| Noir graphite | `#181818` |
| Ivoire | `#F7F3EC` |
| Blanc chaud | `#FFFCF7` |
| Doré champagne | `#B99558` |

Le doré reste maîtrisé. À éviter : dominantes jaunes, orange vif, effets métalliques excessifs.

### 5.4. Typographie

- **Titres :** serif éditoriale à forte présence graphique.
- **Textes et navigation :** sans-serif contemporaine.
- Priorité à la lisibilité et à l'élégance.
- Pas de typographie futuriste ni excessivement luxueuse.

### 5.5. Matières et lumière

À rechercher :
- surfaces mates ;
- textures fines ;
- matières réalistes ;
- courbes sculpturales ;
- ombres naturelles ;
- lumière chaude et maîtrisée ;
- détails précis ;
- contrastes profonds.

> La qualité vient du détail, pas de l'accumulation.

### 5.6. Éléments interdits

| Interdit | À faire à la place |
|---|---|
| Site générique de startup IA | Éditorial singulier |
| Esthétique de marque de parfum, bling-bling | Élégance sobre |
| Néon, gradients systématiques, verre excessif | Lumière chaude, matières mates |
| Cartes génériques partout | Hiérarchie typographique, espaces négatifs |
| Boutons inutilement volumineux | CTA discrets et précis |
| Pictogrammes décoratifs omniprésents | Typographie et photographie |
| Animations spectaculaires sans intérêt UX | Micro-interactions utiles |
| Photographies artificielles de Stéphanie | Photographies authentiques [À fournir] |
| Portraits fictifs de partenaires | Photographies réelles, ou emplacement réservé et signalé |

### 5.7. Deux univers graphiques

| The Dark Lab | Recrutement, carrières & formation |
|---|---|
| Noir profond | Ivoire lumineux |
| Ivoire | Noir |
| Doré discret | Doré champagne |
| Photographies cinématographiques | Composition éditoriale |
| Atmosphère immersive | Espaces généreux |
| Contrastes maîtrisés | Atmosphère professionnelle et contemporaine |

Les deux univers sont distincts mais appartiennent à la même marque.

---

## 6. Page d'accueil

### 6.1. Navigation

Structure indicative :

**Accueil · Expertises · Formations · The Dark Lab · Références · À propos · Me contacter**

- Éviter la redondance entre Expertises et Formations.
- La navigation définitive est proposée après l'audit, avec l'objectif de réduire le nombre de clics.

### 6.2. Hero principal

- Reprendre fidèlement la maquette d'accueil validée **[À fournir]**.
- Utiliser l'image de fond sans texte **[À fournir]**.
- Écrire **tous les textes en HTML**, jamais incrustés dans l'image. Cela garantit la qualité typographique, le responsive, l'accessibilité, le SEO et des modifications simples.
- La bannière représente la rencontre des deux univers par de grandes courbes abstraites.
- Pas de portrait, pas de photographie de personne, pas d'accumulation de slogans.

**Mention supérieure :**
FORMATION · RH · TRANSFORMATION DES MÉTIERS

| Porte gauche | Porte droite |
|---|---|
| **The Dark Lab** | **Recrutement, carrières & formation** |
| Des expériences immersives pour repenser le travail. | Développer les talents et les compétences. |

- Les deux zones sont **entièrement cliquables**.
- Elles portent des flèches discrètes et élégantes.
- Elles ont un **poids visuel et commercial équivalent**.

### 6.3. Continuité graphique

Pas de succession de sections visuellement indépendantes. Les courbes, les matières et les transitions relient le hero aux contenus suivants.

### 6.4. Entrées par type de client

Ces entrées sont placées plus bas dans la page. Elles **ne remplacent pas** les deux portes principales.

**Vous êtes une entreprise**
Développez les compétences de vos collaborateurs, accompagnez vos managers et préparez la transformation de vos métiers.
*Formations RH · Ateliers · Séminaires · Conférences · IA*

**Vous êtes un établissement d'enseignement supérieur**
Développez l'employabilité de vos étudiants, professionnalisez vos cursus et enrichissez vos dispositifs pédagogiques.
*Cours · Ateliers carrière · Simulations · Séminaires · Expériences immersives*

Ne pas dupliquer le catalogue. Utiliser des filtres ou des sélections de formations selon le public.

### 6.5. Autres contenus

- Une présentation courte de SJ Conseil.
- Les formats pédagogiques.
- Des photographies authentiques d'intervention.
- Les références clients.
- Une présentation succincte de Stéphanie.
- Un appel à la prise de contact.

La page d'accueil doit rester courte.

---

## 7. The Dark Lab — pages

### 7.1. Page de présentation

Une transition immersive mène vers l'univers sombre. La page reprend la composition validée, avec la rencontre des halos.

**Signature :** L'Alliance des intelligences
**Sous-titre :** Deux intelligences. Une nouvelle façon de travailler.

**Présentation :**
Six expériences immersives pour comprendre les transformations en cours, expérimenter de nouvelles pratiques et développer les compétences de demain.
Des conférences, des ateliers, des laboratoires d'expérimentation et des jeux de décision pour apprendre autrement à l'ère de l'intelligence artificielle.

### 7.2. Galerie des six expériences

- Les six expériences sont **visibles simultanément sur ordinateur**.
- On utilise les **visuels officiels existants**. Aucun nouveau visuel sans validation.
- Pas de carrousel horizontal comme seul moyen d'accès.
- Chaque expérience montre : son visuel, son intitulé officiel, une courte accroche si nécessaire et une indication discrète de navigation.
- Pas de description complète dans la galerie.
- Les intitulés sont vérifiés sur la version actuelle de The Dark Lab.

### 7.3. Page individuelle d'une expérience

La page reprend la dernière maquette validée **[À fournir]**.

| Gauche (environ 45 %) | Droite |
|---|---|
| Une image forte | Titre · Accroche · Description · Informations pratiques · Bouton de contact |

- Fond noir profond, typographie ivoire, aucune surcharge graphique.
- Dans la continuité de la page : objectifs et compétences développées.
- Le décideur accède aux informations essentielles sans multiplier les clics.
- **CTA :** « Organiser cette expérience », avec un lien vers la plateforme The Dark Lab quand c'est pertinent.

---

## 8. The Dark Lab — textes des six expériences

> Textes validés. On ne les adapte que pour la lisibilité. Durées, modalités et intitulés sont à vérifier sur l'existant.

### 01 — LE MONDE A CHANGÉ

#### Le monde a changé. Et vous ?

Une conférence immersive pour comprendre les transformations du monde du travail à l'ère de l'intelligence artificielle.

**L'enjeu**
Nos métiers évoluent. Nos compétences se transforment. Nos certitudes sont bousculées. Mais avons-nous réellement pris conscience de l'ampleur de ces changements ?

**L'expérience**
Une conférence rythmée par des chiffres, des situations concrètes, des questionnements et des prises de conscience.
Les participants portent un regard différent sur leur métier, leur expertise et leur rapport à l'intelligence artificielle.
Une expérience qui questionne autant qu'elle éclaire.

**Les compétences développées**
- Comprendre les transformations du monde du travail.
- Identifier les impacts de l'IA sur les métiers et les compétences.
- Développer son esprit critique.
- Anticiper l'évolution de ses pratiques professionnelles.

**En pratique**
Conférence immersive · 1 h 30 à 2 h · À distance

*Comprendre. Questionner. Anticiper.*

---

### 02 — DESTINATION 2040

#### Votre prochain voyage ne sera pas géographique.

Une expérience prospective pour explorer le monde du travail de demain et préparer les décisions d'aujourd'hui.

**L'enjeu**
Comment préparer l'avenir professionnel lorsque les métiers, les organisations et les compétences se transforment ?

**L'expérience**
Direction 2040.
Les participants imaginent le monde du travail de demain et leur futur quotidien professionnel.
Ils confrontent leurs propres réflexions aux possibilités offertes par l'intelligence artificielle, puis vivent une expérience interactive de connexion avec le futur.
Ils reviennent ensuite dans le présent pour identifier les compétences à développer et les décisions à prendre dès aujourd'hui.

> ⚠️ Ne pas dévoiler intégralement le scénario de The Dark Twin.

**Les compétences développées**
- Développer sa capacité de projection.
- Anticiper les transformations des métiers.
- Identifier les compétences émergentes.
- Adapter sa stratégie de développement professionnel.
- Construire des pistes d'action.

**En pratique**
Atelier prospectif immersif · Réflexion individuelle et collective · Animation interactive · Durée [À vérifier]

*Explorer. Se projeter. Préparer.*

---

### 03 — CODE DARK

#### Changez vos réflexes. Pas seulement vos prompts.

Un laboratoire d'expérimentation pour transformer sa façon de travailler avec ChatGPT.

**L'enjeu**
Utiliser ChatGPT est devenu courant. Exploiter pleinement son potentiel reste une compétence à construire.

**L'expérience**
Des défis. Des expérimentations. Des révélations.
Les participants travaillent directement dans leur propre ChatGPT et découvrent progressivement la méthode DARK.
Ils confrontent leurs habitudes à de nouvelles méthodes d'interaction, personnalisent leur environnement et expérimentent des usages directement transposables à leur quotidien professionnel.
Ce n'est pas une énième formation au prompting.

**Les compétences développées**
- Structurer ses interactions avec l'IA.
- Personnaliser son environnement ChatGPT.
- Développer de nouvelles méthodes de travail.
- Challenger et améliorer les résultats obtenus.
- Renforcer son autonomie.

**En pratique**
Laboratoire d'expérimentation · 3 h · Manipulation individuelle · Présentiel ou distanciel

*Expérimenter. Décrypter. Transformer.*

---

### 04 — ZONE ROUGE

#### Jusqu'où êtes-vous prêt à aller ?

Un jeu de décisions immersif pour explorer les limites et les responsabilités liées à l'utilisation de l'intelligence artificielle.

**L'enjeu**
Gagner du temps. Réduire les coûts. Améliorer la performance.
Mais à quel prix ? Et au détriment de qui ?

**L'expérience**
Les participants sont plongés dans des situations professionnelles sous tension.
Ils incarnent différents acteurs, défendent des intérêts parfois contradictoires, débattent et prennent des décisions face à des dilemmes liés à l'utilisation de l'IA.
Confidentialité, transparence, éthique, responsabilité : chaque décision a des conséquences.
L'expérience est complétée par des apports permettant de comprendre les risques et les limites des usages professionnels de l'IA.

**Les compétences développées**
- Identifier les risques liés aux usages de l'IA.
- Développer son discernement.
- Arbitrer entre performance et responsabilité.
- Argumenter une décision professionnelle.
- Définir les limites de ses propres usages.

**En pratique**
Jeu de rôles immersif · Décisions collectives · Débats · Apports théoriques · Débriefing animé · Durée [À vérifier]

*Choisir. Décider. Assumer.*

---

### 05 — L'ALLIANCE DES INTELLIGENCES

#### L'IA peut le faire. Mais doit-elle le faire ?

Un atelier d'expérimentation pour construire une collaboration pertinente entre intelligence humaine et intelligence artificielle.

**L'enjeu**
Tout déléguer à l'IA ? Tout conserver entre les mains de l'humain ?
La véritable compétence réside dans notre capacité à choisir.

**L'expérience**
À travers des situations professionnelles concrètes, les participants analysent différentes activités et déterminent la place que doivent occuper l'humain, l'intelligence artificielle ou leur collaboration.
Ils questionnent leurs pratiques, identifient leur valeur ajoutée et construisent de nouveaux modes de fonctionnement.
L'objectif n'est pas de choisir entre deux intelligences, mais d'apprendre à les faire travailler ensemble.

**Les compétences développées**
- Identifier les capacités et les limites de l'IA.
- Analyser la valeur ajoutée humaine.
- Arbitrer les activités à déléguer ou à conserver.
- Développer une collaboration humain-IA pertinente.
- Repenser ses pratiques professionnelles.

**En pratique**
Atelier collaboratif · Situations professionnelles · Expérimentation et réflexion collective · Durée [À vérifier]

*Distinguer. Arbitrer. Collaborer.*

---

### 06 — PROTOCOLE 404

#### Et si votre prochain outil de travail n'existait pas encore ?

Un laboratoire de création pour transformer une problématique professionnelle en prototype fonctionnel grâce à Claude.

**L'enjeu**
L'intelligence artificielle permet désormais d'aller au-delà de la production de contenus.
Elle permet également de concevoir des outils, des interfaces et de nouvelles solutions professionnelles.

**L'expérience**
Les participants découvrent les possibilités offertes par Claude et expérimentent différentes méthodes de création.
À partir d'une problématique concrète de leur métier, ils imaginent, construisent et testent leur propre prototype.
L'expérience se termine par un showroom permettant de présenter les solutions imaginées.
L'objectif n'est pas de devenir développeur, mais d'apprendre à transformer une idée en solution expérimentable.

**Les compétences développées**
- Identifier une problématique professionnelle.
- Concevoir une solution avec l'intelligence artificielle.
- Exploiter les fonctionnalités de création de Claude.
- Prototyper et tester une idée.
- Présenter une solution et envisager ses applications.

**En pratique**
Laboratoire de création · Claude · Prototypage · Showroom final · Durée et prérequis techniques [À vérifier avant publication]

*Imaginer. Construire. Tester.*

---

## 9. Recrutement, carrières & formation — pages

### 9.1. Direction artistique

L'univers est clair, lumineux et éditorial, à dominante ivoire. Il reprend les courbes et les matières de l'accueil, mais **pas** l'ambiance sombre de The Dark Lab.

### 9.2. Présentation générale

#### Développer les compétences. Révéler les potentiels. Accompagner les évolutions.

Les métiers évoluent, les attentes changent, les pratiques professionnelles se transforment.

SJ Conseil accompagne les entreprises et les établissements d'enseignement supérieur à travers des formations concrètes, participatives et ancrées dans la réalité du terrain.

Trois domaines d'expertise. Une même conviction : les compétences se construisent par l'expérimentation.

### 9.3. Organisation

Les **trois familles sont visibles immédiatement** :
- Recrutement ;
- Carrières & employabilité ;
- Formation & développement des compétences.

- Trois compositions graphiques distinctes, dans une même identité.
- Au clic, les thématiques correspondantes s'affichent.
- **Un seul catalogue**, modulable selon les publics. Pas trois catalogues séparés (entreprises / écoles / organismes de formation).

### 9.4. Navigation progressive

Ne pas afficher les 21 thématiques sous forme de liste interminable. La navigation se fait en trois temps :
1. choix de la famille ;
2. présentation des thématiques ;
3. consultation du détail.

### 9.5. Page individuelle d'une formation

Elle reprend le modèle graphique validé.

| Gauche | Droite |
|---|---|
| Image authentique ou visuel éditorial pertinent | Titre · Accroche · Description courte · Sujets abordés · Compétences développées · Formats possibles · Bouton de contact |

- Textes courts.
- Les sujets abordés sont une **base modulable**.
- **Aucune durée fixe inventée** : les interventions sont adaptées aux besoins du client.

---

## 10. Catalogue Recrutement

### Recruter ne s'improvise pas.

Identifier les bons profils, évaluer les compétences, comprendre les motivations et prendre des décisions éclairées.
Développez une approche du recrutement adaptée aux transformations du marché du travail.

| # | Thématique | Accroche | Description | Sujets abordés |
|---|---|---|---|---|
| 01 | Les fondamentaux du recrutement | De l'expression du besoin à la décision finale. | Construire et piloter un processus de recrutement structuré. | Analyse du besoin · Définition du profil · Stratégie de recrutement · Rédaction des offres · Sélection des candidatures · Prise de décision |
| 02 | Sourcing & recrutement digital | Trouver les talents là où ils se trouvent. | Développer des méthodes de recherche et d'approche adaptées aux nouveaux usages numériques. | Stratégie de sourcing · LinkedIn · Recherche de profils · Approche directe · ATS · Outils digitaux |
| 03 | Techniques d'entretien de recrutement | Au-delà du CV, identifier les compétences et le potentiel. | Développer des techniques d'entretien permettant d'évaluer les candidats avec méthode et discernement. | Préparation de l'entretien · Techniques de questionnement · Écoute active · Évaluation des compétences · Biais cognitifs · Non-discrimination · Simulations d'entretien |
| 04 | Recrutement & intelligence artificielle | Les outils évoluent. Les exigences aussi. | Comprendre les transformations du recrutement et mobiliser l'intelligence artificielle de manière pertinente et responsable. | IA appliquée au recrutement · Automatisation · Analyse des usages · Optimisation des processus · Biais et risques · Responsabilité du recruteur |
| 05 | Marque employeur & attractivité | Donner envie de rejoindre l'entreprise. | Construire une proposition employeur cohérente et attractive. | Identité employeur · Proposition de valeur · Communication RH · Attractivité · Attentes des candidats · Réputation employeur |
| 06 | Expérience candidat, onboarding & offboarding | Le recrutement ne s'arrête pas à la signature du contrat. | Construire une expérience cohérente, du premier contact jusqu'au départ du collaborateur. | Parcours candidat · Points de contact · Communication candidat · Intégration · Expérience collaborateur · Fidélisation · Offboarding |

---

## 11. Catalogue Carrières & employabilité

### Une carrière ne se subit pas. Elle se construit.

Comprendre ses aspirations, identifier ses compétences, valoriser son potentiel et saisir les bonnes opportunités.
Des formations pour devenir acteur de son parcours professionnel.

| # | Thématique | Accroche | Sujets abordés |
|---|---|---|---|
| 01 | Construire son projet professionnel | Savoir où aller avant de chercher comment y parvenir. | Connaissance de soi · Identification des compétences · Motivations · Aspirations · Exploration des métiers · Construction du projet professionnel |
| 02 | Construire une candidature différenciante | Votre parcours mérite mieux qu'une simple liste d'expériences. | CV · Lettre de motivation · Pitch de candidature · Valorisation des compétences · Personnalisation · ATS · Attentes des recruteurs |
| 03 | LinkedIn & personal branding | Être visible ne suffit pas. Encore faut-il être identifiable. | Optimisation du profil · Identité professionnelle · Visibilité · Référencement · Réseau · Stratégie de contenu · E-réputation |
| 04 | Stratégie de recherche d'emploi | Chercher autrement pour multiplier les opportunités. | Organisation de la recherche · Marché caché · Réseau professionnel · Identification des opportunités · Approche des entreprises · Candidatures spontanées · Suivi des démarches |
| 05 | Réussir ses entretiens | Ne récitez pas votre parcours. Défendez votre valeur. | Préparation · Pitch professionnel · Storytelling · Argumentation · Communication verbale et non verbale · Questions difficiles · Simulations d'entretien |
| 06 | Négocier sa rémunération | Connaître sa valeur. Savoir la défendre. | Analyse du marché · Positionnement salarial · Prétentions salariales · Techniques de négociation · Argumentation · Rémunération globale · Simulations |
| 07 | Trouver un emploi à l'ère de l'IA | Les règles du recrutement changent. Apprenez à vous adapter. | Évolution des pratiques de recrutement · ATS et outils numériques · Intelligence artificielle · Personnalisation des candidatures · Préparation aux entretiens avec l'IA · Esprit critique · Différenciation professionnelle |
| 08 | Réussir son intégration professionnelle | Décrocher un emploi n'est que le début. | Culture d'entreprise · Codes professionnels · Posture · Période d'intégration · Communication professionnelle · Compréhension de son manager · Développement de son autonomie |

---

## 12. Catalogue Formation & développement des compétences

### Former, ce n'est pas simplement transmettre.

Anticiper les besoins, développer les compétences et concevoir des dispositifs d'apprentissage qui produisent de véritables transformations.

| # | Thématique | Accroche | Sujets abordés |
|---|---|---|---|
| 01 | Politique & ingénierie de la formation | Passer d'une logique de formation à une stratégie de développement des compétences. | Politique de formation · Analyse des besoins · Ingénierie de formation · Plan de développement des compétences · Pilotage · Évaluation |
| 02 | GEPP & transformation des métiers | Les compétences d'aujourd'hui ne seront pas toutes celles de demain. | Gestion des emplois et des parcours professionnels · Évolution des métiers · Cartographie des compétences · Analyse des écarts · Anticipation des besoins · Transformation des organisations |
| 03 | Gestion des talents & mobilité | Identifier les potentiels et construire les trajectoires. | Identification des talents · Développement des potentiels · Mobilité interne · Parcours professionnels · Fidélisation · Inclusion · Gestion des compétences |
| 04 | Ingénierie pédagogique | Faire apprendre autrement. | Conception de formations · Objectifs pédagogiques · Progression pédagogique · Pédagogie active · Ludification · Études de cas · Évaluation des acquis |
| 05 | Management & leadership | Comprendre les dynamiques managériales pour mieux travailler ensemble. | Postures managériales · Leadership · Motivation · Feedback · Autonomie · Relation manager-collaborateur · Accompagnement du développement professionnel |
| 06 | Communication professionnelle | Communiquer pour mieux collaborer. | Communication interne · Communication interpersonnelle · Écoute active · Feedback · Intelligence relationnelle · Communication collective · Adaptation aux interlocuteurs |
| 07 | Conduite du changement | Accompagner les transformations plutôt que les subir. | Analyse des transformations · Résistances au changement · Mobilisation des acteurs · Communication du changement · Accompagnement des équipes · Déploiement de nouvelles pratiques |

**Total : 6 + 8 + 7 = 21 thématiques.**

---

## 13. Formats pédagogiques

### Apprendre autrement. Appliquer concrètement.

Parce que chaque public, chaque organisation et chaque objectif pédagogique sont différents, SJ Conseil propose plusieurs formats d'intervention.

| # | Format | Verbe | Description |
|---|---|---|---|
| 01 | Cours & modules d'enseignement | Comprendre. | Des interventions intégrées aux cursus pédagogiques pour acquérir des connaissances, maîtriser les concepts et développer une expertise métier. |
| 02 | Ateliers opérationnels | Expérimenter. | Manipuler des outils, tester des méthodes et développer des compétences directement mobilisables. |
| 03 | Simulations professionnelles | S'entraîner. | Expérimenter des postures, prendre des décisions et bénéficier de retours constructifs dans des situations réalistes. |
| 04 | Études de cas & challenges | Résoudre. | Analyser des problématiques professionnelles, travailler individuellement ou collectivement et formuler des préconisations. |
| 05 | Séminaires pédagogiques | Collaborer. | Des temps forts d'apprentissage collectif permettant d'explorer une problématique, de mobiliser les compétences et de développer de nouvelles pratiques. |
| 06 | Expériences immersives | Transformer. | Des expériences pédagogiques originales développées dans The Dark Lab pour questionner ses pratiques et expérimenter de nouvelles façons de travailler. |

**Conclusion :**
De l'intervention ponctuelle au parcours pédagogique complet, chaque formation s'adapte aux objectifs, au public et aux contraintes de l'organisation.
Présentiel ou distanciel, selon les modalités de l'intervention.

**Visuels :** photographies authentiques de Stéphanie en situation de formation **[À fournir]**, plutôt que des images de banque d'images.

---

## 14. La pédagogie SJ Conseil

### Moins de théorie subie. Plus de compétences vécues.

Les participants deviennent acteurs de leur apprentissage.

**Les interventions peuvent intégrer :**
- exercices individuels ;
- travaux collectifs ;
- études de cas ;
- simulations ;
- jeux de rôles ;
- défis ;
- mises en situation ;
- expérimentations ;
- temps de réflexion ;
- débriefings ;
- apports théoriques ;
- évaluations.

La pédagogie s'adapte aux objectifs et aux profils des participants.

**Comprendre. Expérimenter. Appliquer.**

Ce bloc est visuel et synthétique : ce n'est pas une longue page théorique.

---

## 15. À propos

### Stéphanie Beaufumé-Jung *(nom d'usage à arbitrer)*

La page est incarnée, professionnelle et personnelle, écrite au « je ».

**Texte proposé :**

> J'ai fondé SJ Conseil avec une conviction : une formation doit transformer les pratiques, pas simplement transmettre des connaissances.
>
> Issue du recrutement et de l'enseignement supérieur, j'accompagne aujourd'hui les entreprises et les établissements de formation dans le développement des compétences, l'employabilité et la transformation des métiers.
>
> Formatrice RH et conférencière, je conçois des dispositifs pédagogiques qui associent expertise métier, expérimentation et innovation.
>
> Avec The Dark Lab, j'explore une nouvelle manière d'apprendre et de travailler à l'ère de l'intelligence artificielle.
>
> Mon objectif : permettre à chacun de comprendre les transformations en cours et de devenir acteur de son évolution professionnelle.

**Éléments complémentaires :**
- parcours professionnel ;
- expertises ;
- expérience de terrain ;
- approche pédagogique ;
- photographies authentiques **[À fournir]** ;
- lien LinkedIn ;
- signature « Dark Vador du recrutement ».

La personnalité apparaît avec subtilité : les références à Star Wars, à la Formule 1 et au sport incarnent la marque sans devenir des éléments graphiques omniprésents.

On récupère les éléments pertinents du site existant. **On n'invente aucune date, qualification ni chiffre.**

---

## 16. Experts partenaires

Quatre experts complémentaires renforcent la crédibilité de SJ Conseil.

**Pour chaque expert :**
- photographie authentique **[À fournir]** ;
- nom et prénom ;
- domaine d'expertise ;
- présentation courte.

**Règles :**
- Ne pas les présenter comme des salariés.
- Ne pas inventer de biographie.
- Ne pas créer de faux profil.
- Stéphanie reste l'interlocutrice principale. Toutes les demandes commerciales passent par SJ Conseil.

---

## 17. Références et preuves

Les références existantes sont conservées.

**À valoriser :**
- entreprises accompagnées ;
- établissements d'enseignement supérieur ;
- interventions réalisées ;
- photographies en situation ;
- témoignages disponibles ;
- indicateurs de satisfaction **réellement vérifiés**.

**Interdits :**
- chiffres inventés ;
- témoignages inventés ;
- logos fictifs ;
- références présentées comme clients actifs sans confirmation.

On privilégie une présentation éditoriale sobre à un mur de logos surchargé.

---

## 18. Contact

### Construisons votre prochaine formation.

Vous êtes une entreprise, un organisme de formation ou un établissement d'enseignement supérieur ?
Échangeons sur vos besoins et construisons une intervention adaptée à vos objectifs.

**CTA principaux :**
- Prendre rendez-vous *(outil à confirmer)* ;
- Envoyer un e-mail.

**Formulation personnelle :**
Parlons de votre projet. Je vous accompagne dans le choix et la conception d'une intervention adaptée à vos enjeux.

**Règles :**
- Si un formulaire existe et fonctionne, le conserver ou l'améliorer.
- Peu de champs : pas de formulaire complexe pour une simple prise de contact.
- **Aucun tarif sur le site.**

---

## 19. FAQ

FAQ concise pour les décideurs. Les réponses s'appuient **uniquement sur les modalités réelles** de SJ Conseil, à valider par Stéphanie.

1. À quels publics s'adressent les formations ?
2. Les formations sont-elles personnalisables ?
3. Quels formats pédagogiques sont proposés ?
4. Les interventions peuvent-elles être réalisées à distance ?
5. Est-il possible d'intégrer une formation dans un cursus existant ?
6. Est-il possible d'organiser un séminaire ?
7. Quels sont les prérequis des expériences The Dark Lab ?
8. Comment obtenir un programme détaillé ?
9. Comment organiser une intervention ?
10. Comment obtenir un devis ?

**Interdit :** inventer des certifications, des éligibilités, des modalités de financement ou des engagements réglementaires.

---

## 20. Motion design et navigation

Le site est vivant, sans devenir un démonstrateur d'animations.

### 20.1. Transition entre les univers

Depuis l'accueil :
- le **halo sombre** s'étend progressivement vers The Dark Lab ;
- le **halo lumineux** s'ouvre vers Recrutement, carrières & formation.

On crée une continuité spatiale : le visiteur a l'impression de pénétrer dans un univers.

### 20.2. Transition vers une formation ou une expérience

- Le visuel sélectionné se déplace vers la gauche et s'agrandit progressivement.
- Le contenu apparaît à droite.
- La navigation reste cohérente.

On utilise une transition partagée entre les pages si l'architecture le permet, avec une **alternative simple** si l'animation nuit aux performances ou à l'accessibilité.

### 20.3. Micro-interactions

- Flèches animées discrètement.
- Survol des visuels.
- Apparitions progressives.
- Transitions de couleur.
- Déplacement subtil des halos.

### 20.4. Contraintes

- Pas d'animation longue qui bloque la navigation.
- Pas de scroll imposé.
- Pas de son automatique.
- Pas de vidéo lourde en lecture automatique sans justification.
- Respect de `prefers-reduced-motion`.
- Navigation utilisable au clavier.
- Expérience mobile fluide.

---

## 21. Responsive, accessibilité, performance

Le site est conçu pour l'**ordinateur**, la **tablette** et le **mobile**. On ne se contente pas de réduire la version ordinateur : compositions, titres, images et transitions sont adaptés. Sur mobile, les deux univers restent clairement identifiables.

**À optimiser :**
- images (WebP ou AVIF si pertinent) ;
- chargement différé ;
- polices ;
- JavaScript ;
- contrastes (AA minimum) ;
- textes alternatifs ;
- états de focus ;
- navigation clavier ;
- stabilité visuelle (CLS).

**Cibles indicatives Lighthouse sur les pages pilotes :**
- Performance ≥ 90 ;
- Accessibilité ≥ 95 ;
- SEO ≥ 95.

> On ne sacrifie pas la performance aux animations.

---

## 22. SEO et continuité technique

Le référencement existant est préservé autant que possible.

**Avant de modifier les routes :**
- identifier les URL existantes (voir 3.5) ;
- identifier les pages pertinentes ;
- préparer les redirections 301 ;
- vérifier les liens internes ;
- préserver les métadonnées utiles.

**À prévoir :**
- titres de pages cohérents ;
- descriptions SEO ;
- hiérarchie H1, H2, H3 ;
- sitemap ;
- balises Open Graph ;
- URL lisibles ;
- données structurées pertinentes et vérifiées.

**Continuité :**
- Préserver les formulaires et les intégrations opérationnelles.
- Ne supprimer aucune configuration existante sans justification.
- N'exposer ni secret, ni clé API, ni donnée personnelle.
- Ne pas modifier les systèmes d'authentification de The Dark Lab.

---

## 23. Règles impératives

### Design
Premium · Épuré · Éditorial · Contemporain · Singulier · Professionnel · Immersif lorsque c'est pertinent · Élégant sans ostentation · Visuellement cohérent.

### Contenus
- Peu de texte au premier écran.
- Des informations commerciales suffisamment précises.
- Des descriptions concrètes.
- Des compétences clairement identifiables.
- Aucun jargon marketing inutile.
- Aucun faux témoignage, aucun chiffre inventé, aucun tarif, aucune promesse non vérifiée.

### Expérience utilisateur
- Peu de clics.
- Navigation intuitive.
- Informations accessibles rapidement.
- Pas de duplication.
- Pas de surcharge visuelle.
- Appels à l'action cohérents.
- Adaptation à tous les écrans.

### Développement
- Réutiliser les composants pertinents.
- Préserver les fonctionnalités opérationnelles.
- Ne pas reconstruire sans justification.
- Pas de dépendance inutile.
- Aucune suppression sans validation.
- Travailler progressivement, documenter, tester après chaque étape.

---

## 24. Points à arbitrer et ressources à fournir

### 24.1. Décisions à arbitrer

| # | Sujet | Options | Statut |
|---|---|---|---|
| 1 | Nom d'usage affiché | « Stéphanie Beaufumé » / « Stéphanie Beaufumé-Jung » | À arbitrer |
| 2 | Signature du site | « Apprendre autrement. Agir concrètement. Anticiper demain. » / « Du concret. Dès demain. » / les deux, à des niveaux différents | À arbitrer |
| 3 | Nombre d'expériences publiques The Dark Lab | 6 selon ce cahier des charges ; à confronter à la plateforme | À vérifier pendant l'audit |
| 4 | Navigation définitive | Structure indicative de la section 6.1, à ajuster après audit (doublon Expertises / Formations) | Après audit |
| 5 | Outil de prise de rendez-vous | [À préciser] | À arbitrer |
| 6 | Mode d'édition des contenus par Stéphanie | Fichiers de données / CMS léger / autre | Après audit |

### 24.2. Informations à fournir ou à vérifier

| Élément | Statut |
|---|---|
| Durée de Destination 2040 | À vérifier |
| Durée de Zone rouge | À vérifier |
| Durée de L'Alliance des intelligences | À vérifier |
| Durée et prérequis techniques de Protocole 404 | À vérifier avant publication |
| Visuels officiels des 6 expériences | À récupérer sur la plateforme |
| Maquettes validées (accueil, galerie, page expérience, page formation) | À fournir |
| Image de fond HD sans texte | À fournir |
| Photographies authentiques de Stéphanie en intervention | À fournir |
| Photographies, noms, domaines et présentations des 4 experts partenaires | À fournir |
| Liste des références confirmées et des témoignages autorisés | À fournir |
| Indicateurs de satisfaction vérifiés | À fournir, sinon ne pas en afficher |
| Informations réglementaires (numéro de déclaration d'activité, certification éventuelle) | À fournir et à vérifier |
| Réponses de la FAQ conformes aux modalités réelles | À valider par Stéphanie |

---

## 25. Ambition finale

Le nouveau site SJ Conseil doit être immédiatement reconnaissable.

Il présente un organisme de formation **incarné, expert et innovant**.

- Deux univers graphiques distincts.
- Une identité commune.
- Six expériences immersives.
- Vingt et une thématiques de formation.
- Une pédagogie active.
- Une navigation fluide.
- Une marque dont on se souvient.

> **Le design doit attirer. La précision de l'offre doit rassurer. L'expertise doit déclencher la prise de contact.**
