#!/bin/zsh
# Régénère site/ (pages chiffrées) puis ouvre le dossier à déposer sur GitHub.
# Le mot de passe est demandé à l'écran, sans s'afficher, et n'est écrit nulle part.
cd "${0:A:h}" || exit 1
read -s "MDP?Mot de passe de l'espace UNECATEF : "
echo
if [[ -z "$MDP" ]]; then echo "Aucun mot de passe saisi, rien n'a été fait."; exit 1; fi
UNECATEF_MDP="$MDP" /usr/local/bin/node build.mjs || exit 1
unset MDP
echo
echo "site/ est à jour. Déposez TOUT son contenu sur GitHub (Add file > Upload files), en remplaçant les fichiers existants."
open site
