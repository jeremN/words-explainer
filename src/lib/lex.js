/* Accès aux données du lexique : domaines, termes, planches. Tout est calculé au build. */
import { FAMILIES } from "../data/families.js";
import { EMBLEM } from "../data/emblems.js";
import { FIG } from "../figures/index.js";

const files = import.meta.glob("../data/domains/*.json", { eager: true });
export const BY_ID = {};
for (const m of Object.values(files)) { const d = m.default; BY_ID[d.id] = d; }

export { FAMILIES, EMBLEM, FIG };
export const ROMAN = ["I", "II", "III", "IV"];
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
