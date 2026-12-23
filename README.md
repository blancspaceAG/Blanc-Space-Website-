# Site d'Anna Blanc

Astro, sans base de données. Tout le texte se modifie dans `src/data/content.ts` ;
les repères « À COMPLÉTER » et « À CONFIRMER » listent ce qu'il manque.

- `npm run dev` : aperçu local
- `npm run build` : version finale dans `dist/`

Couleurs : bleu `#3500D4` (texte), vert `#A0D400`, jaune `#FFDF61`, blanc.
Polices hébergées avec le site : Anybody (titres), Schibsted Grotesk (texte).

Trois versions à comparer : A (`/`), E (`/zine/`) et F (`/simple/`), avec un bouton en bas de page.

Mise en ligne : chaque envoi sur `main` reconstruit le site dans la branche `gh-pages`.
Réglage à faire une seule fois par la propriétaire du dépôt :
Settings > Pages > Deploy from a branch > `gh-pages` > Save.
