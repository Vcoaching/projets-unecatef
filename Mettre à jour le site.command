#!/bin/zsh
# Régénère site/ (pages chiffrées) puis ouvre le dossier à déposer sur GitHub.
# Le mot de passe est demandé deux fois, sans s'afficher, et n'est écrit nulle part.
cd "${0:A:h}" || exit 1
read -s "MDP?Mot de passe de l'espace UNECATEF : "; echo
read -s "MDP2?Retapez-le pour confirmer : "; echo
if [[ -z "$MDP" ]]; then echo "Aucun mot de passe saisi, rien n'a été fait."; exit 1; fi
if [[ "$MDP" != "$MDP2" ]]; then echo "Les deux saisies sont différentes, rien n'a été fait. Relancez."; exit 1; fi
UNECATEF_MDP="$MDP" /usr/local/bin/node build.mjs || exit 1
unset MDP MDP2
echo
echo "site/ est à jour. Déposez index.html (et les logos) sur GitHub, en remplaçant les fichiers existants."
open site
