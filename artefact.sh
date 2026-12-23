#!/bin/sh
# Prépare la copie du site pour l'artefact Claude : sh artefact.sh DOSSIER
set -e
cd "$(dirname "$0")"
mkdir -p "$1/fonts"
cp app.js style.css donnees.js anecdotes.js icone.svg "$1/"
cp fonts/* "$1/fonts/"
sed -e '/rel="manifest"/d' -e '/apple-touch-icon/d' \
  -e 's|^<title>.*|&\n<meta name="claude:search" content="Un arbre généalogique interactif en français, avec un éventail d'"'"'ancêtres, un arbre complet à zoomer, une recherche de personnes, des anecdotes avec leurs sources et des lignées. On touche une personne pour lire sa fiche. Aussi appelé arbre de famille ou généalogie des Quessy.">|' \
  index.html > "$1/index.html"
