/* Index de recherche, généré au build et chargé à la première frappe. */
import { BY_ID, TERMS, hasFig, familyOf } from "../lib/lex.js";

export function GET() {
  const rows = TERMS.map((t) => ({
    t: t.terme, fr: t.fr || t.en || "", fam: familyOf(t.dom).name, d: t.definition, e: t.vuDans || "",
    dom: t.dom, domName: BY_ID[t.dom].titre, slug: t.slug, fig: hasFig(t.terme),
  }));
  return new Response(JSON.stringify(rows), { headers: { "Content-Type": "application/json" } });
}
