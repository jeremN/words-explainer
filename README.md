# Le mot juste

Lexique dessiné : plus de 800 termes et concepts rangés en neuf familles, du game feel aux agents et à la philosophie, avec plus de 100 schémas dont 12 animés, un quiz et des renvois entre idées voisines.

Sept familles (Game design, UI & motion, Rendering, Systems, Code, AI & agents, Prouver) couvrent le jeu vidéo, l'interface et le mouvement, le rendu, les systèmes, le code, l'IA et le travail avec les agents : pour chaque terme, son sens, un système réel qui l'emploie, et ce qu'il permet de demander. Le format vient du skill `reframe` de pstack. Les trois autres (Observer, Vivre ensemble, Raisonner) couvrent les sciences et les idées ; le choix de ces concepts, les planches animées et le quiz s'inspirent d'[Ideoglyph](https://ideoglyph.io), avec des textes originaux. Une vingtaine de termes de jeu (raycasting, hitbox, A*…) reprennent la liste de [gamedev-cheatsheet.com](https://gamedev-cheatsheet.com), là aussi réécrits.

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
- `src/data/families.js` : les familles et l'ordre des domaines. Un domaine absent de cette liste n'est pas publié.
- `src/data/liens.js` : les « idées liées » des termes de jeu et de systèmes.
- `src/figures/` : les schémas, en SVG écrit à la main. `base.js` et `index.js` contiennent les planches fixes, `anim.js` leurs versions animées.
- `src/lib/lex.js` : assemble domaines, termes, planches et renvois au moment du build.
- `src/pages/` : l'accueil, une page par domaine (`[domaine].astro`), la galerie, le quiz, le mode d'emploi des planches (`lire.astro`), l'index de recherche (`search.json.js`) et les fragments de planche (`planche/[slug].astro`).
- `src/layouts/Layout.astro` : l'habillage commun, la recherche, les commandes des planches et les raccourcis clavier.
- `src/styles/global.css` : tous les styles.

## Ajouter un terme

Dans le fichier JSON du domaine, ajouter un objet à `termes` :

```json
{
  "terme": "Coyote time",
  "definition": "…",
  "vuDans": "…",
  "aDemander": "« … »",
  "liens": [{ "vers": "Jump buffering", "pourquoi": "L'autre tolérance du saut" }]
}
```

Seuls `terme` et `definition` sont obligatoires. Les fiches à titre français peuvent porter un champ `en`, affiché sous le titre ; les fiches à titre anglais n'ont pas d'équivalent français. `liens` renvoie vers d'autres termes par leur nom exact : le build échoue si un nom ne correspond à rien, ce qui évite les liens morts.

## Ajouter une planche

- Planche fixe : dans `src/figures/index.js`, une entrée dont la clé est le nom du terme en minuscules, de la forme `[hauteur, svg, légende]`. Le dessin se fait dans un repère de 520 de large, avec les aides `T`, `L`, `P`, `C`, `box`.
- Version animée : dans `src/figures/anim.js`, une entrée de même clé avec `h`, `dur`, `still`, `body`, `lire` et `legende`. Les animations sont en SMIL (`<animate>`, `<animateMotion>`), sans JavaScript.

Les conventions de dessin sont décrites sur la page « Lire » du site.

## Fiabilité

Les définitions ont été rédigées par Claude. Celles des quelque 360 termes d'origine (jeu, rendu, systèmes, théorie) ont été recoupées par recherche web. Pour les 55 fiches de jeu et de cinéma ajoutées ensuite, les noms, dates et chiffres cités ont été recoupés en décembre 2026, surtout à partir de sources secondaires (wikis, presse spécialisée). Les 109 fiches de code et d'IA ajoutées en décembre 2026 ont été recoupées par recherche web au moment de leur écriture. Les 249 fiches de sciences et d'idées ont été relues en décembre 2026 : presque toutes recoupées par recherche web, surtout à partir de sources secondaires ; une dizaine de fiches sans nom ni date n'ont été que relues. Les 113 fiches de technique de jeu ajoutées fin décembre 2026 (moteur, physique, génération procédurale, systèmes de jeu, réseau, son, rendu) ont été recoupées par recherche web au moment de leur écriture ; quelques exemples cités restent de mémoire. Règle du dépôt : toute nouvelle fiche est recoupée par recherche web avant d'être ajoutée. Les valeurs chiffrées des demandes types sont des ordres de grandeur, pas des réglages recommandés.
