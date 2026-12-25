#!/bin/sh
# Prépare la copie du site pour l'artefact Claude : sh artefact.sh DOSSIER
set -e
cd "$(dirname "$0")"
mkdir -p "$1/fonts"
cp app.js style.css donnees.js proches.js anecdotes.js photos.js interactif.js carte.js adn.js quiz.js celebrites.js icone.svg "$1/"
cp fonts/* "$1/fonts/"
if [ -d photos ]; then cp -r photos "$1/"; fi
sed -e '/rel="manifest"/d' -e '/apple-touch-icon/d' \
  -e 's|^<title>.*|&\n<meta name="claude:search" content="Un arbre généalogique interactif en français, qui montre une personne à la fois avec ses parents et ses grands-parents. On touche quelqu'"'"'un pour remonter le temps et lire son histoire. Avec une recherche, des histoires et leurs sources, et une vue de tout l'"'"'arbre. Aussi appelé arbre de famille ou généalogie des Quessy.">|' \
  index.html > "$1/index.html"
