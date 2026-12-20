# Étape 6 : recette

Statut : réalisée le 17 décembre 2026, en attente de validation par Stéphanie.
Périmètre : les 43 pages de `site/`, servies en local. Rien n'est publié, rien n'est commité.
Légende : FAIT = constaté par un test. HYPOTHÈSE = non vérifiable en local. RECOMMANDATION = proposée.

## 1. Résultats

| Contrôle | Résultat | Statut |
|---|---|---|
| Liens et ancres internes | 0 lien cassé, 0 ancre absente, 0 page sans lien entrant | FAIT |
| Structure HTML | Balises équilibrées, 0 identifiant en double, 1 seul H1 par page | FAIT |
| Hiérarchie des titres | 0 saut de niveau (1 saut corrigé sur la galerie The Dark Lab) | FAIT |
| Titres de page | 43 uniques, 63 caractères au plus (avant correction : jusqu'à 112) | FAIT |
| Descriptions | 43 uniques, entre 50 et 160 caractères (avant : 8 trop longues, 2 trop courtes) | FAIT |
| Images | Toutes ont un texte alternatif (vide si décorative) et des dimensions | FAIT |
| Liens externes | `rel="noopener noreferrer"` sur les liens `_blank` | FAIT |
| Débordement horizontal | Aucun à 375, 820 et 1280 px sur les 43 pages | FAIT |
| Contrastes (calculés) | Aucun défaut sur les 43 pages aux 3 largeurs. Un faux positif connu sur la galerie, vérifié à l'œil | FAIT |
| Clavier | Lien « Aller au contenu » en premier, focus visible, menu fermé par Échap | FAIT |
| Redirections des anciennes ancres de l'accueil | `#the-dark-lab`, `#formation-rh`, `#cooperation-ia`, `#terrain`, `#apropos` renvoient vers les nouvelles pages | FAIT |
| Console du navigateur | Aucune erreur | FAIT |
| Poids | Site complet 0,66 Mo. Accueil : 276 Ko, 11 requêtes. Galerie : 143 Ko. Page formation : 356 Ko | FAIT |
| Vitesse (local) | LCP 60 à 100 ms, CLS 0 à 0,003 | FAIT, mais sans délai réseau |

## 2. Défauts trouvés et corrigés pendant la recette

1. Titres de page trop longs (jusqu'à 112 caractères) : raccourcis à 63 au plus.
2. Descriptions trop longues ou trop courtes : coupées proprement, deux pages légales complétées.
3. Galerie The Dark Lab : saut du titre 1 au titre 3, ajout d'un titre 2 masqué.
4. Accueil sur tablette (820 px) : blocs étirés aux deux extrémités de l'écran, et texte de The Dark Lab posé sur la forme noire de l'image. Image décalée vers la zone claire, espacement resserré.
5. Accueil sur mobile : texte plus lisible grâce à un halo clair.

## 3. Redirections (plan de l'étape 2, point 7)

Préparées dans `site/vercel.json` : `/index.html`, `/apercu-sjconseil.html` et `/apercu-sjconseil-v16.html` vers `/` (301), adresses avec barre finale, 3 en-têtes de sécurité.
Non testables en local (le serveur local ne lit pas ce fichier) : HYPOTHÈSE, à tester sur la prévisualisation Vercel avant la mise en production.
Hors fichier : `sjconseil.fr` vers `www.sjconseil.fr` se règle dans Vercel (domaine), pas dans le code.
Les fichiers `assets/README.md` et les images inutilisées du site actuel ne font pas partie du nouveau dossier `site/` : ils ne seront pas servis.

## 4. Ce qui n'a pas été testé

- Appareils réels (iPhone, Android, tablette) et autres navigateurs que celui de l'application : à faire sur la prévisualisation.
- Lecteur d'écran, zoom à 200 %, mode contraste élevé.
- Lighthouse et mesures réseau (LCP, INP) sur un vrai hébergement.
- Les 301 sur un vrai serveur, et les anciennes URL indexées (accès à Google Search Console à fournir).
- Réception des e-mails envoyés par les boutons « Demander un programme » et « Organiser » (liens `mailto:`, qui ouvrent la messagerie de l'internaute).
- Rendu à l'impression.

## 5. Bloquants avant la mise en production (étape 7)

| # | Bloquant | Qui |
|---|---|---|
| 1 | Mentions légales : forme juridique, SIRET, adresse, directrice de publication, hébergeur, numéro de déclaration d'activité | Stéphanie |
| 2 | Politique de confidentialité : relecture et complétion (cookies, mesure d'audience, droits) | Stéphanie |
| 3 | Polices : hébergées sur le site (levé le 17 décembre 2026) | Fait |
| 4 | Références, témoignages, indicateurs : confirmer ou laisser la page sobre | Stéphanie |
| 5 | Photo de Stéphanie, parcours, 4 experts (noms, photos, présentations) | Stéphanie |
| 6 | Compétences développées des 20 thématiques, durées et prérequis des expériences, réponses de la FAQ | Stéphanie |
| 7 | Nom d'usage (« Beaufumé » ou « Beaufumé-Jung ») | Stéphanie |
| 8 | Visuels en haute définition (fond d'accueil, vignettes, expériences) et droits sur les images des maquettes | Stéphanie |
| 9 | Prise de rendez-vous : choisir l'outil, ou rester sur l'e-mail | Stéphanie |
| 10 | Retirer le `noindex` et ouvrir `robots.txt` : passer `apercuNonIndexe` à `false` dans `site-src/data/site.json` | Claude, à la validation finale |
| 11 | Projet Vercel, prévisualisation, test des 301, puis bascule de `www` chez OVH (sans toucher aux enregistrements e-mail) | Claude et Stéphanie, étape 7 |

## 6. Recommandation

Le site est techniquement prêt pour une prévisualisation en ligne sur Vercel (adresse de test, `noindex`), qui permettrait de tester les 301, les appareils réels et la vitesse réseau. Il n'est pas prêt pour la production tant que les bloquants 1 à 3 ne sont pas levés.
