import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const rng=s=>()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
const sphere=(cx,a)=>{const r=a*Math.PI/180,lx=cx-48*Math.cos(r),ly=64-48*Math.sin(r);
  return C(cx,64,30)+`<path class="f" transform="rotate(${a} ${cx} 64)" d="M${cx} 34 A30 30 0 0 1 ${cx} 94 A13 30 0 0 0 ${cx} 34z"/>`+C(lx.toFixed(1),ly.toFixed(1),5,"af")};
const scene=(x,sx,sy)=>R(x,24,120,80)+L(x,84,x+120,84,"","")+R(x+24,58,36,26)+PG(`${x+20},58 ${x+42},42 ${x+64},58`,"n")+(sx?C(x+sx,24+sy,9):"");
const deaths=(()=>{const r=rng(9);let o="";for(let i=0;i<16;i++){const a=r()*6.28,d=r()*20;o+=C((300+d*Math.cos(a)).toFixed(1),(80+d*Math.sin(a)).toFixed(1),2,"f")}
  for(const [x,y] of [[210,60],[240,100],[400,60],[430,104],[360,112],[180,96]])o+=C(x,y,2,"f");return o})();
const GL=[(x,y)=>C(x,y,6),(x,y)=>R(x-6,y-6,12,12),(x,y)=>PG(`${x-7},${y+6} ${x},${y-7} ${x+7},${y+6}`,"n")];
export default {
"kill switches / feature flags": [140,
  L(154,90,250,90,"","")+L(300,90,380,90,"d","")+P("M154 36 H272 V68","a d","a")
  +L(250,90,294,66,"a w3","")+C(250,90,4,"f")+C(300,90,4,"f")
  +box(20,22,134,28,"réglage serveur","a")+box(20,76,134,28,"jeu en production")
  +R(380,76,120,28,"s d",4)+T(440,94,"fonctionnalité","tm")
  +T(213,28,"à distance","tm")+T(340,126,"coupée, sans publier de correctif","ta"),
  `Un réglage côté serveur ouvre l'interrupteur : la fonctionnalité est coupée chez tous les joueurs, sans nouvelle version du jeu.`],
"look development": [140,
  sphere(140,0)+sphere(270,90)+sphere(400,180)
  +T(80,44,"lumière","ta")+T(270,126,"le même matériau sous trois éclairages","tm"),
  `On juge une apparence en la regardant sous plusieurs éclairages de référence : un matériau bien réglé reste crédible dans chacun.`],
"telemetry / heatmaps": [154,
  PG("60,30 250,22 330,46 460,34 470,120 300,134 200,112 70,128","n")
  +C(300,80,32,"as")+C(300,80,16,"hs")+deaths+R(76,50,110,44,"s d lm")
  +T(131,76,"jamais visité","tm")+T(344,84,"morts en série","ta","start")
  +T(260,150,"un point par mort de joueur, sur la carte du niveau","tm"),
  `Les événements de toutes les parties sont projetés sur la carte : les amas montrent où les joueurs meurent, les vides où ils ne vont jamais.`],
"crash reporting": [150,
  [[50,40,0],[90,30,1],[130,52,0],[170,36,2],[60,76,1],[104,70,0],[148,88,0],[186,70,1],[44,108,0],[84,104,2],[124,112,1],[170,110,0]].map(([x,y,g])=>GL[g](x,y)).join("")
  +L(214,72,274,72,"a","a")
  +[6,4,2].map((n,r)=>GL[r](300,42+30*r)+Array.from({length:n},(_,i)=>R(320+18*i,35+30*r,14,14,"hs")).join("")+T(328+18*n,46+30*r,"× "+n,"tm","start")).join("")
  +T(115,142,"un rapport par plantage","tm")+T(385,142,"rapports identiques regroupés","ta"),
  `Chaque plantage envoie un rapport. Ceux qui ont la même cause sont rangés ensemble : on voit quels défauts reviennent le plus. Nombres illustratifs.`],
"visual regression testing": [136,
  scene(40,92,20)+scene(200,78,28)+R(360,24,120,80)+C(452,44,9,"hs")+C(438,52,9,"hs")
  +L(326,64,354,64,"a","a")+T(180,68,"vs","tm")
  +T(100,124,"référence","tm")+T(260,124,"capture","tm")+T(420,124,"écart signalé","ta"),
  `La capture du jour est comparée à l'image de référence, pixel par pixel. Seul ce qui a changé ressort : ici, le disque s'est déplacé.`],
};
