# Le mot juste

Lexique dessiné de 358 termes d'expert, rangés en 28 domaines et quatre familles (Jouer, Rendre, Faire tenir, Prouver), avec 86 schémas.

Pour chaque terme : son sens en une phrase, un système réel qui l'emploie, et ce qu'il permet de demander. Le format vient du skill `reframe` de pstack.

## Lancer en local

Le site est statique, sans dépendance ni étape de build. Ouvrir `index.html` dans un navigateur suffit, ou :

```sh
python3 -m http.server
```

## Organisation

- `index.html` : structure et styles.
- `app.js` : navigation par hash, recherche, galerie des planches, clavier.
- `data/*.js` : les termes, un fichier par groupe de domaines.
- `figs-base.js`, `figs-plus.js` : les schémas, en SVG écrit à la main.

## Ajouter un terme

Dans le fichier `data/` du domaine, ajouter une ligne `[terme, définition, vu dans, à demander]` (ou avec la traduction française en deuxième position). Pour lui donner un schéma, ajouter une entrée du même nom dans `figs-plus.js`.

## Fiabilité

Les définitions ont été rédigées par Claude, puis recoupées par recherche web. Les valeurs chiffrées des demandes types sont des ordres de grandeur, pas des réglages recommandés.
