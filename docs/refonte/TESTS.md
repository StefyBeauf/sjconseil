# Tests de la passe premium

Réalisés en local (serveur statique du dossier `site/`), navigateur intégré, bureau 1440 px puis mobile 375 px. Les tests ont été faits par l'auteur des modifications, sans contrôleur indépendant. Lighthouse n'a pas été exécuté : CLS et performance ne sont donc pas mesurés.

| # | Test | Résultat |
|---|---|---|
| 1 | Accueil : survol de The Dark Lab assombrit toute la bannière, texte Dark Lab en ivoire | OK (capture) |
| 2 | Accueil : survol de Recrutement diffuse l'ivoire et la lumière chaude | OK (capture) |
| 3 | Accueil : retour fluide à l'équilibre à la sortie du survol | OK (transition 0,9 s, observée au survol suivant) |
| 4 | Accueil : halo au focus clavier (Tab) | Non testé à la main ; code `focus`/`blur` en place |
| 5 | Accueil mobile et tactile : halo désactivé, deux univers lisibles | Non vérifié par capture |
| 6 | Ouverture de The Dark Lab depuis l'accueil (clic) | OK : classe `ouverture`, animation `ouvrir` jouée |
| 7 | Ouverture : lien direct, menu, actualisation | OK en lien direct (même chemin de code que menu et actualisation) |
| 8 | Ouverture : mobile 375 px | OK : animations `ouvrir`, `profondeur`, `monter`, pas de débordement horizontal |
| 9 | Ouverture : retour navigateur | Code ajouté (`pageshow`) ; non testé en conditions réelles |
| 10 | Ouverture : `prefers-reduced-motion` | Non testé ; règles CSS et JS en place |
| 11 | Panneaux RH : clic sur un volet latéral le place au centre, les autres se repositionnent | OK (positions mesurées) |
| 12 | Panneaux RH : URL par univers et bouton retour | OK (`/formations/formation-transformation/` puis retour `/formations/`) |
| 13 | Panneaux RH : clavier (flèches) | OK (URL, sélection et focus) |
| 14 | Panneaux RH : mobile | Non vérifié par capture |
| 15 | Non-régression des contenus (texte et images, 41 pages) | OK : 1336 lignes avant, 0 manquante, 0 image manquante |
| 16 | Liens externes, liens internes, redirections 301, formulaire | Non retestés dans cette passe |
