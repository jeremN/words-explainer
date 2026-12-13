import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
/* un tour du couloir : A et B du même côté (y), flèches depuis le côté précédent */
const corridor=(x,y,from)=>L(x,30,x+120,30,"","")+L(x,100,x+120,100,"","")
  +[40,80].map((d,i)=>(from?L(x+d,from,x+d,y>from?y-14:y+14,"a","a"):"")+C(x+d,y,10)+T(x+d,y+4,"AB"[i])).join("");
/* valeurs représentables : l'écart double à chaque palier */
const TICKS=(()=>{const o=[];let x=60;for(const [n,s] of [[8,4],[8,8],[8,16],[6,32]])for(let i=0;i<n;i++){o.push(x);x+=s}o.push(x);return o})();
const tx=(x,y,w,c)=>box(x,y,40,24,w,c);
export default {
"livelock": [142,
  L(166,65,194,65)+L(326,65,354,65)+corridor(40,48)+corridor(200,82,52)+corridor(360,48,78)
  +T(260,128,"chacun change de côté, aucun ne passe","ta"),
  `Deux personnes face à face dans un couloir : chacune s'écarte, du même côté que l'autre, encore et encore. Tout le monde bouge, personne n'avance.`],
"starvation": [146,
  [[32,110,230],[32,300,410],[46,190,330],[46,390,490],[60,140,260],[60,340,450]].map(([y,a,b])=>L(a,y,b,y,"w3","")).join("")
  +L(140,100,490,100,"a d","")+C(140,100,5,"af")
  +T(20,50,"lecteurs","","start")+T(20,104,"écrivain","ta","start")
  +T(300,82,"toujours au moins un lecteur","tm")
  +T(140,122,"demande","ta")+T(340,122,"attend toujours son tour","ta")+T(490,142,"temps →","tm","end"),
  `Les lecteurs se relaient sans interruption : le système travaille, mais l'écrivain, qui a besoin d'être seul, n'entre jamais.`],
"serializability": [146,
  [1,2,1,2,2,1].map((t,i)=>tx(150+46*i,24,"T"+t,t===2?"a":"")).join("")
  +[1,1,1,2,2,2].map((t,i)=>tx(150+46*i,92,"T"+t,t===2?"a":"")).join("")
  +T(20,40,"entrelacé","","start")+T(20,108,"une par une","","start")+T(285,74,"= même résultat","ta")
  +T(285,138,"chaque case : une opération d'une transaction","tm"),
  `Les opérations de deux transactions s'entrelacent, mais le résultat est celui qu'aurait donné une exécution l'une après l'autre.`],
"atomicity": [140,
  L(170,44,370,44,"","")+L(170,96,370,96,"lm","")
  +[170,270,370].map((x,i)=>C(x,44,9,"f")+T(x,22,"étape "+(i+1),"tm")).join("")
  +C(170,96,9,"n d")+L(262,88,278,104,"a w3","")+L(262,104,278,88,"a w3","")+C(370,96,9,"n d lm")
  +T(20,48,"tout","","start")+T(20,100,"ou rien","ta","start")
  +T(170,124,"annulée","tm")+T(270,124,"échec","ta")+T(370,124,"jamais faite","tm"),
  `Soit les trois étapes aboutissent, soit aucune ne laisse de trace : si la deuxième échoue, la première est défaite.`],
"large-world coordinates / origin rebasing": [136,
  L(60,70,490,70,"","")+TICKS.map(x=>L(x,62,x,78,"","")).join("")
  +C(430,70,5,"af")+L(428,52,416,52,"a","a")+L(432,52,444,52,"a","a")
  +T(60,98,"origine","tm","start")+T(60,46,"près : pas fin","tm","start")
  +T(490,34,"loin : l'objet saute d'un cran à l'autre","ta","end")
  +T(490,124,"distance à l'origine →","tm","end"),
  `Chaque trait est une position qu'un flottant peut représenter. L'écart entre deux positions grandit avec la distance : loin de zéro, un objet ne peut plus bouger que par à-coups. Écarts illustratifs.`],
"property-based testing": [120,
  seq(24,i=>C(60+17*i,34,4,i===5?"af":"n"))+L(145,42,145,62,"a","a")
  +R(60,66,200,16,"hs")+L(264,74,286,74)+R(290,66,90,16,"hs")+L(384,74,406,74)+R(410,66,24,16,"hs")
  +T(60,18,"cas générés","tm","start")+T(160,104,"contre-exemple trouvé","tm")+T(335,104,"réduit","tm")+T(422,104,"le plus simple","ta"),
  `L'outil génère de nombreux cas ; quand l'un viole la propriété, il le rétrécit jusqu'au plus petit exemple qui échoue encore.`],
"golden / snapshot tests": [142,
  R(80,24,150,84)+R(290,24,150,84)+R(296,66,138,16,"as")
  +[110,80,120,60].map((w,i)=>L(92,42+16*i,92+w,42+16*i,"","")+(i===2?L(302,74,372,74,"a w3",""):L(302,42+16*i,302+w,42+16*i,"",""))).join("")
  +T(260,70,"≠","ta")+T(155,128,"référence enregistrée","tm")+T(365,128,"sortie : une ligne diffère","ta"),
  `La sortie du programme est comparée ligne à ligne à une référence enregistrée. Le test échoue à la moindre différence, qu'il faut alors approuver à la main.`],
"regression gates": [150,
  AX(70,120,490,20)+L(70,56,480,56,"a d","")
  +P("M110 92 L160 90 L210 93 L260 89 L310 91 L360 90 L410 36","","")
  +[92,90,93,89,91,90].map((y,i)=>C(110+50*i,y,5,"n")).join("")+C(410,36,6,"af")
  +T(76,30,"temps de frame","tm","start")+T(480,74,"seuil","ta","end")+T(398,34,"fusion bloquée","ta","end")
  +T(490,140,"commits →","tm","end"),
  `La mesure est relevée à chaque commit. Celui qui la fait passer au-dessus du seuil est refusé automatiquement. Valeurs illustratives.`],
};
