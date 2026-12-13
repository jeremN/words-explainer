import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const PROFIL="M70 90 H150 C200 90 210 36 250 36 C290 36 300 120 350 120 H440";
const dots=(pts,hi)=>pts.map(([x,y],i)=>C(x,y,7,i===hi?"hs":"n")).join("");
const SOL=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++)SOL.push([77.5+15*i,102-15*j]);
const LIQ=[[209,102],[223,102],[237,102],[251,102],[265,102],[279,102],[293,102],[307,102],[216,90],[230,90],[245,89],[259,90],[274,90],[288,89],[302,90],[238,77]];
const GAZ=[[380,40],[452,34],[410,70],[470,84],[376,98],[436,100]];
const CH=[];for(let i=0;i<14;i++)CH.push([196+22*i,r1(52+13*Math.sin(i*0.9))]);
const ring=(r,n,a0)=>Array.from({length:n},(_,i)=>{const a=a0+2*Math.PI*i/n;return [r1(150+r*Math.cos(a)),r1(80+r*Math.sin(a))];});
export default {
"énergie d'activation": [166,
  AX(50,145,480,14)
  +L(150,90,266,90,"d lm","")
  +P(PROFIL,"w3","")
  +L(250,88,250,40,"a","a")
  +T(58,24,"énergie","tm","start")+T(266,26,"énergie d'activation","ta")
  +T(110,82,"réactifs","tm")+T(395,112,"produits","tm")+T(480,161,"avancement de la réaction","tm","end"),
  `Même quand les produits ont moins d'énergie que les réactifs, il faut d'abord franchir une barrière : sa hauteur est l'énergie d'activation.`],
"catalyseur": [166,
  AX(50,145,480,14)
  +P(PROFIL,"","")
  +P("M150 90 C200 90 210 66 250 66 C290 66 300 120 350 120","a w3","")
  +T(58,24,"énergie","tm","start")+T(290,32,"sans catalyseur","tm","start")+T(314,62,"avec catalyseur","ta","start")
  +T(110,82,"réactifs","tm")+T(395,112,"produits","tm")+T(480,161,"avancement de la réaction","tm","end"),
  `Le catalyseur ouvre un autre chemin, à la barrière plus basse. Le départ et l'arrivée ne changent pas, seule la vitesse augmente.`],
"équilibre chimique": [162,
  AX(60,140,480,14)
  +P("M60 36 C110 72 180 80 300 80","","")+P("M60 140 C110 95 180 80 300 80","","")
  +L(300,80,470,80,"a w3","")
  +T(130,50,"sens direct","tm","start")+T(130,124,"sens inverse","tm","start")
  +T(385,68,"vitesses égales : équilibre","ta")
  +T(76,22,"vitesse de réaction","tm","start")+T(480,156,"temps","tm","end"),
  `La réaction directe ralentit, la réaction inverse accélère. Quand les deux vitesses se rejoignent, les quantités ne changent plus alors que les deux réactions continuent.`],
"états de la matière": [146,
  [40,200,360].map(x=>R(x,20,120,90,"s")).join("")
  +dots(SOL,5)+dots(LIQ,11)+dots(GAZ,2)
  +T(100,130,"solide","tm")+T(260,130,"liquide","tm")+T(420,130,"gaz","tm"),
  `Les mêmes particules, trois agencements : positions fixes dans le solide, au contact mais mobiles dans le liquide, éloignées et libres dans le gaz.`],
"couches électroniques": [160,
  [24,46,68].map(r=>C(150,80,r,"s")).join("")
  +C(150,80,11,"n")+T(150,84,"Na")
  +ring(24,2,Math.PI/2).map(([x,y])=>C(x,y,4,"f")).join("")
  +ring(46,8,Math.PI/8).map(([x,y])=>C(x,y,4,"f")).join("")
  +C(218,80,5,"af")
  +T(240,84,"électron de valence","ta","start")
  +T(240,40,"sodium : 2, 8 et 1 électrons","tm","start"),
  `Les électrons remplissent des couches successives. Celui de la couche externe, dit de valence, décide du comportement chimique. Les cercles sont une image simplifiée.`],
"polymères": [116,
  P("M"+CH.map(p=>p.join(" ")).join("L"),"","")
  +CH.map(([x,y],i)=>C(x,y,8,i===4?"hs":"n")).join("")
  +C(60,52,8,"hs")+L(84,52,160,52)
  +T(60,86,"monomère","ta")+T(339,96,"polymère : la même unité, enchaînée","tm"),
  `Un polymère est une très grande molécule faite de petites unités semblables, les monomères, accrochées bout à bout.`],
};
