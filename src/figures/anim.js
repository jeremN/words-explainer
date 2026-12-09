/* Planches animées (SMIL). Quand un terme figure ici, cette version remplace le schéma fixe sur les pages
   de domaine et dans la galerie ; le schéma fixe reste utilisé pour les vignettes.
   Chaque entrée : h (hauteur), dur (durée d'un cycle, en secondes), still (instant montré si les animations
   sont coupées), body (SVG), lire (ce qu'on voit, dans l'ordre), legende ([forme, nom, sens]). */
import { T, L, P, C } from "./base.js";

const rep = (d) => `dur="${d}s" repeatCount="indefinite"`;
/* apparaît à la fraction t du cycle, puis reste */
const appear = (el, t, d) => el.replace(/\/>$/, `><animate attributeName="opacity" calcMode="discrete" values="0;1" keyTimes="0;${Math.max(0.001, t).toFixed(3)}" ${rep(d)}/></line>`);
const tick = (x, y, c = "") => `<line class="s ${c}" x1="${x}" y1="${y - 10}" x2="${x}" y2="${y + 10}"/>`;
/* tête de lecture verticale qui balaie de x1 à x2 */
const playhead = (x1, x2, y1, y2, d) => `<g><line class="s a" x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2}"/><animateTransform attributeName="transform" type="translate" values="0 0;${x2 - x1} 0" ${rep(d)}/></g>`;
const move = (path, d, extra = "") => `<animateMotion path="${path}" ${rep(d)} ${extra}/>`;
const timeline = (rows, x1, x2, d) => rows.map(([y, xs, c]) => xs.map((x) => appear(tick(x, y, c), (x - x1) / (x2 - x1), d)).join("")).join("");

export const ANIM = {
"coyote time": { h: 132, dur: 4, still: 2.3,
  body: `<rect class="as" x="240" y="16" width="110" height="78"/><rect class="f" x="20" y="84" width="220" height="10"/>`
    + L(240, 8, 240, 108, "d", "") + P("M240 74 C262 74 276 96 284 122", "d lm", "")
    + T(295, 32, "coyote time", "ta") + T(295, 47, "saut accepté", "ta") + T(130, 112, "plateforme", "tm") + T(240, 126, "bord", "tm") + T(296, 126, "sans tolérance : chute", "tm", "start")
    + `<circle class="s a" cx="310" cy="74" r="15" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.53;.56;.72;1" ${rep(4)}/></circle>`
    + `<circle class="n" r="9" cy="74">${move("M60 0 H310 q40 -75 95 -40", 4, 'calcMode="linear" keyPoints="0;.7;1;1" keyTimes="0;.55;.85;1"')}</circle>`,
  lire: "Le personnage court, dépasse le bord et continue dans le vide. L'appui sur saut arrive en retard, pendant qu'il est encore dans la zone orangée : le saut part quand même. Sans cette zone, il suivrait la courbe pointillée et tomberait.",
  legende: [["zone", "Zone orangée", "la fenêtre de tolérance après le bord"], ["anneau", "Anneau orange", "l'instant où le joueur appuie"], ["pointille", "Pointillé", "ce qui se passerait sans tolérance"], ["epais", "Trait épais", "la plateforme"]] },

"jump buffering": { h: 120, dur: 4, still: 1.8,
  body: `<rect class="as" x="180" y="24" width="80" height="66"/>` + L(20, 90, 500, 90, "", "") + P("M60 20 Q200 20 260 90", "d", "") + P("M260 90 Q330 0 400 90", "a", "a")
    + T(90, 14, "chute", "tm") + T(220, 112, "tampon : 8 frames", "ta") + T(410, 60, "saut déclenché", "", "start")
    + `<g opacity="0">${C(215, 60, 12, "s a")}${T(215, 40, "appui", "ta")}<animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;.4;.56" ${rep(4)}/></g>`
    + `<circle class="n" r="7">${move("M60 20 Q200 20 260 90 Q330 0 400 90", 4, 'calcMode="linear" keyPoints="0;.5;1;1" keyTimes="0;.5;.9;1"')}</circle>`,
  lire: "Le personnage retombe. Le joueur appuie sur saut un peu avant de toucher le sol, dans la zone orangée. Le jeu garde l'appui en mémoire et déclenche le saut à l'atterrissage, sans que le joueur ait à réappuyer.",
  legende: [["zone", "Zone orangée", "les dernières frames avant le sol, où un appui est mémorisé"], ["anneau", "Anneau orange", "l'appui, arrivé trop tôt"], ["accent", "Courbe orange", "le saut, déclenché à l'atterrissage"]] },

"hitstop": { h: 140, dur: 5, still: 2.6,
  body: Array.from({ length: 12 }, (_, i) => `<rect class="${i === 4 ? "f" : i > 4 && i < 9 ? "hs" : "n"}" x="${20 + 38 * i}" y="40" width="34" height="34"/>`).join("")
    + T(94, 30, "élan", "tm") + T(284, 30, "hitstop : jeu figé", "ta") + T(417, 30, "reprise", "tm") + T(189, 92, "impact frame")
    + L(20, 112, 472, 112, "lm", "") + T(20, 132, "état du jeu", "tm", "start") + T(472, 132, "temps →", "tm", "end")
    + `<circle class="af" r="6" cy="112"><animate attributeName="cx" values="30;189;189;300" keyTimes="0;.374;.757;1" ${rep(5)}/></circle>`
    + playhead(20, 472, 34, 80, 5),
  lire: "Le trait orange est le temps qui passe, toujours à la même vitesse. Le point, en dessous, est l'état du jeu. Au moment de l'impact, le point s'arrête pendant quatre images alors que le temps continue, puis il repart.",
  legende: [["cases", "Cases", "les images successives affichées à l'écran"], ["plein", "Case pleine", "l'image de l'impact"], ["zone", "Cases orangées", "les images où le jeu est figé"], ["point", "Point orange", "l'état du jeu, qui s'arrête puis repart"]] },

"debounce / throttle": { h: 152, dur: 6, still: 5.9,
  body: [40, 80, 120].map((y) => L(110, y, 500, y, "lm", "")).join("")
    + timeline([[40, [120, 135, 150, 165, 180, 195, 210, 300, 315, 330, 345, 430, 445], ""], [80, [240, 375, 475], "a w3"], [120, [120, 180, 300, 430], "a w3"]], 110, 500, 6)
    + T(20, 44, "événements", "", "start") + T(20, 84, "debounce", "ta", "start") + T(20, 124, "throttle", "ta", "start") + T(500, 148, "temps →", "tm", "end")
    + playhead(110, 500, 24, 136, 6),
  lire: "En haut, les événements arrivent par rafales. Le debounce attend que la rafale se taise, puis réagit une seule fois. Le throttle réagit tout de suite, puis au plus une fois par intervalle tant que la rafale dure.",
  legende: [["trait", "Traits fins", "les événements bruts (frappes, défilement)"], ["accent", "Traits orange", "les moments où le code réagit vraiment"]] },

"client-side prediction": { h: 150, dur: 5, still: 4,
  body: T(20, 44, "Client", "", "start") + T(20, 114, "Serveur", "", "start") + L(110, 40, 500, 40, "lm", "") + L(110, 110, 500, 110, "lm", "")
    + `<line class="s a w" x1="140" y1="40" x2="140" y2="40"><animate attributeName="x2" values="140;330;330" keyTimes="0;.6;1" ${rep(5)}/></line>`
    + appear(`<line class="s w3" x1="330" y1="40" x2="500" y2="40"/>`, 0.6, 5)
    + C(140, 40, 5, "f") + T(150, 24, "appliquée tout de suite", "ta", "start") + T(160, 90, "entrée n° 12", "tm", "end") + T(300, 90, "état officiel", "tm", "start") + C(230, 110, 5, "f")
    + L(140, 46, 222, 104, "lm", "") + L(238, 104, 326, 48, "lm", "")
    + `<g opacity="0">${C(330, 40, 6, "af")}${T(340, 24, "réconciliation", "ta", "start")}<animate attributeName="opacity" calcMode="discrete" values="0;1" keyTimes="0;.6" ${rep(5)}/></g>`
    + `<circle class="f" r="4">${move("M140 46 L230 110 L330 46", 5, 'calcMode="linear" keyPoints="0;.5;1;1" keyTimes="0;.3;.6;1"')}</circle>`,
  lire: "Le client applique son entrée tout de suite : le trait orange avance sans attendre. Pendant ce temps, l'entrée descend vers le serveur, puis l'état officiel remonte. À son arrivée, le client se recale dessus et continue.",
  legende: [["accent", "Trait orange", "ce que le client affiche avant toute confirmation"], ["point", "Point qui voyage", "l'entrée à l'aller, l'état officiel au retour"], ["plein", "Point orange", "l'instant où le client se recale"]] },

"entity interpolation": { h: 140, dur: 6, still: 5,
  body: L(40, 90, 500, 90) + [100, 220, 340, 460].map((x, i) => tick(x, 90) + T(x, 118, "snap " + (i + 1), "tm")).join("")
    + `<g>${L(460, 50, 460, 80, "d", "")}${T(460, 40, "maintenant", "tm")}${L(300, 50, 300, 90, "a", "")}${C(300, 90, 5, "af")}${T(300, 40, "affichage", "ta")}${L(300, 68, 460, 68, "d", "")}${T(380, 62, "retard voulu", "ta")}<animateTransform attributeName="transform" type="translate" values="-200 0;20 0" ${rep(6)}/></g>`,
  lire: "Les instantanés du serveur arrivent à intervalles réguliers. Le client n'affiche pas le présent : il affiche un instant légèrement passé, pour avoir toujours un instantané de chaque côté et glisser de l'un à l'autre.",
  legende: [["trait", "Graduations", "les instantanés reçus du serveur"], ["pointille", "Pointillé", "le présent, et l'écart gardé volontairement"], ["point", "Point orange", "l'instant réellement affiché"]] },

"fixed timestep": { h: 136, dur: 6, still: 5.9,
  body: L(110, 40, 500, 40, "lm", "") + L(110, 90, 500, 90, "lm", "")
    + timeline([[40, [112, 150, 210, 235, 300, 380, 405, 470], ""], [90, [112, 155, 200, 245, 290, 335, 380, 425, 470], "a w3"]], 110, 500, 6)
    + T(20, 44, "rendu", "", "start") + T(20, 94, "simulation", "ta", "start") + T(300, 126, "pas constants, quel que soit le framerate", "tm")
    + playhead(110, 500, 24, 106, 6),
  lire: "En haut, les images sortent quand elles peuvent, à intervalles irréguliers. En bas, la simulation avance toujours du même pas. Les deux lignes ne sont pas synchronisées, et c'est voulu.",
  legende: [["trait", "Traits fins", "les images rendues, au rythme que la machine permet"], ["accent", "Traits orange", "les pas de simulation, tous de même durée"]] },

"screen shake / trauma": { h: 140, dur: 3.5, still: 1,
  body: L(50, 115, 490, 115) + L(50, 115, 50, 15) + L(70, 115, 70, 30, "d", "") + L(70, 30, 430, 115, "", "") + P("M70 30 Q200 105 430 115", "a", "")
    + T(70, 132, "choc", "tm") + T(480, 30, "trauma (droite)", "", "end") + T(480, 48, "secousse = trauma² (courbe)", "ta", "end") + T(490, 132, "temps", "tm", "end")
    + `<circle class="f" r="5">${move("M70 30 L430 115", 3.5)}</circle><circle class="af" r="5">${move("M70 30 Q200 105 430 115", 3.5)}</circle>`,
  lire: "Au choc, le trauma monte d'un coup, puis redescend en ligne droite. La secousse, elle, suit le carré du trauma : elle retombe très vite au début et s'éteint en douceur, au lieu de trembler longtemps.",
  legende: [["trait", "Droite", "le trauma, qui décroît à vitesse constante"], ["accent", "Courbe orange", "l'amplitude de la secousse réellement appliquée"]] },

"core loop": { h: 150, dur: 8, still: 1,
  body: P("M150 30 A45 45 0 1 1 149 30", "a", "a") + T(150, 72, "boucle") + T(150, 88, "de base") + T(150, 142, "chaque minute", "ta")
    + P("M370 20 A55 55 0 1 1 369 20") + T(370, 72, "boucle") + T(370, 88, "longue") + T(370, 146, "d'une session à l'autre", "tm")
    + L(197, 75, 313, 75, "d") + T(255, 66, "alimente", "tm")
    + `<circle class="af" r="5">${move("M150 30 A45 45 0 1 1 149 30", 2)}</circle><circle class="f" r="5">${move("M370 20 A55 55 0 1 1 369 20", 8)}</circle>`,
  lire: "Le point orange fait plusieurs tours de la petite boucle pendant que l'autre n'en fait qu'un de la grande. Chaque tour de la petite boucle fait un peu avancer la grande.",
  legende: [["accent", "Cercle orange", "ce que le joueur refait sans cesse"], ["trait", "Grand cercle", "la progression sur la durée"], ["pointille", "Pointillé", "ce que la petite boucle rapporte à la grande"]] },

"optimistic ui": { h: 134, dur: 5, still: 4,
  body: T(20, 44, "Interface", "", "start") + T(20, 104, "Serveur", "", "start") + L(110, 40, 500, 40, "lm", "") + L(110, 100, 500, 100, "lm", "")
    + `<line class="s a w" x1="140" y1="40" x2="140" y2="40"><animate attributeName="x2" values="140;500;500" keyTimes="0;.9;1" ${rep(5)}/></line>`
    + C(140, 40, 5, "f") + T(150, 24, "clic : résultat affiché tout de suite", "ta", "start") + L(140, 46, 198, 96, "lm", "") + T(128, 76, "requête", "tm", "end")
    + L(200, 100, 330, 100, "w", "") + T(265, 122, "traitement", "tm") + L(330, 96, 378, 46, "lm", "")
    + T(392, 68, "OK : on garde", "", "start") + T(392, 84, "erreur : rollback", "", "start")
    + `<circle class="f" r="4">${move("M140 46 L200 100 L330 100 L380 46", 5, 'calcMode="linear" keyPoints="0;.28;.74;1;1" keyTimes="0;.2;.6;.8;1"')}</circle>`,
  lire: "Au clic, l'interface montre déjà le résultat : le trait orange part tout de suite. La requête descend au serveur, y est traitée, et la réponse remonte bien après. Si c'est une erreur, l'interface revient en arrière.",
  legende: [["accent", "Trait orange", "le résultat affiché sans attendre"], ["point", "Point qui voyage", "la requête, puis la réponse"], ["epais", "Trait épais", "le temps de traitement côté serveur"]] },

"rollback netcode": { h: 140, dur: 7, still: 4.6,
  body: Array.from({ length: 8 }, (_, i) => `<rect class="${i > 2 && i < 7 ? "hs" : "n"}" x="${40 + 50 * i}" y="60" width="44" height="30"/>`).join("")
    + P("M362 56 V30 H212 V56", "a", "a") + T(287, 22, "retour en arrière", "ta") + T(112, 108, "confirmées", "tm") + T(287, 108, "resimulées", "ta") + T(412, 108, "présent", "tm")
    + L(212, 118, 212, 94) + T(212, 134, "vraie entrée adverse reçue ici", "tm")
    + `<rect class="s a w3" y="57" width="50" height="36" x="37"><animate attributeName="x" calcMode="discrete" values="37;87;137;187;237;287;337;187;237;287;337;387" keyTimes="0;.08;.16;.24;.32;.40;.48;.62;.67;.72;.77;.84" ${rep(7)}/></rect>`,
  lire: "Le cadre orange est l'image en cours de simulation. Il avance en devinant les entrées de l'adversaire. Quand la vraie entrée arrive, il saute en arrière jusqu'à l'image concernée, rejoue les suivantes très vite, puis reprend au présent.",
  legende: [["cases", "Cases", "les images de la partie"], ["zone", "Cases orangées", "les images jouées sur une supposition, puis recalculées"], ["accent", "Cadre orange", "l'image que le jeu est en train de simuler"]] },

"squash and stretch": { h: 130, dur: 2.2, still: 1.1,
  body: L(20, 110, 500, 110, "", "") + T(110, 60, "en chute : étiré", "tm") + T(410, 60, "à l'impact : écrasé", "ta")
    + `<ellipse class="n" cx="260" cy="34" rx="24" ry="24"><animate attributeName="cy" values="34;78;96;78;34" keyTimes="0;.42;.5;.58;1" ${rep(2.2)}/><animate attributeName="rx" values="24;17;36;17;24" keyTimes="0;.42;.5;.58;1" ${rep(2.2)}/><animate attributeName="ry" values="24;32;14;32;24" keyTimes="0;.42;.5;.58;1" ${rep(2.2)}/></ellipse>`,
  lire: "La balle est ronde en haut de sa course. Elle s'allonge quand elle prend de la vitesse, s'aplatit en touchant le sol, puis s'allonge de nouveau en repartant. Son volume a l'air de rester le même.",
  legende: [["trait", "Ellipse", "la balle, dont la forme suit la vitesse"], ["epais", "Trait du bas", "le sol"]] },
};
