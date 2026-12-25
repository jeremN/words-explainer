import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const E=(x1,y1,x2,y2,c="",m="k",r=11)=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;
  return L(+(x1+ux*r).toFixed(1),+(y1+uy*r).toFixed(1),+(x2-ux*(r+2)).toFixed(1),+(y2-uy*(r+2)).toFixed(1),c,m);};
const GRID=Array.from({length:9},(_,i)=>L(40+26*i,24,40+26*i,128,"lm","")).join("")+Array.from({length:5},(_,j)=>L(40,24+26*j,248,24+26*j,"lm","")).join("");
const ARMOR="M"+Array.from({length:31},(_,i)=>(70+i*12.5)+" "+(125-9500/(100+i*10)).toFixed(1)).join(" L");
export default {
"buffs / status effects": [146,
  L(60,22,60,126,"d lm","")+L(160,22,160,126,"d lm","")
  +R(60,28,100,18,"n")+R(160,28,150,18,"hs")
  +R(60,72,250,12,"n")+R(160,60,150,12,"hs")
  +R(60,98,150,18,"n")
  +L(20,126,470,126,"","")
  +T(60,14,"1re")+T(160,14,"2e application","ta")
  +T(325,41,"durée rallongée","ta","start")+T(325,76,"charge ajoutée","ta","start")+T(325,111,"ignorée","tm","start")
  +T(500,142,"temps","tm","end"),
  `Trois règles d'empilement pour le même effet appliqué deux fois : la durée repart, une charge s'ajoute, ou la seconde application est ignorée.`],
"cooldown / global cooldown (gcd)": [150,
  L(110,22,110,124,"d lm","")+L(200,22,200,124,"d lm","")
  +R(110,26,220,16,"n")+R(200,60,120,16,"n")+R(110,94,50,16,"hs")+R(200,94,50,16,"hs")
  +C(110,34,4,"f")+C(200,68,4,"f")
  +L(20,124,470,124,"","")
  +T(110,16,"A lancé")+T(200,16,"B lancé")
  +T(20,38,"sort A","","start")+T(20,72,"sort B","","start")+T(20,106,"global","ta","start")
  +T(230,38,"recharge de A","tm")+T(265,72,"recharge de B","tm")
  +T(262,106,"commun à tous les sorts","ta","start")
  +T(500,140,"temps","tm","end"),
  `Chaque sort a sa propre recharge, longue. Le cooldown global, court, démarre à chaque lancer et bloque tous les sorts à la fois.`],
"damage pipeline (mitigation, armor, resistances)": [160,
  AX(70,125,470,22)+L(70,77.5,195,77.5,"d lm","")+L(195,77.5,195,125,"d lm","")
  +P(ARMOR,"a w3","")+C(195,77.5,4,"af")
  +T(20,14,"part des dégâts subie","tm","start")+T(62,34,"1","tm","end")+T(62,82,"1/2","tm","end")
  +T(70,142,"0","tm")+T(195,142,"100","tm")+T(445,142,"300","tm")+T(470,156,"armure","tm","end")
  +T(207,62,"100 d'armure : moitié","ta","start"),
  `Réduction par division, dégâts × 100 / (100 + armure) : la part subie baisse de moins en moins vite et n'atteint jamais zéro.`],
"loot table (weighted random)": [112,
  R(40,50,308,26,"n")+R(348,50,110,26,"hs")+R(458,50,22,26,"n")
  +L(405,20,405,48,"a","a")
  +T(405,14,"tirage : 83","ta")+T(194,67,"commun · 70")+T(403,67,"rare · 25","ta")+T(500,42,"épique · 5","tm","end")
  +T(40,94,"0","tm")+T(348,94,"70","tm")+T(458,94,"95","tm")+T(474,94,"100","tm","start"),
  `Chaque entrée occupe une part de la barre proportionnelle à son poids ; le nombre tiré désigne l'entrée où il tombe. Valeurs illustratives.`],
"inventory system (slots, grid, weight)": [150,
  GRID+R(42,26,22,74,"n")+R(68,26,48,74,"n")+R(120,26,22,22,"n")+R(120,52,100,22,"n")+R(42,104,48,22,"n")
  +R(172,78,48,48,"hs")
  +T(275,52,"un objet occupe","tm","start")+T(275,68,"plusieurs cases","tm","start")
  +T(275,106,"2 × 2 : il reste la place","ta","start"),
  `Inventaire en grille : chaque objet a une largeur et une hauteur en cases. Le nouvel objet (en orange) n'entre que s'il existe un rectangle libre à sa taille.`],
"turn scheduling (initiative, energy, time units)": [160,
  L(80,26,455,26,"d lm","")+L(80,90,455,90,"d lm","")
  +L(80,62,455,62,"lm","")+L(80,126,455,126,"lm","")
  +P("M80 62 L170 26 V62 L260 26 V62 L350 26 V62 L440 26 V62","","")
  +P("M80 126 L260 90 V126 L440 90 V126","","")
  +[170,260,350,440].map(x=>C(x,26,4,"af")).join("")+[260,440].map(x=>C(x,90,4,"af")).join("")
  +T(20,48,"rapide","","start")+T(20,112,"lent","","start")
  +T(500,30,"seuil","tm","end")+T(500,94,"seuil","tm","end")
  +T(170,16,"agit","ta")+T(260,80,"agit","ta")
  +T(500,150,"temps","tm","end"),
  `Système d'énergie : chaque acteur accumule de l'énergie selon sa vitesse et agit en atteignant le seuil. Ici le rapide joue deux fois plus souvent (valeurs illustratives).`],
"ai perception (sight cones, hearing)": [168,
  `<path class="hs" d="M140 85 L307 18 A180 180 0 0 1 307 152 Z"/>`
  +C(140,85,60,"s d")
  +L(140,85,262,73,"a","a")+L(140,85,233,110,"d","")
  +R(235,100,12,40,"f")
  +C(140,85,7,"f")+C(270,72,6,"af")+C(290,125,6,"n")+C(115,115,4,"f")
  +T(282,76,"vu","ta","start")+T(330,129,"caché par le mur","tm","start")
  +T(340,40,"cône de vue","ta","start")+T(140,162,"rayon d'ouïe","tm")+T(70,119,"bruit","tm","end"),
  `Le garde voit ce qui est dans son cône et que rien ne cache : le rayon vers la seconde cible s'arrête au mur. Il entend les bruits émis dans un rayon autour de lui.`],
"alert states / wanted level": [162,
  AX(60,125,470,20)+L(60,85,435,85,"d lm","")+L(60,45,435,45,"d lm","")
  +L(120,125,120,131,"","")+L(250,125,250,131,"","")
  +P("M60 125 H120 L200 35 H250 L460 125","a w3","")
  +T(20,14,"jauge de détection","tm","start")
  +T(500,89,"soupçon","tm","end")+T(500,49,"alerte","tm","end")
  +T(120,144,"vu","tm")+T(250,144,"perdu de vue","tm")+T(470,158,"temps","tm","end"),
  `La jauge monte tant que le joueur est vu et franchit les paliers l'un après l'autre. Elle redescend ensuite plus lentement, et les gardes repassent par les mêmes états.`],
"htn planner (hierarchical task network)": [164,
  L(245,36,170,62,"a","a")+L(275,36,350,62,"d","")
  +L(120,90,84,122,"a","a")+L(150,90,165,122,"a","a")+L(180,90,232,122,"a","a")
  +box(210,10,100,26,"attaquer")+box(90,64,120,26,"à revers","a")+box(310,64,120,26,"de face")
  +box(35,124,90,26,"contourner")+box(135,124,60,26,"viser")+box(205,124,60,26,"tirer")
  +T(370,108,"condition fausse","tm")
  +T(500,27,"tâche","tm","end")+T(500,81,"méthodes","tm","end")+T(500,141,"actions simples","tm","end"),
  `La tâche est décomposée par la première méthode dont la condition est vraie, jusqu'à obtenir une suite d'actions simples : le plan.`],
"crowd avoidance (rvo / orca)": [136,
  L(104,70,416,70,"d lm","")
  +P("M104 72 C170 72 190 104 250 104","a","a")+P("M416 68 C350 68 330 36 270 36","a","a")
  +ND(90,70,"A")+ND(430,70,"B")
  +T(260,64,"vitesse voulue","tm")+T(260,126,"chacun fait la moitié de l'écart","ta"),
  `Deux agents face à face : au lieu de suivre la ligne droite voulue (pointillé), chacun dévie de son côté, en comptant sur l'autre pour faire le reste.`],
"dialogue tree": [150,
  E(50,75,190,30)+E(50,75,190,75)+E(50,75,190,120)
  +E(190,30,330,75)+E(190,75,330,75)+E(190,120,330,75)
  +E(190,30,330,30,"a d","a")+E(330,30,470,75,"a","a")+E(330,75,470,75)
  +C(50,75,9,"n")+C(190,30,9,"n")+C(190,75,9,"n")+C(190,120,9,"n")+C(330,75,9,"n")+C(330,30,9,"hs")+C(470,75,9,"n")
  +T(50,52,"réplique","tm")+T(116,134,"choix du joueur","tm")+T(260,20,"si condition","ta")
  +T(330,112,"les branches","tm")+T(330,128,"se rejoignent","tm"),
  `Chaque rond est une réplique, chaque flèche un choix. Les branches se rejoignent, et une condition (en orange) ouvre une réplique que tous les joueurs ne verront pas.`],
};
