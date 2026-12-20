# Étape 2 : Architecture, parcours et plan de redirections

Statut : validé par Stéphanie le 17 décembre 2026 (hébergement : Vercel pour le site, OVH conservé pour le domaine et les e-mails).
Base : `00-audit.md` (validé) et `cahier-des-charges.md`.
Aucun fichier du site n'a été modifié pour produire ce document.

Légende : FAIT = constaté. HYPOTHÈSE = à confirmer. RECOMMANDATION = proposée, à valider.

## 1. Hypothèse de travail technique (validation requise)

| Point | Situation actuelle (FAIT) | Proposition (RECOMMANDATION) |
|---|---|---|
| Hébergement | GitHub Pages, une seule page | Vercel, en prévisualisation d'abord (une adresse de test, sans toucher au domaine) |
| Technologie | HTML, CSS, JavaScript, sans framework | Site de pages générées à l'avance, sans base de données, avec les textes dans des fichiers séparés du code |
| Domaine | `sjconseil.fr` est enregistré chez OVH, avec les serveurs DNS d'OVH (`dns106.ovh.net`, `ns106.ovh.net`) : FAIT, WHOIS public. `www.sjconseil.fr` pointe vers GitHub Pages (`CNAME`). | Aucun changement de DNS avant la validation finale (étape 7). Le DNS reste chez OVH : seule la cible de `www` changerait. |
| Hébergement chez OVH | HYPOTHÈSE à confirmer : les en-têtes montrent que le site est servi par GitHub Pages, pas par un hébergement OVH. OVH semble héberger le nom de domaine, et peut-être les e-mails (`stephanie@sjconseil.fr`). | Voir point 1 bis |

### 1 bis. Précision : OVH

- **FAIT** : le registrar du domaine est OVH et les DNS sont chez OVH.
- **FAIT** : le site visible est servi par GitHub Pages (en-tête `server: GitHub.com`).
- **FAIT (confirmé par Stéphanie)** : OVH fournit à la fois l'hébergement web et le nom de domaine, et l'adresse `stephanie@sjconseil.fr` est gérée chez OVH.
- **FAIT** : malgré cet hébergement OVH, le site visible est aujourd'hui servi par GitHub Pages. L'offre d'hébergement OVH semble donc non utilisée pour le site. Le type d'offre (mutualisé, Node.js...) reste à préciser.
- **Conséquence** : la bascule se fait dans l'espace OVH. Les enregistrements MX et autres enregistrements liés aux e-mails ne doivent jamais être modifiés, sous peine de couper la messagerie.
- **Option A : production sur l'hébergement OVH déjà payé.** Site de pages statiques, sans coût supplémentaire. Les redirections 301 se font par un fichier de configuration (`.htaccess`) si l'offre est de type Apache (HYPOTHÈSE à vérifier). Pas de Next.js sauf offre Node.js. Mise en ligne par transfert de fichiers.
- **Option B : production sur Vercel.** Gratuit, déploiement automatique, redirections simples. Le DNS reste chez OVH, seul `www` change de cible.
- **Offre OVH détenue (FAIT, indiquée par Stéphanie)** : « Hébergement gratuit 100M ». D'après la page OVHcloud, cette offre donne 100 Mo d'espace et un compte e-mail de 5 Go, sans base de données, et convient à une simple page de présentation. La prise en charge du HTTPS sur domaine personnalisé et du fichier `.htaccess` (donc des redirections 301) n'est pas confirmée par mes sources : HYPOTHÈSE, à vérifier dans la documentation OVH.
- **Conséquence sur l'option A** : elle devient fragile. 100 Mo laissent peu de marge pour 43 pages avec photos (le dossier `assets/` pèse aujourd'hui 26 Mo, dont 14 Mo inutilisés), et les redirections 301 ne sont pas garanties. Cette offre sert probablement aussi à votre messagerie : il ne faut ni la résilier ni détacher le domaine sans avoir déplacé les e-mails.
- **Dans les deux cas** : prévisualisation page par page sur Vercel (gratuit, une adresse de test par version), comme demandé pour la validation par étapes.
| The Dark Lab | Plateforme séparée sur Vercel | Inchangée. Le site y renvoie par des liens |

Pourquoi : le site passe de 1 à environ 40 pages, et les redirections 301 sont nécessaires. GitHub Pages ne sait pas en faire.
Risque principal : la bascule du domaine. Elle est repoussée à la fin et testée sur une adresse de prévisualisation.
Alternative sans changement : rester sur GitHub Pages avec des fichiers HTML par page. Coût nul, mais pas de 301 réelles (seulement des pages de renvoi). À écarter si vous tenez au référencement.

## 2. Arborescence proposée

Légende statut : C = conserver, M = modifier, N = nouvelle page.

| URL | Page | Univers | Statut |
|---|---|---|---|
| `/` | Accueil : deux portes égales, entrées par type de client, formats, photos, références, présentation, contact | Commun | M (page actuelle refondue) |
| `/the-dark-lab/` | Présentation de The Dark Lab et galerie des 6 expériences | Dark Lab | N |
| `/the-dark-lab/le-monde-a-change/` | Expérience 01 | Dark Lab | N |
| `/the-dark-lab/destination-2040/` | Expérience 02 | Dark Lab | N |
| `/the-dark-lab/code-dark/` | Expérience 03 | Dark Lab | N |
| `/the-dark-lab/zone-rouge/` | Expérience 04 | Dark Lab | N |
| `/the-dark-lab/alliance-des-intelligences/` | Expérience 05 | Dark Lab | N |
| `/the-dark-lab/protocole-404/` | Expérience 06 | Dark Lab | N |
| `/formations/` | Recrutement, carrières & formation : les 3 familles | RH | N |
| `/formations/recrutement/` | Famille Recrutement et ses 6 thématiques | RH | N |
| `/formations/carrieres-employabilite/` | Famille Carrières & employabilité et ses 8 thématiques | RH | N |
| `/formations/formation-competences/` | Famille Formation & développement des compétences et ses 7 thématiques | RH | N |
| `/formations/<famille>/<thématique>/` | 21 pages formation (liste au point 3) | RH | N |
| `/formats-pedagogiques/` | Les 6 formats | Commun | N |
| `/pedagogie/` | La pédagogie SJ Conseil (bloc visuel court) | Commun | N |
| `/a-propos/` | Stéphanie, écrite au « je » | Commun | M |
| `/experts-partenaires/` | Les 4 experts partenaires | Commun | N |
| `/references/` | Références et preuves | Commun | M (aujourd'hui section de l'accueil) |
| `/contact/` | Contact, prise de rendez-vous, e-mail | Commun | M (aujourd'hui section de l'accueil) |
| `/faq/` | 10 questions de décideurs | Commun | N |
| `/mentions-legales/` | Mentions légales | Légal | N |
| `/confidentialite/` | Politique de confidentialité | Légal | N |
| `/404` | Page d'erreur de marque | Commun | N |
| `/sitemap.xml`, `/robots.txt` | Référencement | Technique | M |

Total : 1 accueil + 7 pages Dark Lab + 4 pages RH de famille ou d'accueil + 21 formations + 9 pages communes ou légales + la page 404, soit 43 pages à produire.
Une page de famille (`/formations/recrutement/` et les deux autres) affiche ses thématiques, puis chaque thématique a sa propre page, comme le prévoit la navigation en 3 temps du cahier (famille, thématiques, détail).

## 3. Les 21 pages formation

| Famille | N° | Thématique | URL |
|---|---|---|---|
| Recrutement | 01 | Les fondamentaux du recrutement | `/formations/recrutement/fondamentaux-du-recrutement/` |
| Recrutement | 02 | Sourcing & recrutement digital | `/formations/recrutement/sourcing-recrutement-digital/` |
| Recrutement | 03 | Techniques d'entretien de recrutement | `/formations/recrutement/techniques-entretien-recrutement/` |
| Recrutement | 04 | Recrutement & intelligence artificielle | `/formations/recrutement/recrutement-et-ia/` |
| Recrutement | 05 | Marque employeur & attractivité | `/formations/recrutement/marque-employeur-attractivite/` |
| Recrutement | 06 | Expérience candidat, onboarding & offboarding | `/formations/recrutement/experience-candidat-onboarding-offboarding/` |
| Carrières & employabilité | 01 | Construire son projet professionnel | `/formations/carrieres-employabilite/projet-professionnel/` |
| Carrières & employabilité | 02 | Construire une candidature différenciante | `/formations/carrieres-employabilite/candidature-differenciante/` |
| Carrières & employabilité | 03 | LinkedIn & personal branding | `/formations/carrieres-employabilite/linkedin-personal-branding/` |
| Carrières & employabilité | 04 | Stratégie de recherche d'emploi | `/formations/carrieres-employabilite/strategie-recherche-emploi/` |
| Carrières & employabilité | 05 | Réussir ses entretiens | `/formations/carrieres-employabilite/reussir-ses-entretiens/` |
| Carrières & employabilité | 06 | Négocier sa rémunération | `/formations/carrieres-employabilite/negocier-sa-remuneration/` |
| Carrières & employabilité | 07 | Trouver un emploi à l'ère de l'IA | `/formations/carrieres-employabilite/emploi-ere-ia/` |
| Carrières & employabilité | 08 | Réussir son intégration professionnelle | `/formations/carrieres-employabilite/integration-professionnelle/` |
| Formation & développement des compétences | 01 | Politique & ingénierie de la formation | `/formations/formation-competences/politique-ingenierie-formation/` |
| Formation & développement des compétences | 02 | GEPP & transformation des métiers | `/formations/formation-competences/gepp-transformation-metiers/` |
| Formation & développement des compétences | 03 | Gestion des talents & mobilité | `/formations/formation-competences/gestion-talents-mobilite/` |
| Formation & développement des compétences | 04 | Ingénierie pédagogique | `/formations/formation-competences/ingenierie-pedagogique/` |
| Formation & développement des compétences | 05 | Management & leadership | `/formations/formation-competences/management-leadership/` |
| Formation & développement des compétences | 06 | Communication professionnelle | `/formations/formation-competences/communication-professionnelle/` |
| Formation & développement des compétences | 07 | Conduite du changement | `/formations/formation-competences/conduite-du-changement/` |

Total : 6 + 8 + 7 = 21 (conforme au cahier). Les adresses sont des propositions : elles sont figées à la validation de cette étape.
Aucune durée, aucun tarif, aucune certification ne figure sur ces pages, conformément au cahier.

## 4. Navigation

Navigation validée par Stéphanie (17 décembre 2026) : « Expertises » est supprimé, « Formations » devient « Recrutement, carrières & formation ».

| Entrée | Mène à | Remarque |
|---|---|---|
| Accueil | `/` | Comme sur les maquettes |
| The Dark Lab | `/the-dark-lab/` | Au survol ou au clic : les 3 portes de la plateforme et leurs 6 expériences |
| Recrutement, carrières & formation | `/formations/` | Les 3 familles. Sous-entrées : `/formats-pedagogiques/` et `/pedagogie/` |
| Références | `/references/` | |
| À propos | `/a-propos/` | `/experts-partenaires/` en sous-entrée |
| Me contacter (bouton noir, comme sur les maquettes) | `/contact/` | Appel à l'action constant |

Pied de page : FAQ, mentions légales, confidentialité, LinkedIn, e-mail.
Sur mobile, le libellé long devient « Recrutement, carrières & formation » sur deux lignes ou « Recrutement & formation » dans le menu replié (à arbitrer).
Pages The Dark Lab : menu propre comme sur la maquette (Accueil, Expériences, Méthode, À propos), à confirmer.
Menu mobile : mêmes entrées, deux portes en haut de page d'accueil restent visibles. Navigation au clavier, lien d'évitement ajouté.

## 5. Parcours des 4 profils (objectif en nombre de clics depuis l'accueil)

| Profil | Besoin | Chemin proposé | Clics vers l'offre | Clics vers le contact |
|---|---|---|---|---|
| A. DRH | Formation pour collaborateurs ou managers | Accueil, « Vous êtes une entreprise », famille, thématique | 2 à 3 | 1 de plus (bouton fixe) |
| B. Responsable formation | Intervention, programme, modalités | Accueil, famille, thématique (sujets, compétences, formats) | 2 | 1 de plus |
| C. Directeur pédagogique | Cours, module, séminaire ou expérience dans un cursus | Accueil, « établissement d'enseignement supérieur », formats pédagogiques, ou The Dark Lab | 2 | 1 de plus |
| D. Responsable carrière | Ateliers d'employabilité | Accueil, « Carrières & employabilité », thématique | 2 | 1 de plus |

Aujourd'hui (audit) : 1 clic vers une offre sans détail. La cible est plus de contenu pour le même nombre de clics, ou presque (HYPOTHÈSE, à mesurer à l'étape 6).

## 6. Pages conservées, modifiées, créées

| Élément | Décision | Justification |
|---|---|---|
| Accueil | Modifier | Même adresse `/`, contenu refondu |
| Section Formation & RH | Modifier | Devient `/formations/` et ses 21 pages |
| Bloc The Dark Lab | Modifier | Devient `/the-dark-lab/` et ses 6 pages, chiffres corrigés (6 expériences, durées de la plateforme) |
| Sections Références, À propos, Contact | Modifier | Passent en pages propres |
| Formulaire | Modifier | Vrai envoi, consentement. Choix de l'outil à arbitrer |
| Photos d'interventions, logos | Conserver | Réutilisés en pages Références et accueil, après vérification des droits |
| Prototypes `apercu-*` | Retirer après validation | Redirigés vers `/` |
| Pages formats, pédagogie, experts, FAQ, légales | Créer | Absentes aujourd'hui |

## 7. Plan de redirections 301

Une seule URL réelle est à préserver. Les autres lignes évitent les erreurs 404 sur des fichiers aujourd'hui accessibles.

| Ancienne URL | Statut actuel | Nouvelle destination | Type |
|---|---|---|---|
| `https://www.sjconseil.fr/` | 200 | `/` | Conservée |
| `https://sjconseil.fr/` | Renvoie vers `www` | `https://www.sjconseil.fr/` | 301 (à reproduire) |
| `/apercu-sjconseil.html` | 200 | `/` | 301 |
| `/apercu-sjconseil-v16.html` | 200 | `/` | 301 |
| `/assets/README.md` | 200 | Aucune | 410 ou retrait |
| `/index.html` | 200 | `/` | 301 |
| `/assets/hero-v2.png`, `hero-abstract*.png`, `assets/expertises/*` | 200 (images inutilisées) | Aucune | Retrait après validation |
| `/mentions-legales` (sans barre finale) | 404 | `/mentions-legales/` | Selon l'hébergeur |

Ancres de l'accueil (`/#formation-rh`, `/#cooperation-ia`, `/#the-dark-lab`, `/#terrain`, `/#references`, `/#apropos`, `/#contact`) : le serveur ne reçoit jamais la partie après le `#`, donc aucune 301 n'est possible. HYPOTHÈSE : des liens extérieurs peuvent les utiliser (LinkedIn, e-mails).
Recommandation : un petit script sur l'accueil qui redirige ces ancres vers les nouvelles pages (par exemple `#the-dark-lab` vers `/the-dark-lab/`).

Test à l'étape 6 : chaque ligne vérifiée avec le code de réponse attendu. Critère : aucune URL indexée ne renvoie 404.
Pour les anciennes URL indexées par Google, il faut aussi consulter Google Search Console (accès à fournir, voir point 9).

## 8. Décisions à arbitrer

| # | Décision | Options | Recommandation |
|---|---|---|---|
| 1 | Hébergement de production | GitHub Pages / hébergement OVH déjà payé (site statique) / Vercel | Site statique (sans Next.js), prévisualisation puis production sur Vercel (gratuit), DNS et e-mails conservés chez OVH. L'offre « Hébergement gratuit 100M » n'est pas retenue pour la production (100 Mo, redirections et HTTPS non confirmés). Les e-mails OVH ne sont jamais touchés. Décision à valider par Stéphanie |
| 2 | Navigation | Cahier 6.1 / maquettes / proposition du point 4 | Décidé par Stéphanie : sans « Expertises », avec « Recrutement, carrières & formation » |
| 3 | Adresses des pages (slugs) | Courtes ou longues | Courtes, voir points 2 et 3 |
| 4 | Pages formation : une page par thématique ou une page par famille avec accordéons | 21 pages / 3 pages | 21 pages, meilleur pour le référencement et déjà prévu par `CLAUDE.md` |
| 5 | Les 3 portes de la plateforme (Comprendre, Maîtriser, Réinventer) | Les afficher dans la galerie / les ignorer | Les afficher en repères : cohérent avec la plateforme |
| 6 | Outil de rendez-vous et d'envoi du formulaire | À préciser | À fournir avant l'étape 5 |
| 7 | Édition des contenus | Fichiers de données / CMS léger | Fichiers de données, aucun coût |
| 8 | Nom d'usage et signature | Voir audit | À trancher avant l'étape 3 |

## 9. Ressources à fournir pour la suite

- Accès à Google Search Console, pour lister les URL réellement indexées.
- Accès au gestionnaire du nom de domaine (DNS), pour préparer la bascule, sans y toucher avant l'étape 7.
- Choix de l'outil de rendez-vous et d'envoi du formulaire.
- Les maquettes validées, nécessaires à partir de l'étape 3.

## 10. Prochaine étape

Étape 3 : design system (couleurs, polices, composants, halos, règles responsive), à partir des maquettes. Elle ne démarre qu'après votre validation de cette architecture. Aucune page n'est construite avant l'étape 4.
