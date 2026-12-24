# L'arbre des Quessy

Application web de l'arbre généalogique des Quessy : treize générations, de l'Irlande à l'Acadie, puis à la Mauricie.

- `donnees.js` contient toutes les fiches. C'est le fichier à modifier pour ajouter ou corriger quelqu'un.
- `proches.js` contient les frères et sœurs, oncles, tantes et cousins, reliés par leurs parents (« par »).
- `photos.js` contient les images (dossier `photos`) avec leurs sources, et la place des portraits de famille (`PORTRAITS`).
- `interactif.js` contient le voyage, la carte et le quiz ; `carte.js`, le fond de la carte (Natural Earth, domaine public).
- `anecdotes.js` contient les anecdotes, chacune avec sa source et son degré de certitude.
- `app.js` et `style.css` contiennent l'affichage.
- `sw.js` permet de consulter l'arbre hors ligne.

Il n'y a rien à compiler. Pour l'essayer sur un ordinateur : `python3 -m http.server`, puis ouvrir http://localhost:8000.

Les liens marqués « probable » ou « hypothèse » ne sont pas confirmés par un acte. Les polices Playfair Display et Source Sans 3 sont sous licence SIL OFL (voir `fonts/`).

## Copie dans Claude

Le même site est aussi publié comme artefact Claude. `sh artefact.sh DOSSIER` prépare cette copie : elle est identique, sans l'installation ni le mode hors ligne. Il faut la republier après chaque modification.
