import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const tk=(xs,y,c="")=>xs.map(x=>L(x,y-6,x,y+6,c,"")).join("");
export default {
"variable reward": [140,
  [36,76,112].map(y=>L(110,y,490,y,"lm","")).join("")+tk(Array.from({length:20},(_,i)=>110+20*i),36)
  +[170,250,330,410,490].map(x=>C(x,76,6,"f")).join("")+[130,230,250,370,470].map(x=>C(x,112,6,"af")).join("")
  +T(20,40,"actions","tm","start")+T(20,80,"fixe","","start")+T(20,116,"variable","ta","start"),
  `Récompense fixe : elle tombe à intervalle connu. Récompense variable : on ne sait jamais laquelle des actions paiera, et cela motive davantage.`],
"rubber-banding (difficulty)": [124,
  L(40,60,480,60)+P("M120 72 Q260 112 400 72","d","")+L(134,44,196,44,"a","a")+L(386,44,330,44)
  +C(120,60,8,"hs")+C(260,60,8,"n")+C(400,60,8,"n")
  +T(120,28,"dernier : aidé","ta")+T(400,28,"premier : freiné")+T(260,112,"écart resserré","tm"),
  `Le jeu pousse ceux qui sont derrière et retient celui qui est devant : la course reste serrée.`],
"loot gradient": [150,
  AX(60,112,480,22)+[14,26,42,60,80].map((h,i)=>R(84+78*i,112-h,50,h,i===4?"hs":"n")).join("")
  +T(480,132,"risque pris, profondeur →","tm","end")+T(20,16,"valeur du butin","tm","start"),
  `Plus on s'enfonce ou plus l'ennemi est dangereux, meilleur est le butin. Hauteurs illustratives.`],
"points of interest density": [140,
  [34,70,106].map(y=>L(150,y,490,y,"","")).join("")
  +[210,440].map(x=>C(x,34,5,"f")).join("")+[170,230,290,350,410,470].map(x=>C(x,70,5,"af")).join("")
  +Array.from({length:23},(_,i)=>C(158+14.5*i,106,5,"f")).join("")
  +T(20,38,"trop peu : vide","","start")+T(20,74,"bien dosé","ta","start")+T(20,110,"trop : saturé","","start")
  +T(500,132,"distance parcourue →","tm","end"),
  `Le même trajet avec trois densités. Trop peu de points d'intérêt, le monde est vide ; trop, il n'y a plus de voyage.`],
"the 40 second rule": [124,
  L(40,70,480,70)+[80,180,280,380].map(x=>L(x,62,x,78,"","")+C(x,70,5,"af")).join("")
  +T(80,48,"animaux")+T(180,48,"adversaires")+T(280,48,"feu de camp")+T(380,48,"passants")
  +[130,230,330].map(x=>T(x,96,"≈ 40 s","ta")).join("")+T(500,114,"trajet du joueur →","tm","end"),
  `En se déplaçant, le joueur croise quelque chose qui retient son attention toutes les quarante secondes environ.`],
"golden path": [140,
  L(150,76,190,32,"","")+P("M250 76 V120 H310","","")+L(350,76,400,36,"","")
  +L(50,76,460,76,"a w3","")+C(190,32,5,"n")+C(310,120,5,"n")+C(400,36,5,"n")
  +[150,250,350].map(x=>C(x,76,5,"hs")).join("")+C(50,76,7,"af")+C(460,76,7,"af")
  +T(50,104,"début")+T(460,104,"fin")+T(292,64,"chemin principal","ta")+T(202,30,"détours","tm","start"),
  `Le golden path relie le début à la fin ; les détours s'y greffent. C'est lui qu'on teste et qu'on polit en premier.`],
"breadcrumbing": [140,
  P("M60 90 H200 Q300 90 330 50 H470","lm","")+P("M200 90 Q300 96 340 122 H470","lm","")
  +[[110,90],[150,90],[190,90],[245.6,87.5],[282.5,80],[310.6,67.5],[330,50],[370,50],[410,50],[450,50]].map(([x,y])=>C(x,y,4,"af")).join("")
  +C(60,90,7,"f")+T(60,116,"joueur","tm")+T(470,36,"bon chemin","ta","end")+T(470,112,"autre voie","tm","end"),
  `À l'embranchement, une file de petits objets à ramasser tire le joueur du bon côté, sans un mot.`],
"sightlines": [150,
  L(60,75,465,40.4,"a","a")+L(60,75,198,100.5,"","")+L(206,102,322,123.5,"d lm","")
  +R(200,84,90,50,"f")+C(60,75,6,"f")+C(470,40,5,"af")+C(330,125,5,"n")
  +T(60,56,"observateur","tm")+T(290,36,"ligne de vue longue","ta")+T(480,26,"objectif","ta","end")
  +T(245,76,"mur","tm")+T(342,129,"caché","tm","start")+T(120,122,"ligne coupée","tm"),
  `Vue de dessus. Une longue ligne de vue montre l'objectif de loin ; un mur en coupe une autre et cache ce qui est derrière.`],
"economy sink": [140,
  L(50,70,168,70)+L(290,70,372,70,"a","a")+R(170,62,120,38,"as")+R(170,40,120,60,"s")
  +T(108,60,"monnaie créée","tm")+T(230,56,"monnaie")+T(230,86,"en jeu")+T(331,60,"puits","ta")
  +T(382,58,"réparations","","start")+T(382,74,"taxes","","start")+T(382,90,"frais","","start")
  +T(260,128,"sans puits : elle s'accumule, les prix montent","tm"),
  `La monnaie entre en continu ; les puits en retirent. Sans eux, le réservoir ne fait que monter.`],
"one-shot protection": [140,
  L(212,30,212,112,"d","")+`<rect class="f" fill-opacity=".25" x="100" y="36" width="200" height="20"/>`+R(100,36,280,20,"s")
  +R(100,84,6,20,"af")+R(100,84,280,20,"s")+L(300,22,72,22)
  +T(186,14,"coup mortel")+T(20,50,"avant","","start")+T(20,98,"après","","start")
  +T(390,98,"il reste 1 PV","ta","start")+T(212,128,"seuil","tm"),
  `La vie dépassait le seuil : le coup qui aurait dû tuer laisse un point de vie. Seuil illustratif.`],
"invisible tutorial": [140,
  P("M20 100 H120 V80 H150 V100 H300 V136","","")+P("M360 136 V100 H500","","")
  +P("M95 96 Q135 34 175 96","a d","a")+P("M275 96 Q330 34 385 96","d","k")+C(50,91,8,"f")
  +T(135,34,"1. sans danger","ta")+T(330,34,"2. le vrai test")+T(330,128,"vide","tm"),
  `D'abord un obstacle sans risque, où sauter est le seul geste possible. Ensuite seulement, le même saut au-dessus du vide.`],
"collections / completionism": [124,
  Array.from({length:12},(_,i)=>{const x=143+40*(i%6),y=16+40*Math.floor(i/6);return i===9?R(x,y,34,34,"s a d",4)+T(x+17,y+22,"?","ta"):R(x,y,34,34,"n",4)+C(x+17,y+17,8,"f")}).join("")
  +T(260,114,"une case vide appelle à être remplie","tm"),
  `Onze cases remplies, une vide : c'est elle qu'on regarde, et qui fait repartir en exploration.`],
};
