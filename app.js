/* Le mot juste : routage par hash (#accueil, #planches, #<domaine>), recherche globale, rendu des planches. */
const FAMILIES = [
  { name:"Jouer", sub:"Ce que le joueur ressent, comprend et retient.", ids:["game-feel","plaisir","reactivite","interface","audio","production"] },
  { name:"Rendre", sub:"Fabriquer l'image, et tenir le temps d'une frame.", ids:["performance","lumiere","ombres","materiaux","reflets","ciel","camera","stabilite","geometrie","nature"] },
  { name:"Faire tenir", sub:"Réseau, état, exploitation : des systèmes qui restent justes.", ids:["multijoueur","correction","concurrence","architecture","execution","exploitation","securite"] },
  { name:"Prouver", sub:"Les mots de la théorie, pour dire exactement ce qu'un programme garantit.", ids:["formal","automates","compilateurs","langages","abstraite"] }
];
const EMBLEM = {
  "game-feel":`<path d="M6 40Q24-4 42 40"/><circle cx="24" cy="18" r="3"/>`,
  "plaisir":`<circle cx="24" cy="24" r="14"/><path d="M24 10l6-4M24 10l6 4"/>`,
  "reactivite":`<path d="M28 4L12 28h10l-4 16 18-26H26z"/>`,
  "interface":`<rect x="6" y="10" width="36" height="28"/><path d="M6 18h36M12 26h14M12 32h8"/>`,
  "audio":`<path d="M8 20v8h6l8 7V13l-8 7z"/><path d="M30 18a8 8 0 010 12M35 13a15 15 0 010 22"/>`,
  "production":`<rect x="6" y="10" width="36" height="28"/><path d="M24 6v36"/>`,
  "performance":`<path d="M6 34a18 18 0 0136 0"/><path d="M24 34l9-13"/>`,
  "lumiere":`<circle cx="24" cy="24" r="8"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M10 38l4-4"/>`,
  "ombres":`<circle cx="18" cy="18" r="9"/><path d="M10 40h32M24 25l16 15"/>`,
  "materiaux":`<circle cx="24" cy="24" r="16"/><path d="M14 18a10 10 0 018-6"/>`,
  "reflets":`<path d="M12 22L24 8l12 14zM4 26h40"/><path d="M12 30l12 12 12-12" stroke-dasharray="3 3"/>`,
  "ciel":`<circle cx="34" cy="14" r="6"/><path d="M10 38h24a7 7 0 000-14 10 10 0 00-19-2 8 8 0 00-5 16z"/>`,
  "camera":`<rect x="6" y="14" width="36" height="24"/><circle cx="24" cy="26" r="7"/><path d="M16 14l3-5h10l3 5"/>`,
  "stabilite":`<path d="M6 40h9v-8h9v-8h9v-8h9V8"/><path d="M6 40L42 8" stroke-dasharray="3 3"/>`,
  "geometrie":`<path d="M24 6l18 32H6zM24 6v32M15 22h18"/>`,
  "nature":`<path d="M24 44V26M24 34l-7-6M24 30l7-6"/><circle cx="24" cy="16" r="11"/>`,
  "multijoueur":`<circle cx="10" cy="24" r="5"/><circle cx="38" cy="12" r="5"/><circle cx="38" cy="36" r="5"/><path d="M15 22l18-8M15 26l18 8"/>`,
  "correction":`<rect x="8" y="8" width="32" height="32"/><path d="M15 25l6 6 12-14"/>`,
  "concurrence":`<path d="M12 6v36M36 6v36M12 16l24 8M36 30l-24 6"/>`,
  "architecture":`<rect x="6" y="28" width="16" height="12"/><rect x="26" y="28" width="16" height="12"/><rect x="16" y="8" width="16" height="12"/><path d="M24 20v8M14 28v-4h20v4"/>`,
  "execution":`<circle cx="24" cy="24" r="16"/><path d="M20 16l12 8-12 8z"/>`,
  "exploitation":`<path d="M4 26h10l4-12 8 22 5-14 3 4h10"/>`,
  "securite":`<rect x="10" y="22" width="28" height="20"/><path d="M16 22v-6a8 8 0 0116 0v6"/>`,
  "formal":`<path d="M12 8v32M12 24h26M30 16l8 8-8 8"/>`,
  "automates":`<circle cx="12" cy="24" r="7"/><circle cx="36" cy="24" r="8"/><circle cx="36" cy="24" r="4"/><path d="M19 24h9"/>`,
  "compilateurs":`<rect x="6" y="8" width="14" height="10"/><rect x="28" y="30" width="14" height="10"/><path d="M20 13h8v17"/>`,
  "langages":`<path d="M12 8h6l16 34M22 22L12 42"/>`,
  "abstraite":`<path d="M17 6h14l11 11v14L31 42H17L6 31V17z"/><circle cx="20" cy="27" r="1.5"/><circle cx="28" cy="20" r="1.5"/>`
};
const emblem = id => `<svg viewBox="0 0 48 48" aria-hidden="true">${EMBLEM[id]||""}</svg>`;

/* --- données --- */
const BY_ID = {}; (window.LEX||[]).forEach(s => BY_ID[s.id] = s);
const ORDER = FAMILIES.flatMap(f => f.ids).filter(id => BY_ID[id]);
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const norm = r => r.length===5 ? {t:cap(r[0]),fr:r[1],d:r[2],e:r[3],a:r[4]} : {t:cap(r[0]),fr:"",d:r[1],e:r[2],a:r[3]};
const FIGKEY = {}; Object.keys(FIG).forEach(k => FIGKEY[k.toLowerCase()] = k);
const hasFig = t => !!FIGKEY[t.toLowerCase()];
const TERMS = ORDER.flatMap(id => BY_ID[id].t.map(r => ({...norm(r), dom:id})));
const PLATES = TERMS.filter((x,i,a) => hasFig(x.t) && a.findIndex(y => y.t.toLowerCase()===x.t.toLowerCase())===i);
const DISTINCT = new Set(TERMS.map(x => x.t.toLowerCase())).size;

/* --- rendu --- */
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
let figN = 0;
function figure(t0, caption=true){
  const k = FIGKEY[t0.toLowerCase()]; if(!k) return "";
  const [h,body,cap] = FIG[k], id = "f"+(++figN);
  const m = (s,c) => `<marker id="${id}-${s}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="${c}" d="M0 0L10 5L0 10z"/></marker>`;
  return `<figure class="fig"><svg viewBox="0 0 520 ${h}" role="img" aria-label="${esc(cap)}"><defs>${m("k","mk")}${m("a","ma")}</defs>${body.replaceAll("#@-","#"+id+"-")}</svg>${caption?`<figcaption>${esc(cap)}</figcaption>`:""}</figure>`;
}
const pad = n => String(n).padStart(2,"0");
const ROMAN = ["I","II","III","IV"];
const termHTML = (x,i) => `<article class="term" data-k="${esc(x.t.toLowerCase())}"><h3><span class="no">${pad(i+1)}</span>${esc(x.t)}${x.fr?`<span class="fr">${esc(x.fr)}</span>`:""}</h3><div><p>${esc(x.d)}</p>${figure(x.t)}<dl>${x.e?`<div><dt>Vu dans</dt><dd>${esc(x.e)}</dd></div>`:""}<div><dt>À demander</dt><dd class="ask">${esc(x.a)}</dd></div></dl></div></article>`;
const plateHTML = (x, cls="") => `<div class="plate ${cls}"><p class="kicker" style="margin:4px 0 0">Planche<span class="dot"></span>${esc(BY_ID[x.dom].h)}</p><a href="#${x.dom}" data-term="${esc(x.t.toLowerCase())}"><h3>${esc(x.t)}</h3></a>${figure(x.t,false)}<p>${esc(FIG[FIGKEY[x.t.toLowerCase()]][2])}</p><div class="cartouche"><span>Fig. ${pad(PLATES.indexOf(x)+1)} / ${PLATES.length}</span><a href="#${x.dom}" data-term="${esc(x.t.toLowerCase())}">Lire la définition →</a></div></div>`;

const view = document.getElementById("view"), q = document.getElementById("q");
let pendingTerm = null, heroIdx = Math.max(0, PLATES.findIndex(p => p.t.toLowerCase()==="coyote time")), plateFilter = "";

function home(){
  const fams = FAMILIES.map((f,fi) => `<section class="family"><header><p class="kicker">Partie ${ROMAN[fi]}<span class="dot"></span>${f.ids.filter(id => BY_ID[id]).length} domaines</p><h2>${f.name}</h2><p>${f.sub}</p></header><div class="cards">${
    f.ids.filter(id => BY_ID[id]).map(id => { const s = BY_ID[id], np = s.t.filter(r => hasFig(r[0])).length;
      return `<a class="card" href="#${id}"><span class="no">${pad(ORDER.indexOf(id)+1)}</span>${emblem(id)}<strong>${esc(s.h)}</strong><small>${s.t.length} termes${np?` · ${np} planche${np>1?"s":""}`:""}</small><p>${esc(s.sub)}</p></a>`; }).join("")
  }</div></section>`).join("");
  view.innerHTML = `<section class="hero"><div>
    <p class="kicker">Lexique dessiné<span class="dot"></span>jeux et systèmes</p>
    <h1>Le mot <em>juste</em></h1>
    <p class="lead">Connaître le nom exact d'une chose change ce qu'on peut demander. « Rends le saut plus agréable » devient « ajoute six frames de coyote time ».</p>
    <ul class="stats"><li><b data-n="${DISTINCT}">${DISTINCT}</b>termes</li><li><b data-n="${ORDER.length}">${ORDER.length}</b>domaines</li><li><b data-n="${PLATES.length}">${PLATES.length}</b>planches</li></ul>
    <div class="actions"><button class="btn" id="rand" type="button">Une planche au hasard</button><a class="btn ghost" href="#planches">Toutes les planches</a></div>
    <p class="keys"><kbd>←</kbd> <kbd>→</kbd> domaine précédent / suivant · <kbd>/</kbd> chercher · <kbd>O</kbd> index · <kbd>P</kbd> planches · <kbd>T</kbd> thème</p>
  </div><div id="hero-plate">${plateHTML(PLATES[heroIdx])}</div></section>${fams}`;
  document.getElementById("rand").addEventListener("click", () => {
    let i; do { i = Math.floor(Math.random()*PLATES.length); } while (i===heroIdx && PLATES.length>1);
    heroIdx = i; document.getElementById("hero-plate").innerHTML = plateHTML(PLATES[i], "in");
  });
}

function domain(id){
  const s = BY_ID[id], i = ORDER.indexOf(id), prev = ORDER[i-1], next = ORDER[i+1];
  const fam = FAMILIES.find(f => f.ids.includes(id)), np = s.t.filter(r => hasFig(r[0])).length;
  view.innerHTML = `<p class="kicker"><a class="crumb" href="#accueil">← Index</a><span class="dot"></span>Partie ${ROMAN[FAMILIES.indexOf(fam)]} · ${esc(fam.name)}<span class="dot"></span>Feuille ${pad(i+1)} sur ${ORDER.length}</p>
    <header class="dom-head"><h1>${esc(s.h)}</h1>${emblem(id)}<p>${esc(s.sub)}</p></header>
    <p class="dom-meta"><span class="chip on">${s.t.length} termes</span><span class="chip">${np} planche${np>1?"s":""}</span></p>
    ${s.t.map((r,k) => termHTML(norm(r),k)).join("")}
    <nav class="pager" aria-label="Domaines voisins">${prev?`<a class="btn ghost" href="#${prev}">← ${esc(BY_ID[prev].h)}</a>`:"<span></span>"}${next?`<a class="btn ghost" href="#${next}">${esc(BY_ID[next].h)} →</a>`:""}</nav>`;
  if (pendingTerm) {
    const el = [...view.querySelectorAll(".term")].find(e => e.dataset.k === pendingTerm); pendingTerm = null;
    if (el) { el.classList.add("flash"); el.scrollIntoView({block:"start"}); setTimeout(() => el.classList.remove("flash"), 1600); return; }
  }
  window.scrollTo(0,0);
}

function plates(){
  const list = plateFilter ? PLATES.filter(p => FAMILIES.find(f => f.name===plateFilter).ids.includes(p.dom)) : PLATES;
  view.innerHTML = `<header class="view-head"><p class="kicker">Galerie<span class="dot"></span>${PLATES.length} schémas</p><h1>Planches</h1>
    <p class="lead">Les mécanismes qui se comprennent mieux en dessin qu'en phrase. Chaque planche renvoie à sa définition.</p>
    <div class="filters seg" role="group" aria-label="Filtrer par famille">${["",...FAMILIES.map(f=>f.name)].map(n => `<button type="button" data-f="${n}" aria-pressed="${n===plateFilter}">${n||"Toutes"}</button>`).join("")}</div></header>
    <div class="gallery">${list.map(p => plateHTML(p)).join("")}</div>`;
  view.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => { plateFilter = b.dataset.f; plates(); }));
}

function search(term){
  const w = term.toLowerCase().split(/\s+/).filter(Boolean);
  const score = x => { const name = (x.t+" "+x.fr).toLowerCase(), all = (name+" "+x.d+" "+x.e).toLowerCase();
    if (!w.every(k => all.includes(k))) return 0; return w.every(k => name.includes(k)) ? 2 : 1; };
  const hits = TERMS.map(x => [score(x), x]).filter(h => h[0]).sort((a,b) => b[0]-a[0]).slice(0,80);
  view.innerHTML = `<header class="view-head"><p class="kicker">Recherche<span class="dot"></span>${esc(term)}</p><h1>${hits.length} résultat${hits.length>1?"s":""}</h1></header>` +
    (hits.length ? `<ul class="results">${hits.map(([,x]) => `<li><a href="#${x.dom}" data-term="${esc(x.t.toLowerCase())}"><strong>${esc(x.t)}<small>${esc(BY_ID[x.dom].h)}${hasFig(x.t)?" · planche":""}</small></strong><span>${esc(x.d)}</span></a></li>`).join("")}</ul>`
                 : `<p class="empty">Aucun terme ne correspond à « ${esc(term)} ». Essaie un mot plus court, en français ou en anglais.</p>`);
}

/* cartouche, rail et entrée en scène, remis à jour à chaque vue */
const railEl = document.getElementById("ticks"), sheet = document.getElementById("sheet"), where = document.getElementById("where");
const bPrev = document.getElementById("btn-prev"), bNext = document.getElementById("btn-next");
railEl.innerHTML = FAMILIES.map(f => `<span>${f.ids.filter(id => BY_ID[id]).map(id => `<a class="tick" href="#${id}" title="${esc(BY_ID[id].h)}" aria-label="${esc(BY_ID[id].h)}"></a>`).join("")}</span>`).join("");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function dress(cur, label){
  const i = ORDER.indexOf(cur);
  [...railEl.querySelectorAll(".tick")].forEach((t,k) => { t.classList.toggle("past", i>=0 && k<i); t.toggleAttribute("aria-current", false); if (k===i) t.setAttribute("aria-current","true"); });
  sheet.textContent = i>=0 ? `Feuille ${pad(i+1)} / ${ORDER.length}` : label;
  where.textContent = i>=0 ? `Partie ${ROMAN[FAMILIES.findIndex(f => f.ids.includes(cur))]} · ${FAMILIES.find(f => f.ids.includes(cur)).name}` : "";
  const p = i>0 ? ORDER[i-1] : null, n = i<0 ? ORDER[0] : ORDER[i+1];
  p ? (bPrev.href = "#"+p, bPrev.removeAttribute("aria-disabled")) : (bPrev.removeAttribute("href"), bPrev.setAttribute("aria-disabled","true"));
  n ? (bNext.href = "#"+n, bNext.removeAttribute("aria-disabled")) : (bNext.removeAttribute("href"), bNext.setAttribute("aria-disabled","true"));
  if (reduce) return;
  [...view.querySelectorAll(".kicker,h1,.lead,.stats,.actions,.keys,#hero-plate,.dom-head p,.dom-meta,.family,.term,.gallery .plate,.results li")].slice(0,14).forEach((e,k) => { e.classList.add("rv"); e.style.setProperty("--rd", (40+k*45)+"ms"); });
  view.querySelectorAll("b[data-n]").forEach(b => { const n = +b.dataset.n, t0 = performance.now()+250;
    b.textContent = "0"; const step = t => { const x = Math.min(1, Math.max(0,(t-t0)/900)); b.textContent = Math.round(n*(1-Math.pow(1-x,3))); if (x<1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
}

function route(){
  const h = decodeURIComponent(location.hash.replace(/^#/,""));
  const term = q.value.trim();
  document.getElementById("nav-accueil").toggleAttribute("aria-current", false);
  document.getElementById("nav-planches").toggleAttribute("aria-current", false);
  if (term) { search(term); return dress(null,"Recherche"); }
  if (BY_ID[h]) { domain(h); return dress(h); }
  if (h === "planches") { document.getElementById("nav-planches").setAttribute("aria-current","page"); plates(); dress(null,"Planches"); return window.scrollTo(0,0); }
  document.getElementById("nav-accueil").setAttribute("aria-current","page"); home(); dress(null,"Index"); window.scrollTo(0,0);
}

/* thème : suit le système, T ou le bouton pour forcer */
const root = document.documentElement;
function toggleTheme(){
  const dark = root.dataset.theme ? root.dataset.theme==="dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("mj-theme", root.dataset.theme); } catch(e){}
}
try { const t = localStorage.getItem("mj-theme"); if (t==="dark"||t==="light") root.dataset.theme = t; } catch(e){}
document.getElementById("btn-theme").addEventListener("click", toggleTheme);

/* clavier : flèches entre domaines, / chercher, O index, P planches, T thème */
document.addEventListener("keydown", ev => {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  if (ev.target === q) { if (ev.key === "Escape") { q.value = ""; q.blur(); route(); } return; }
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
  const k = ev.key;
  if (k === "ArrowRight" && bNext.hasAttribute("href")) location.hash = bNext.getAttribute("href");
  else if (k === "ArrowLeft" && bPrev.hasAttribute("href")) location.hash = bPrev.getAttribute("href");
  else if (k === "/") { ev.preventDefault(); q.focus(); }
  else if (k === "o" || k === "O") location.hash = "#accueil";
  else if (k === "p" || k === "P") location.hash = "#planches";
  else if (k === "t" || k === "T") toggleTheme();
});

/* halo qui suit le pointeur, avec un peu d'inertie */
if (!reduce && matchMedia("(pointer: fine)").matches) {
  const lamp = document.getElementById("lamp"); let tx = innerWidth/2, ty = innerHeight*.3, x = tx, y = ty, run = false;
  const tick = () => { x += (tx-x)*.07; y += (ty-y)*.07; lamp.style.transform = `translate(${x}px,${y}px)`; if (Math.abs(tx-x)+Math.abs(ty-y) > .5) requestAnimationFrame(tick); else run = false; };
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; if (!run) { run = true; requestAnimationFrame(tick); } }, {passive:true});
}

/* un clic sur un résultat ou une planche mène au terme précis dans sa page de domaine */
document.addEventListener("click", ev => {
  const a = ev.target.closest("a[data-term]"); if (!a) return;
  pendingTerm = a.dataset.term; q.value = "";
  if (location.hash === a.getAttribute("href")) { ev.preventDefault(); route(); }
});
document.querySelectorAll(".top a, .rail a").forEach(a => a.addEventListener("click", () => { q.value = ""; if (location.hash === a.getAttribute("href")) route(); }));
q.addEventListener("input", route);
window.addEventListener("hashchange", route);
route();
