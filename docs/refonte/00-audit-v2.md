# Audit v2 — fiche mission « refonte DA » (21/12/2026)

Branche : `da-refonte-v2` (depuis `refonte-premium`). Site statique généré par `node site-src/build.mjs` (pas de Next.js). Contenus dans `site-src/data/*.json`.

## Constat par page (rendu réel, bureau 1024 px, avant modification)

| Page | Constat | Décision |
|---|---|---|
| Accueil | Halo, entrée des deux univers, galerie, chiffres, références, fin de page : solides et validés. Hauteurs : bannière 768, galerie 871, fondatrice 714, chiffres 370, références 321, suite 560. | Conserver ; retravailler le rythme, les références (frise) et le langage de boutons |
| The Dark Lab | Ouverture : disque ivoire sur fond noir (reste du halo). Contient encore des blocs génériques. | Reconstruire (noir radical, générique de film, Dark Map) |
| Recrutement | Introduction + trois panneaux déjà présents (6 / 9 / 4 familles), rotation par URL. Aspect « cartes ». | Retravailler (arches sculpturales, cartographie) |
| Références | Page quasi vide : message « aucune référence affichée ». 12 logos existent dans les données mais ne sont pas montrés. | Reconstruire |
| À propos | Arche noire à la place du portrait ; textes différents des contenus validés de la fiche. | Reconstruire |

## Ressources
- Logos disponibles (`docs/docs/logos`) : PPA, PPA Sport, INSEEC, ENGDE, ISCOD, EFFICOM, Epitech Digital, EFAB, Saint-Aspais, Panthéon-Assas (« W »), EDC, Cerfal. Introuvables dans le projet : Ascencia, Efrei, Sup de Luxe, Campus Montsouris, ESC Amiens (à fournir). AFEC et La Banque Postale : non utilisés (non autorisés).
- Portrait de Stéphanie : `assets/Photo Stephanie.png` (fichier présent). Portrait de Malik Issad : aucun. Trois nouveaux visuels des arches : non trouvés. Planches graphiques RH : non trouvées.
- LinkedIn : `https://www.linkedin.com/in/stephaniebeaufume/` (déjà dans `site.json`).

## Suite
Éléments manquants consignés dans `POINTS-A-VALIDER.md`, solution provisoire propre pour chacun (sans placeholder visible).
