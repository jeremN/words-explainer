# Le mot juste

Lexique dessiné de 358 termes d'expert, rangés en 28 domaines et quatre familles (Jouer, Rendre, Faire tenir, Prouver), avec 86 schémas.

Pour chaque terme : son sens en une phrase, un système réel qui l'emploie, et ce qu'il permet de demander. Le format vient du skill `reframe` de pstack.

Site : https://jeremn.github.io/words-explainer/

## Développer

Le site est construit avec [Astro](https://astro.build) et ne dépend de rien d'autre. Il faut Node 22 ou plus récent.

```sh
npm install
npm run dev      # serveur local avec rechargement
npm run build    # génère le site statique dans dist/
npm run preview  # sert dist/ pour vérifier le résultat
```

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages. Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions ».

L'adresse et le sous-dossier sont déclarés dans `astro.config.mjs` (`site` et `base`) ; il faut les changer si le dépôt est renommé ou si le site passe sur un domaine à lui.

## Organisation

- `src/data/domains/*.json` : les termes, un fichier par domaine.
- `src/data/families.js` : les quatre familles et l'ordre des domaines.
- `src/figures/` : les schémas, en SVG écrit à la main (`base.js` contient aussi les aides de dessin).
- `src/lib/lex.js` : assemble domaines, termes et planches au moment du build.
- `src/pages/` : l'accueil, une page par domaine (`[domaine].astro`), la galerie des planches, l'index de recherche (`search.json.js`) et les fragments de planche chargés par l'accueil.
- `src/layouts/Layout.astro` : l'habillage commun, la recherche et les raccourcis clavier.
- `src/styles/global.css` : tous les styles.

## Ajouter un terme

Dans le fichier JSON du domaine, ajouter un objet à `termes` :

```json
{
  "terme": "Coyote time",
  "fr": "temps du coyote",
  "definition": "…",
  "vuDans": "…",
  "aDemander": "« … »"
}
```

`fr` et `vuDans` sont facultatifs. Pour donner un schéma au terme, ajouter dans `src/figures/index.js` une entrée dont la clé est son nom en minuscules.

## Fiabilité

Les définitions ont été rédigées par Claude, puis recoupées par recherche web. Les valeurs chiffrées des demandes types sont des ordres de grandeur, pas des réglages recommandés.
