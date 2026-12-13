import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const wave=(ph,amp,y0)=>"M"+Array.from({length:45},(_,i)=>{const x=60+i*9.5;return `${x} ${(y0-amp*Math.sin((x-60)/140*2*Math.PI-ph)).toFixed(1)}`}).join(" L");
const rungs=(x0,x1,ya,yb)=>{let o="";for(let x=x0;x<=x1;x+=14)o+=L(x,ya,x,yb,"lm","");return o};
const spike=x=>` L${x} 110 L${x+5} 40 L${x+11} 118 L${x+18} 110`;
export default {
"homéostasie":[156,
  R(60,50,420,60,"as")+AX(60,134,490,24)+L(60,80,480,80,"d lm","")
  +P("M60 80 H120 C140 80 150 58 170 58 C200 58 210 80 240 80 H290 C310 80 320 102 340 102 C370 102 380 80 410 80 H480","w3","")
  +L(236,54,236,72,"a w3","a")+L(400,108,400,90,"a w3","a")
  +T(70,70,"consigne","tm","start")+T(170,44,"écart","tm")+T(246,68,"correction","ta","start")
  +T(340,126,"écart","tm")+T(412,104,"correction","ta","start")+T(480,42,"plage étroite","tm","end")+T(490,152,"temps","tm","end"),
  `Dès que la grandeur s'écarte de sa consigne, une réponse la ramène en sens inverse : la rétroaction négative la maintient dans une plage étroite.`],
"réplication de l'adn":[150,
  rungs(36,190,70,82)+rungs(276,486,40,52)+rungs(276,486,100,112)
  +P("M30 70 H200 C230 70 235 40 265 40 H490","w3","")+P("M30 82 H200 C230 82 235 112 265 112 H490","w3","")
  +L(272,52,490,52,"a w3","")+L(272,100,490,100,"a w3","")
  +T(110,106,"ADN de départ","tm")+T(380,28,"brin ancien","tm")+T(380,80,"brins nouveaux","ta")+T(380,132,"brin ancien","tm"),
  `La double hélice s'ouvre et chaque brin sert de modèle : chacune des deux molécules obtenues réunit un brin ancien et un brin neuf.`],
"cycles proie-prédateur":[156,
  AX(50,130,490,40)+L(95,58,95,130,"d lm","")+L(130,76,130,130,"a d","")
  +P(wave(0,30,88),"w3","")+P(wave(Math.PI/2,20,96),"a w3","")
  +T(58,34,"effectifs","tm","start")+L(170,26,194,26,"w3","")+T(200,30,"proies","","start")+L(290,26,314,26,"a w3","")+T(320,30,"prédateurs","ta","start")
  +T(112,148,"décalage","ta")+T(490,148,"temps","tm","end"),
  `Courbes schématiques : les prédateurs suivent les proies avec un temps de retard, et les deux effectifs oscillent sans fin.`],
"mémoire immunitaire":[170,
  AX(50,130,490,30)+L(90,152,90,134)+L(270,152,270,134)
  +P("M50 126 H96 C130 126 145 98 165 98 C190 98 200 122 235 122 H270","w3","")
  +P("M270 122 C285 122 293 44 310 44 C333 44 350 100 400 104 H480","a w3","")
  +T(60,44,"réponse","tm","start")+T(165,86,"lente, faible","tm")+T(346,46,"plus rapide,","ta","start")+T(346,62,"plus forte","ta","start")
  +T(90,166,"1er contact")+T(270,166,"2e contact")+T(490,166,"temps","tm","end"),
  `Au second contact avec le même microbe, les cellules mémoire font démarrer la réponse plus tôt et la portent plus haut. Courbe schématique.`],
"potentiel d'action":[166,
  AX(50,140,490,24)+L(50,92,480,92,"d lm","")+L(190,40,420,40,"a d","")
  +P("M50 110 H88 Q98 90 108 110"+spike(196)+spike(320)+spike(350)+spike(380)+" H480","w3","")
  +T(58,36,"tension","tm","start")+T(476,86,"seuil","tm","end")+T(305,30,"même amplitude","ta")
  +T(98,158,"trop faible","tm")+T(205,158,"seuil franchi","tm")+T(380,158,"plus fort : plus fréquent","tm"),
  `Sous le seuil, rien ne part. Au-dessus, chaque impulsion a la même taille : une stimulation plus forte en déclenche simplement davantage.`],
"osmose":[146,
  R(110,30,300,90,"n")+L(260,30,260,120,"d","")+L(212,75,304,75,"a w3","a")
  +[[140,50],[175,100],[200,50]].map(([x,y])=>C(x,y,3,"f")).join("")
  +[[325,45],[350,52],[376,44],[398,54],[335,100],[360,106],[386,98],[398,80],[345,64],[372,84],[330,86],[392,110]].map(([x,y])=>C(x,y,3,"f")).join("")
  +T(232,68,"eau","ta")+T(185,22,"peu concentré","tm")+T(335,22,"très concentré","tm")+T(260,138,"membrane","tm"),
  `La membrane retient les substances dissoutes (points) mais laisse passer l'eau, qui va vers le côté le plus concentré.`],
};
