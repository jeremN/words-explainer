import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const pan=(ox,n)=>R(ox,30,140,90,"n")+L(ox+70,30,ox+70,120,"d","")
  +(n===1?L(ox+10,75,ox+130,75,"w3",""):n===2?P(`M${ox+10} 55 C ${ox+50} 55 ${ox+62} 62 ${ox+70} 75 S ${ox+90} 95 ${ox+130} 95`,"a w3","")
    :L(ox+10,55,ox+70,55,"w3","")+L(ox+70,95,ox+130,95,"w3",""))
  +(n<3?L(ox+24,112,ox+24,92)+L(ox+116,38,ox+116,58):"");
const earth=x=>C(x,80,24,"n")+L(x-22,70.5,x+22,89.5,"lm","")+L(x-13.5,111,x+13.5,49,"a w3","")+T(x+24,48,"N","ta");
const vol=(x,h,c)=>PG(`${x-h*0.66},80 ${x},${80-h} ${x+h*0.66},80`,c);
export default {
"tectonique des plaques":[150,
  L(150,116,150,82,"a w3","a")+L(138,44,98,44)+L(162,44,202,44)+L(352,106,380,127)+L(476,48,436,48)
  +R(20,62,122,12,"n")+PG("158,62 340,62 430,128 412,138 325,74 158,74","n")+PG("340,62 500,62 500,76 359,76","n")
  +T(150,28,"dorsale","ta")+T(150,134,"plancher neuf","ta")+T(268,112,"manteau déformable","tm")+T(432,34,"une plaque plonge"),
  `En coupe : les plaques s'écartent à la dorsale, où monte du plancher neuf, et se rapprochent ailleurs, où l'une plonge sous l'autre.`],
"séismes et rebond élastique":[150,
  pan(30,1)+pan(190,2)+pan(350,3)
  +T(100,20,"faille","tm")+T(100,140,"1. bloquée")+T(260,140,"2. déformation","ta")+T(420,140,"3. rupture"),
  `Vue de dessus d'un repère tracé en travers d'une faille. Les blocs avancent, la faille reste bloquée et la roche se tord ; puis tout glisse d'un coup.`],
"effet de serre":[160,
  R(20,44,480,26,"as")+L(20,130,500,130,"w3","")
  +L(60,14,130,126)+L(232,128,232,74,"a w3","a")+L(232,44,232,16,"a d","a")+L(340,70,340,126,"a w3","a")
  +T(92,34,"lumière du Soleil","","start")+T(490,61,"gaz à effet de serre","ta","end")
  +T(244,24,"une part s'échappe","tm","start")+T(244,106,"infrarouge","ta","start")+T(356,106,"renvoyé vers le sol","ta","start")
  +T(20,150,"surface","tm","start"),
  `La lumière du Soleil traverse l'atmosphère. La surface réémet de l'infrarouge, dont certains gaz absorbent une partie : la surface en est réchauffée.`],
"saisons et inclinaison de l'axe terrestre":[160,
  L(124,80,232,80,"lm","")+L(396,80,288,80,"lm","")+C(260,80,24,"n")+T(260,84,"Soleil")+earth(90)+earth(430)
  +T(90,24,"juin")+T(430,24,"décembre")+T(90,138,"été au nord","ta")+T(430,138,"hiver au nord","tm")
  +T(260,138,"axe penché de 23,4°","ta"),
  `L'axe garde la même inclinaison toute l'année. En juin l'hémisphère nord penche vers le Soleil, en décembre il s'en détourne. Distances non à l'échelle.`],
"volcanisme de point chaud":[150,
  L(380,142,380,98,"a w3","a")+L(300,114,200,114)+R(20,80,480,14,"n")
  +vol(80,10,"n")+vol(150,16,"n")+vol(220,22,"n")+vol(295,28,"n")+vol(380,36,"hs")
  +T(380,34,"actif","ta")+T(396,126,"source fixe","ta","start")+T(250,134,"la plaque avance","tm")
  +T(80,56,"le plus ancien","tm")+T(250,40,"éteints","tm"),
  `La plaque glisse au-dessus d'une source de magma à peu près fixe : chaque volcan s'éteint en s'éloignant, et une chaîne alignée se forme.`],
"circulation thermohaline":[158,
  R(20,40,480,92,"n")+L(90,56,420,56)+L(444,60,444,112,"a w3","a")+L(420,120,90,120)+L(70,114,70,64)
  +T(20,30,"surface","tm","start")+T(500,30,"région polaire","tm","end")+T(20,148,"fond","tm","start")
  +T(255,74,"courant de surface")+T(424,92,"plus froide, plus salée : plonge","ta","end")+T(255,110,"courant profond, lent")+T(84,92,"remonte","tm","start"),
  `Coupe schématique de l'océan : près des pôles, l'eau devenue plus dense plonge, circule lentement au fond, puis remonte ailleurs et revient en surface.`],
};
