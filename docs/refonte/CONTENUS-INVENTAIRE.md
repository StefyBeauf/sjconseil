# Inventaire des contenus (référence de non-régression)

État de référence : commit `7dd9414` (état initial de la passe premium, branche `refonte-premium`).
Méthode : pour chaque page, extraction du texte visible du bloc `<main>` et de la liste des images, avant et après les modifications (script de comparaison automatique, relancé à chaque contrôle).

Total de départ : **1336 lignes de texte** réparties sur 41 pages.
Les contenus validés se modifient dans `site-src/data/` (fichiers `site.json`, `stats.json`, `experiences.json`, `formations.json`, `gallery.json`, `references.json`, `pages.json`).

Éléments validés à retrouver, repérés dans ces fichiers : premier écran et deux univers (`site.json`), « Imaginer. Concevoir. Transmettre. » et 12 photographies (`gallery.json`), portrait et « Sérieuse sur le fond. Audacieuse sur la forme. » (`site.json`), 4 chiffres : 2019, depuis 2011, ~350 personnes/an, ~800 h/an (`stats.json`), « Quelques références » et frise (`references.json`), 6 expériences en 3 intentions (`experiences.json`), « L'IA exécute. L'humain décide. », 3 univers RH et 19 familles (`formations.json`), contenus À propos (`pages.json`).

| Page | Lignes de texte | Images distinctes |
|---|---|---|
| `site/404.html` | 6 | 0 |
| `site/a-propos/index.html` | 36 | 1 |
| `site/confidentialite/index.html` | 13 | 0 |
| `site/contact/index.html` | 7 | 0 |
| `site/experts-partenaires/index.html` | 18 | 0 |
| `site/faq/index.html` | 25 | 0 |
| `site/formations/carrieres-employabilite/candidature-differenciante/index.html` | 26 | 0 |
| `site/formations/carrieres-employabilite/competences-transferables-employabilite/index.html` | 27 | 0 |
| `site/formations/carrieres-employabilite/emploi-ere-ia/index.html` | 27 | 0 |
| `site/formations/carrieres-employabilite/gestion-carriere-mobilite/index.html` | 27 | 0 |
| `site/formations/carrieres-employabilite/index.html` | 70 | 0 |
| `site/formations/carrieres-employabilite/linkedin-personal-branding/index.html` | 26 | 0 |
| `site/formations/carrieres-employabilite/negocier-sa-remuneration/index.html` | 27 | 0 |
| `site/formations/carrieres-employabilite/projet-professionnel/index.html` | 25 | 0 |
| `site/formations/carrieres-employabilite/reussir-ses-entretiens/index.html` | 27 | 0 |
| `site/formations/carrieres-employabilite/strategie-recherche-emploi/index.html` | 28 | 0 |
| `site/formations/formation-transformation/index.html` | 70 | 0 |
| `site/formations/formation-transformation/ingenierie-de-formation/index.html` | 27 | 0 |
| `site/formations/formation-transformation/pedagogie-active/index.html` | 27 | 0 |
| `site/formations/formation-transformation/qvct-prevention-risques-professionnels/index.html` | 28 | 0 |
| `site/formations/formation-transformation/rse-csrd-performance-durable/index.html` | 29 | 0 |
| `site/formations/index.html` | 70 | 0 |
| `site/formations/recrutement/experience-candidat-onboarding-offboarding/index.html` | 30 | 0 |
| `site/formations/recrutement/fondamentaux-du-recrutement/index.html` | 25 | 0 |
| `site/formations/recrutement/index.html` | 70 | 0 |
| `site/formations/recrutement/marque-employeur-attractivite/index.html` | 29 | 0 |
| `site/formations/recrutement/recrutement-et-ia/index.html` | 31 | 0 |
| `site/formations/recrutement/sourcing-recrutement-digital/index.html` | 27 | 0 |
| `site/formations/recrutement/techniques-entretien-recrutement/index.html` | 29 | 0 |
| `site/formats-pedagogiques/index.html` | 32 | 0 |
| `site/index.html` | 44 | 27 |
| `site/mentions-legales/index.html` | 21 | 0 |
| `site/pedagogie/index.html` | 20 | 0 |
| `site/references/index.html` | 6 | 0 |
| `site/the-dark-lab/alliance-des-intelligences/index.html` | 40 | 1 |
| `site/the-dark-lab/code-dark/index.html` | 39 | 1 |
| `site/the-dark-lab/destination-2040/index.html` | 40 | 1 |
| `site/the-dark-lab/index.html` | 61 | 6 |
| `site/the-dark-lab/le-monde-a-change/index.html` | 39 | 1 |
| `site/the-dark-lab/protocole-404/index.html` | 44 | 1 |
| `site/the-dark-lab/zone-rouge/index.html` | 43 | 1 |
