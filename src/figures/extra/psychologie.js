import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"aversion à la perte": [160,
  L(80,80,440,80,"lm","")+L(260,18,260,128,"lm","")
  +P("M260 80 Q320 52 440 46","","")+P("M260 80 Q200 136 80 148","a w3","")
  +L(360,80,360,53,"d","")+L(160,80,160,133,"a d","")+C(360,53,4,"f")+C(160,133,4,"af")
  +T(448,84,"gain","tm","start")+T(72,84,"perte","tm","end")+T(268,26,"ressenti","tm","start")
  +T(360,96,"+100 €","tm")+T(160,70,"−100 €","tm")
  +T(372,70,"plaisir","","start")+T(172,150,"peine plus forte","ta","start"),
  `Pour un même montant, la courbe descend plus bas côté perte qu'elle ne monte côté gain. Tracé schématique.`],
"habituation": [150,
  L(50,110,480,110,"","")
  +[70,52,38,27,19,13].map((h,i)=>R(60+56*i,110-h,34,h,"n")+T(77+56*i,126,"A","tm")).join("")
  +R(420,46,34,64,"hs")+T(437,126,"B","ta")
  +T(60,26,"réaction","tm","start")+T(217,144,"même stimulus répété","tm")+T(437,144,"stimulus changé","ta"),
  `La réaction baisse à chaque répétition du même stimulus, puis revient dès qu'il change. Hauteurs illustratives.`],
"effet d'espacement": [140,
  T(20,44,"une séance","","start")+L(120,40,500,40,"lm","")+R(130,30,120,20,"n")+T(500,30,"oubli rapide","tm","end")
  +T(260,69,"même durée totale","tm")
  +T(20,94,"espacé","ta","start")+L(120,90,500,90,"lm","")+[0,1,2,3].map(i=>R(130+80*i,80,30,20,"hs")).join("")+T(500,80,"mieux retenu","ta","end")
  +L(120,118,496,118)+T(496,134,"temps","tm","end"),
  `Le même temps de révision, d'un seul bloc ou découpé en séances espacées : c'est le découpage qui fait retenir.`],
"conditionnement classique": [150,
  T(20,34,"avant","tm","start")+L(230,30,410,30,"d lm","")+box(120,16,110,28,"signal")+T(418,34,"rien","tm","start")
  +T(20,79,"association","tm","start")+L(370,75,410,75)+box(120,61,110,28,"signal")+T(245,79,"+")+box(260,61,110,28,"nourriture")+T(418,79,"salivation","","start")
  +T(20,124,"après","ta","start")+L(230,120,410,120,"a","a")+box(120,106,110,28,"signal","a")+T(418,124,"salivation","ta","start"),
  `Le signal, d'abord sans effet, est associé de façon répétée à la nourriture ; il finit par déclencher seul la salivation.`],
"mémoire de travail": [124,
  [..."17891945"].map((d,i)=>box(60+36*i,22,30,30,d)).join("")+T(360,41,"8 éléments","tm","start")
  +L(129,56,129,72,"lm","")+L(273,56,273,72,"lm","")
  +box(60,76,138,30,"1789","a")+box(204,76,138,30,"1945","a")+T(360,95,"2 blocs","ta","start"),
  `Les mêmes huit chiffres : pris un à un, ils saturent la mémoire de travail ; regroupés en deux dates qui ont un sens, ils tiennent en deux blocs.`],
"conformisme et preuve sociale": [150,
  R(30,20,60,100,"n")+L(60,35,60,95,"w3","")+T(60,138,"modèle","tm")
  +R(110,20,110,100,"n")+L(135,55,135,95,"a w3","")+L(165,35,165,95,"w3","")+L(195,70,195,95,"w3","")
  +T(135,112,"A","ta")+T(165,112,"B")+T(195,112,"C")+T(165,138,"lignes à comparer","tm")
  +[260,300,340,380,420].map(x=>ND(x,62,"A",false)).join("")+ND(466,62,"A",true)
  +T(340,32,"les autres : « A »","tm")+T(500,98,"le participant suit","ta","end")+T(380,130,"bonne réponse : B","tm"),
  `Expérience d'Asch : la ligne B égale visiblement le modèle, mais quand tous les autres répondent A, une partie des participants répondent A aussi.`],
};
