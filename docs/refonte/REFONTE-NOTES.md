# Notes de la passe premium

Branche : `refonte-premium` (créée à partir de `refonte-4-pages`). Commit de l'état initial : `7dd9414`. Aucun déploiement en production.

## Avancement (état au 21 décembre 2026)

| Étape de la fiche mission | État |
|---|---|
| 0. Sécurisation (branche, commit initial, notes) | Fait |
| 1. Inventaire, audit, cause de l'ouverture circulaire | Fait (voir `AUDIT.md`) |
| 2. Direction artistique | Fait (voir `DIRECTION-ARTISTIQUE.md`) |
| 3. Accueil : halo réactif | Fait. Rythme complet, double page de présentation, refonte des références : non refaits |
| 4. The Dark Lab : ouverture circulaire (Temps 01) | Fait. Temps 02 à 04 : non recomposés |
| 5. Recrutement : trois panneaux | Fait (survol, clic, URL, retour, clavier). Index éditorial des familles et fiches : non refaits |
| 6. À propos | Non fait |
| 7. Système de boutons | Non fait (l'existant est déjà à contour fin, non audité en détail) |
| 8. Mouvement, accessibilité, performance | Fait pour les trois signatures (reduced-motion respecté) ; Lighthouse non mesuré |
| 9. Vérification | Partielle (voir `TESTS.md`) |
| 10. Déploiement preview | Voir la fin de ce fichier |

## Décisions

- La branche existait déjà avec une première refonte : on prolonge, on ne repart pas de zéro.
- Halo : deux calques de lumière (sombre, chaude) dont seule l'opacité change ; textes qui basculent en ivoire côté Dark Lab. Pas de halo sur écran tactile : les deux univers restent lisibles et cliquables.
- Ouverture circulaire : programmée dans le CSS et déclenchée par la seule adresse de la page, donc identique quel que soit le chemin d'arrivée.
- Panneaux RH : aplats à la place des dégradés et de l'ombre, `scale` au survol, familles qui apparaissent en fondu.

## Points ouverts

- Les logos manquants par rapport à l'ancien site : l'adresse de l'ancien site n'a pas été fournie (`[URL À COMPLÉTER]` dans la fiche). Voir aussi `POINTS-A-VALIDER.md`.
- Rythme de l'accueil et recomposition des autres pages : à poursuivre dans une seconde passe.
