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
"ancrage": [130,
  L(40,80,480,80,"lm","")+L(238,80,372,80,"d","")+P("M110 72 Q170 44 228 72","a","a")
  +C(110,80,6,"af")+C(232,80,5,"f")+C(380,80,5,"n")
  +T(170,36,"on s'en écarte trop peu","ta")
  +T(110,104,"ancre","ta")+T(238,104,"estimation")+T(380,104,"sans ancre","tm")+T(480,124,"valeur estimée","tm","end"),
  `L'estimation part du premier chiffre rencontré et s'en éloigne trop peu : elle reste plus proche de l'ancre que celle qu'on aurait donnée sans elle. Positions illustratives.`],
"biais des coûts irrécupérables": [150,
  L(290,26,290,122,"d","")
  +R(120,40,170,24,"n")+R(290,40,180,24,"hs")+R(120,90,170,24,"n")+R(290,90,110,24,"hs")
  +T(20,56,"continuer","","start")+T(20,106,"arrêter","","start")+T(290,18,"maintenant","tm")
  +T(205,56,"déjà investi","tm")+T(205,106,"déjà investi","tm")+T(380,56,"à venir","ta")+T(345,106,"à venir","ta")
  +T(200,140,"identique : ne compte pas","tm")+T(385,140,"seul à comparer","ta"),
  `Ce qui est déjà dépensé est le même quel que soit le choix. Seuls les coûts et les bénéfices à venir, différents selon l'option, devraient décider.`],
"effet du témoin": [150,
  L(250,10,250,146,"lm d","")+L(176,66,86,66)
  +[22,44,66,88,110].map(y=>L(443,y,336,66,"lm d","")).join("")
  +C(70,66,9,"f")+C(190,66,9,"n")+C(320,66,9,"f")+[22,44,66,88,110].map(y=>C(450,y,7,"n")).join("")
  +T(130,16,"un seul témoin","tm")+T(350,16,"plusieurs témoins","tm")
  +T(70,94,"victime","tm")+T(190,94,"témoin","tm")+T(320,94,"victime","tm")
  +T(130,138,"il se sent responsable","tm")+T(385,138,"responsabilité diluée","ta"),
  `Seul, le témoin sait que l'aide dépend de lui. À plusieurs, chacun se sent moins responsable et prend le calme des autres pour un signe qu'il n'y a pas d'urgence.`],
};
