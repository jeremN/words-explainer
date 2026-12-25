/* Accès aux données du lexique : domaines, termes, planches. Tout est calculé au build. */
import { FAMILIES } from "../data/families.js";
import { EMBLEM } from "../data/emblems.js";
import { FIG } from "../figures/index.js";
import { ANIM } from "../figures/anim.js";
import { LIENS } from "../data/liens.js";
import { OBJECTIFS, PARCOURS } from "../data/guides.js";

const files = import.meta.glob("../data/domains/*.json", { eager: true });
export const BY_ID = {};
for (const m of Object.values(files)) { const d = m.default; BY_ID[d.id] = d; }

export { FAMILIES, EMBLEM, FIG };
export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export const pad = (n) => String(n).padStart(2, "0");
export const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* adresse interne, quel que soit le sous-dossier où le site est servi */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "") + "/";
export const url = (path = "") => BASE + path;

export const ORDER = FAMILIES.flatMap((f) => f.ids).filter((id) => BY_ID[id]);
export const familyOf = (id) => FAMILIES.find((f) => f.ids.includes(id));

const FIGKEY = {};
for (const k of Object.keys(FIG)) FIGKEY[k.toLowerCase()] = k;
export const figOf = (terme) => FIG[FIGKEY[terme.toLowerCase()]];
export const hasFig = (terme) => !!figOf(terme);
export const animOf = (terme) => ANIM[terme.toLowerCase()];

/* un slug par terme, unique dans sa page de domaine */
for (const id of ORDER) {
  const seen = new Set();
  for (const t of BY_ID[id].termes) {
    let s = slugify(t.terme), n = 2;
    while (seen.has(s)) s = slugify(t.terme) + "-" + n++;
    seen.add(s); t.slug = s; t.dom = id;
  }
}
export const TERMS = ORDER.flatMap((id) => BY_ID[id].termes);
export const DISTINCT = new Set(TERMS.map((t) => t.terme.toLowerCase())).size;
/* une planche par schéma : la première occurrence du terme fait foi */
export const PLATES = TERMS.filter(
  (t, i, a) => hasFig(t.terme) && a.findIndex((u) => u.terme.toLowerCase() === t.terme.toLowerCase()) === i
);
export const plateCount = (id) => BY_ID[id].termes.filter((t) => hasFig(t.terme)).length;

/* idées liées : celles écrites dans la fiche (`liens`) ou dans data/liens.js, résolues vers leur page */
const FIRST = {};
for (const t of TERMS) FIRST[t.terme.toLowerCase()] ??= t;
const missing = [];
for (const t of TERMS) {
  const raw = t.liens?.map((l) => [l.vers, l.pourquoi]) || LIENS[t.terme.toLowerCase()] || [];
  t.voisins = raw.flatMap(([vers, pourquoi]) => {
    const cible = FIRST[vers.toLowerCase()];
    if (!cible) { missing.push(`${t.terme} → ${vers}`); return []; }
    return [{ terme: cible.terme, dom: cible.dom, slug: cible.slug, domaine: BY_ID[cible.dom].titre, pourquoi }];
  });
}
/* objectifs (« je veux… ») et parcours de lecture : des listes de termes, résolues vers leur fiche */
const fiche = (nom, ou) => {
  const c = FIRST[nom.toLowerCase()];
  if (!c) missing.push(`${ou} → ${nom}`);
  return c;
};
export const GOALS = OBJECTIFS.map((g) => ({
  ...g,
  items: g.items.map((o) => ({
    ...o, slug: slugify(o.titre),
    termes: o.termes.map((n) => fiche(n, `objectif « ${o.titre} »`)).filter(Boolean),
  })),
}));
export const PATHS = PARCOURS.map((p) => ({
  ...p,
  etapes: p.etapes.map(([nom, pourquoi]) => ({ t: fiche(nom, `parcours « ${p.titre} »`), pourquoi })).filter((e) => e.t),
}));
for (const k of Object.keys(LIENS)) if (!FIRST[k]) missing.push(`liens.js : « ${k} » n'est pas un terme`);
for (const k of Object.keys(ANIM)) if (!hasFig(k)) missing.push(`anim.js : « ${k} » n'a pas de planche fixe`);
if (missing.length) throw new Error("Renvois introuvables :\n" + missing.join("\n"));
