# Direction artistique (état appliqué dans le code)

Deux univers d'une même marque. Variables dans `site/css/style.css` et `systeme.css`.

- Dark Lab : fond `#0a0a0a`, texte ivoire `#f7f3ec`, lumière ambrée `rgba(196, 140, 62)` ; lumière toujours diffuse, jamais en liseré néon.
- Recrutement : fond ivoire `#f7f3ec` et `#f3ecdf`, texte noir, filets champagne `#8a6a30`.
- Typographie : Cormorant Garamond (titres), DM Sans (texte).
- Mouvement : courbe `cubic-bezier(0.2, 0.7, 0.15, 1)` pour tout ; 0,25 s pour les liens, 0,8 s pour les panneaux, 0,9 s pour le halo, 2 s pour l'ouverture ; seuls `opacity`, `transform` et `mask/clip-path` sont animés ; `prefers-reduced-motion` coupe les trois signatures.
- Boutons : contour fin à 2 px de rayon, texte espacé en capitales, flèche qui avance ; liens éditoriaux avec filet qui se retrace.
- Échelle d'espacements et grille asymétrique : conservées de la première refonte (`gouttiere`, rangées 4/8 colonnes) ; à formaliser en seconde passe.
