import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const PROFIL="M70 90 H150 C200 90 210 36 250 36 C290 36 300 120 350 120 H440";
const dots=(pts,hi)=>pts.map(([x,y],i)=>C(x,y,7,i===hi?"hs":"n")).join("");
const SOL=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++)SOL.push([77.5+15*i,102-15*j]);
const LIQ=[[209,102],[223,102],[237,102],[251,102],[265,102],[279,102],[293,102],[307,102],[216,90],[230,90],[245,89],[259,90],[274,90],[288,89],[302,90],[238,77]];
const GAZ=[[380,40],[452,34],[410,70],[470,84],[376,98],[436,100]];
const CH=[];for(let i=0;i<14;i++)CH.push([196+22*i,r1(52+13*Math.sin(i*0.9))]);
const ring=(r,n,a0)=>Array.from({length:n},(_,i)=>{const a=a0+2*Math.PI*i/n;return [r1(150+r*Math.cos(a)),r1(80+r*Math.sin(a))];});
/* Deuxième série. */
const bcx=i=>74+28*i;
const becher=(x,c="")=>P(`M${x} 30 V120 H${x+120} V30`,c,"")+L(x,48,x+120,48,"lm","");
const SEL=[[104,60],[150,58],[190,64],[120,78],[168,80],[100,98],[140,104],[186,100],[200,84],[130,92],[160,66],[176,112]];
const molec=(cx,s)=>L(cx,76,cx,40,"","")+L(cx,76,cx-44*s,92,"","")+L(cx,76,cx+44*s,66,"d","")
  +PG(`${cx},76 ${cx+20*s},${116} ${cx+32*s},${106}`,"f")
  +C(cx,76,10,"n")
  +[[cx,34,"A"],[cx-48*s,94,"B"],[cx+48*s,64,"D"],[cx+28*s,114,"E"]].map(([x,y,t])=>C(x,y,11,t==="E"?"hs":"n")+T(x,y+4,t,t==="E"?"ta":"")).join("");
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
"liaison chimique": [150,
  C(78,72,24,"s")+C(112,72,24,"s")+C(95,65,3.5,"af")+C(95,79,3.5,"af")
  +C(230,72,22,"n")+C(292,72,22,"n")+T(230,76,"+")+T(292,76,"−")+C(292,56,3.5,"af")
  +P("M238 44 Q261 26 284 44","a","a")
  +[0,1,2].map(i=>[0,1].map(j=>C(393+32*i,58+32*j,10,"n")+T(393+32*i,62+32*j,"+")).join("")).join("")
  +[[376,74],[410,76],[441,72],[474,74],[409,42],[441,106],[380,104],[470,44]].map(([x,y])=>C(x,y,3.5,"af")).join("")
  +T(95,122,"covalente")+T(261,122,"ionique")+T(425,122,"métallique")
  +T(95,140,"électrons partagés","tm")+T(261,140,"électron cédé","tm")+T(425,140,"électrons libres","tm"),
  `Trois façons de tenir des atomes ensemble, selon ce que deviennent les électrons (en orange) : mis en commun, cédés d'un atome à l'autre, ou circulant entre tous les atomes d'un métal.`],
"acides et bases": [112,
  Array.from({length:15},(_,i)=>R(60+28*i,50,28,22,i===7?"hs":"n")+T(bcx(i),65,String(i),i===7?"ta":"tm")).join("")
  +L(bcx(3),42,bcx(2),42,"a","a")
  +T(60,24,"acide","","start")+T(270,24,"neutre","ta")+T(480,24,"basique","","end")
  +T(168,38,"acidité × 10","ta","start")
  +T(60,96,"vinaigre, citron","tm","start")+T(480,96,"soude, bicarbonate","tm","end")+T(270,96,"pH","tm"),
  `L'échelle de pH à 25 °C : acide en dessous de 7, basique au-dessus. Chaque unité de pH en moins correspond à une acidité dix fois plus forte.`],
"oxydoréduction": [160,
  P("M196 98 V60 H324 V98","lm","")
  +becher(100)+becher(300)
  +P("M157 42 V26 H363 V42","a w3","")+L(228,38,292,38,"a","a")
  +R(150,42,14,72,"n")+R(356,42,14,72,"n")
  +T(260,16,"électrons","ta")+T(260,76,"pont salin","tm")
  +T(160,146,"oxydation : perd des électrons")+T(378,146,"réduction : en gagne"),
  `Principe d'une pile : les deux demi-réactions sont séparées, et les électrons perdus d'un côté rejoignent l'autre en passant par le fil. Ce passage est un courant électrique.`],
"tendances périodiques": [150,
  PG("152,30 164,30 164,42 176,42 176,66 296,66 296,42 356,42 356,30 368,30 368,114 152,114","n")
  +L(156,22,364,22,"a","a")+L(380,110,380,34,"a","a")
  +L(364,126,156,126)+L(140,34,140,110)
  +T(260,14,"plus électronégatifs","ta")+T(260,144,"atomes plus gros","tm")
  +T(260,94,"tableau périodique","tm"),
  `Tendance générale dans le tableau périodique : les atomes grossissent vers la gauche et vers le bas, l'électronégativité augmente vers la droite et vers le haut.`],
"qui se ressemble s'assemble": [150,
  R(311,48,118,26,"as")+becher(90)+becher(310)+L(310,74,430,74,"a","")
  +SEL.map(([x,y])=>C(x,y,2.5,"f")).join("")
  +T(370,65,"huile","ta")+T(370,102,"eau","tm")
  +T(150,142,"sel dans l'eau : dissous")+T(370,142,"huile et eau : séparées"),
  `Le sel, ionique, se disperse dans l'eau, qui est polaire. L'huile, apolaire, ne s'y mélange pas et forme une couche à part.`],
"chiralité": [152,
  L(260,26,260,128,"d lm","")+molec(170,1)+molec(350,-1)
  +T(260,18,"miroir","tm")+T(260,148,"mêmes atomes, formes non superposables","ta"),
  `Un atome central et quatre groupes différents (E pointe vers l'avant, D vers l'arrière) : la molécule et son image dans un miroir ne se superposent pas, comme une main droite et une main gauche.`],
};
