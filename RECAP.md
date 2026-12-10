# Espace UNECATEF × Vestiaires : récapitulatif

## Dossiers
- `sources/` : les pages **en clair** (à modifier ici). **Ne jamais déposer ce dossier sur GitHub.**
  - `index.html` : tableau de bord (accueil, podcasts Expats du Foot, ouvrage collector, planning prévisionnel, réunions). Le contenu modifiable est regroupé en haut du script : `MAJ`, `AUJOURDHUI`, `REUNIONS`, `OUVRAGE`, `EVENEMENT`, `PODCASTS`.
  - Les présentations de réunion sont intégrées dans `index.html` : on ne sort jamais de la plateforme. Chaque présentation est un `<template id="tpl-…">` affiché par une vue (`mountPres`), isolé dans un shadow DOM pour garder ses propres styles.
- `visuels-ouvrage/` : les 5 pages de le mockup du livre (pour se projeter, pas une proposition graphique) (p1 à p5, JPEG ; originaux « Résultat de l'analyse » dans ~/Downloads). Elles sont intégrées en base64 dans `ALBUM` (sources/index.html) : le mockup de la page Ouvrage ouvre une fenêtre qui les fait défiler, sans quitter l'espace. Ne pas les déposer sur GitHub.
- `photos-coachs/` : photos des coachs, recadrées en carré sur le visage (originaux nommés dans ~/Downloads, par exemple ROHR.jpg). Elles sont intégrées en base64 dans `PHOTOS` (sources/index.html), donc chiffrées avec la page. Ne pas les déposer sur GitHub.
- `site/` : **ce qui est déposé sur GitHub**. Les pages y sont chiffrées, et les logos copiés.
- `gate.html` : écran de mot de passe qui enveloppe chaque page chiffrée.
- `build.mjs` : génère `site/` à partir de `sources/`.

## Mettre à jour
1. Modifier les pages dans `sources/`.
2. Régénérer `site/` : double-cliquer sur « Mettre à jour le site.command » (demande le mot de passe sans l'afficher, puis ouvre site/), ou bien (le mot de passe est passé en variable, il n'est écrit dans aucun fichier) :
   `UNECATEF_MDP='…' /usr/local/bin/node build.mjs`
3. Déposer le contenu de `site/` sur GitHub par upload web, en remplaçant les fichiers existants.

## Sécurité
- Les pages de `site/` sont chiffrées en AES-GCM 256, avec une clé dérivée du mot de passe (PBKDF2-SHA256, 600 000 itérations). Sans le mot de passe, le contenu est illisible, même dans le code source.
- Une fois le mot de passe saisi, la clé est gardée pour l'onglet (sessionStorage) : on passe d'une page à l'autre sans le ressaisir. Elle disparaît quand l'onglet est fermé.
- Les logos ne sont pas chiffrés.
- Pour changer le mot de passe, relancer `build.mjs` avec le nouveau et redéposer `site/`.

## Ajouter une réunion
Dans `sources/index.html`, ajouter un `<template id="tpl-reunion-AAAA-MM-JJ">` (styles + contenu de la présentation), une vue `"reunion-AAAA-MM-JJ"` sur le modèle de celle du 19 octobre, et une ligne en tête de `REUNIONS` avec `support: "#reunion-AAAA-MM-JJ"`. Les liens internes de la présentation (`href="#…"`) font défiler la page sans quitter l'espace.
