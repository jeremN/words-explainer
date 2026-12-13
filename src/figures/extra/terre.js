import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const pan=(ox,n)=>R(ox,30,140,90,"n")+L(ox+70,30,ox+70,120,"d","")
  +(n===1?L(ox+10,75,ox+130,75,"w3",""):n===2?P(`M${ox+10} 55 C ${ox+50} 55 ${ox+62} 62 ${ox+70} 75 S ${ox+90} 95 ${ox+130} 95`,"a w3","")
    :L(ox+10,55,ox+70,55,"w3","")+L(ox+70,95,ox+130,95,"w3",""))
  +(n<3?L(ox+24,112,ox+24,92)+L(ox+116,38,ox+116,58):"");
const earth=x=>C(x,80,24,"n")+L(x-22,70.5,x+22,89.5,"lm","")+L(x-13.5,111,x+13.5,49,"a w3","")+T(x+24,48,"N","ta");
const vol=(x,h,c)=>PG(`${x-h*0.66},80 ${x},${80-h} ${x+h*0.66},80`,c);
/* Deuxième série. */
const r1t=v=>Math.round(v*10)/10;
const FT=(x0,x1,f,c="")=>{let d="";for(let x=x0;x<=x1+0.01;x+=2)d+=(d?"L":"M")+r1t(x)+" "+r1t(f(x));return P(d,c,"");};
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
"cycle des roches": [160,
  P("M60 66 V30 H188")+P("M330 30 H427 V64")+P("M427 94 V130 H340")+P("M182 130 H60 V96")
  +L(260,44,260,114,"a d","a")
  +box(20,66,80,28,"magma")+box(190,16,140,28,"roche magmatique")+box(354,66,146,28,"roche sédimentaire")+box(182,116,156,28,"roche métamorphique")
  +T(124,22,"refroidit")+T(420,22,"érosion, dépôt")+T(420,150,"enfouie, chauffée")+T(120,150,"fond")
  +T(252,84,"ou directement","ta","end"),
  `Le circuit le plus souvent décrit, mais sans ordre imposé : n'importe quelle roche peut être érodée, transformée en profondeur ou fondue.`],
"cycle de l'eau": [156,
  R(20,120,200,30,"n")+PG("220,150 220,122 290,112 360,100 430,60 470,84 500,90 500,150","n")
  +L(80,116,80,62,"a w3","a")+P("M92 50 Q160 26 262 34","a","a")
  +[286,300,314].map(x=>L(x,58,x-6,88,"d","")).join("")
  +L(352,95,236,114,"a w3","a")+L(400,86,400,128,"a","a")
  +`<path class="n" d="M288 52 H328 A11 11 0 0 0 326 30 A15 15 0 0 0 298 28 A12 12 0 0 0 288 52 Z"/>`
  +T(307,12,"condensation")+T(92,98,"évaporation","ta","start")+T(270,80,"pluie, neige","","end")
  +T(120,140,"océan","tm")+T(226,142,"ruissellement","tm","start")+T(410,122,"infiltration","tm","start"),
  `L'eau s'évapore, se condense en nuages, retombe, puis ruisselle ou s'infiltre avant de rejoindre l'océan. La quantité totale ne change presque pas, seule sa répartition change.`],
"cycle du carbone": [146,
  L(40,42,40,98)+L(160,100,160,44)+L(220,42,220,98)+L(250,100,250,44)+L(352,42,352,98,"d","k")+L(470,100,470,44,"a w3","a")
  +R(20,16,480,26,"n")+T(260,33,"atmosphère")
  +box(20,100,150,28,"plantes, sols")+box(190,100,90,28,"océan")+box(330,100,170,28,"roches, fossiles")
  +T(48,62,"photosynthèse","tm","start")+T(152,86,"respiration","tm","end")+T(258,74,"dissolution","tm","start")
  +T(360,62,"très lent","tm","start")+T(460,86,"combustion","ta","end"),
  `Échanges rapides entre l'air, le vivant et l'océan ; piégeage très lent dans les roches et les combustibles fossiles. Brûler ces combustibles renvoie ce carbone dans l'air en quelques décennies.`],
"altération et érosion": [150,
  L(150,136,500,136,"","")+PG("20,136 20,40 118,40 138,64 150,136","n")
  +L(60,40,72,70,"a","")+L(72,70,62,96,"a","")+L(100,40,108,62,"a","")+L(108,62,128,76,"a","")+L(72,70,96,84,"a","")
  +[[158,131],[168,133],[177,130],[163,124],[186,133]].map(([x,y])=>C(x,y,3,"f")).join("")
  +[[250,130],[310,131],[370,130]].map(([x,y])=>C(x,y,2.5,"f")).join("")
  +L(204,116,412,116,"a w3","a")
  +PG("420,136 440,124 500,124 500,136","n")+L(432,130,500,130,"lm","")
  +T(70,26,"altération","ta")+T(308,104,"érosion : transport","ta")+T(466,112,"dépôt","tm")
  +T(170,108,"débris","tm"),
  `L'altération défait la roche sur place, par fissures et fragments. L'érosion emporte ensuite les débris, que l'eau, le vent ou la glace déposent plus loin en sédiments.`],
"force de coriolis": [160,
  C(260,80,60,"n")+L(200,80,320,80,"d lm","")
  +L(240,72,240,30,"d","")+L(240,88,240,130,"d","")
  +P("M240 72 Q240 44 268 34","a","a")+P("M240 88 Q240 116 268 126","a","a")
  +P("M236 13 Q260 5 284 13")
  +T(180,50,"hémisphère nord","tm","end")+T(180,116,"hémisphère sud","tm","end")+T(330,84,"équateur","tm","start")
  +T(300,14,"rotation","tm","start")
  +T(336,50,"dévié vers la droite","ta","start")+T(336,116,"dévié vers la gauche","ta","start"),
  `Deux mobiles lancés vers les pôles (pointillés : trajets visés). Celui du nord est dévié vers sa droite, celui du sud vers sa gauche. Déviation exagérée.`],
"glaciations": [154,
  AX(60,134,480,14)
  +FT(60,445,x=>78+28*Math.cos(2*Math.PI*(x-60)/110),"w3")+C(445,50.2,4,"af")
  +T(72,24,"température","tm","start")+T(480,148,"temps","tm","end")
  +T(225,38,"période douce","tm")+T(280,124,"période glaciaire","ta")+T(445,36,"aujourd'hui","tm"),
  `Depuis plus de deux millions d'années, périodes glaciaires et périodes plus douces alternent, au rythme de lentes variations de l'orbite et de l'axe de la Terre. Courbe schématique.`],
"temps profond": [124,
  R(40,48,440,22,"n")+[1,2,3,4,5,6,7,8,9,10,11].map(i=>L(r1t(40+440*i/12),48,r1t(40+440*i/12),70,"lm","")).join("")
  +"JFMAMJJASOND".split("").map((m,i)=>T(r1t(40+440*(i+0.5)/12),63,m,"tm")).join("")
  +L(479,40,479,78,"a w3","")
  +T(40,36,"formation de la Terre","tm","start")+T(40,90,"1er janvier","tm","start")+T(468,90,"31 décembre","tm","end")
  +T(486,112,"l'humanité : le 31 décembre au soir","ta","end"),
  `L'histoire de la Terre, environ 4,5 milliards d'années, ramenée à une seule année : l'humanité n'arrive que le dernier soir.`],
"couche d'ozone": [160,
  R(70,35,410,60,"as")+L(70,140,70,14,"","")+L(70,140,480,140,"w3","")
  +[120,175,230].map((x,i)=>L(x,12,x,58+8*i,"a w3","a")).join("")+L(285,12,285,134,"a d","a")
  +L(64,35,70,35,"","")+L(64,95,70,95,"","")
  +T(60,39,"35 km","tm","end")+T(60,99,"15 km","tm","end")+T(60,144,"sol","tm","end")
  +T(480,26,"ultraviolets du Soleil","tm","end")
  +T(470,60,"couche d'ozone","ta","end")+T(470,78,"la plupart absorbés","ta","end")
  +T(297,122,"une faible part passe","tm","start"),
  `Entre 15 et 35 kilomètres d'altitude environ, l'ozone plus concentré absorbe la plus grande partie des ultraviolets nocifs du Soleil avant qu'ils n'atteignent le sol.`],
};
