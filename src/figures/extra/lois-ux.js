import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"chunking":[124,
  T(20,42,"brut","","start")+T(100,42,"FR7630006000011234567890189","tm","start")
  +T(20,92,"groupé","ta","start")
  +["FR76","3000","6000","0112","3456","7890","189"].map((g,i)=>R(100+56*i,74,48,28,"hs",4)+T(124+56*i,92,g,"ta")).join(""),
  `Les mêmes 27 caractères : une suite à déchiffrer un par un, ou sept blocs à retenir. IBAN fictif.`],
"doherty threshold":[120,
  R(40,48,200,18,"hs")+R(240,48,240,18,"n")+L(240,26,240,84,"a d","")
  +T(140,36,"on reste dans le flux","ta")+T(365,36,"l'attention décroche","tm")
  +T(40,100,"0","tm")+T(240,100,"≈ 400 ms","ta")+T(480,100,"temps de réponse","tm","end"),
  `Le seuil se situe vers 400 ms de temps de réponse : en dessous, le travail s'enchaîne ; au-delà, l'attention décroche.`],
"goal-gradient effect":[130,
  T(20,44,"10 cases","","start")+T(20,88,"12 cases,","","start")+T(20,104,"2 offertes","ta","start")
  +[...Array(10)].map((_,i)=>C(190+26*i,40,9,"n")).join("")
  +[...Array(12)].map((_,i)=>C(190+26*i,92,9,i<2?"af":"n")).join(""),
  `Dans les deux cas il reste dix achats à faire, mais la carte déjà entamée donne plus envie d'aller au bout (étude de Ran Kivetz, 2006).`],
"von restorff effect":[136,
  [70,340].map(x=>R(x,26,110,84,"n",4)+L(x+16,66,x+94,66,"lm","")+L(x+16,80,x+94,80,"lm","")+L(x+16,94,x+70,94,"lm","")).join("")
  +R(205,14,110,108,"hs",4)+L(221,66,299,66,"a","")+L(221,80,299,80,"a","")+L(221,94,275,94,"a","")
  +T(125,50,"Base")+T(395,50,"Équipe")+T(260,36,"recommandée","ta")+T(260,54,"Pro","ta"),
  `Trois offres presque identiques : celle qui diffère des autres est vue en premier et mieux retenue.`],
"serial position effect":[150,
  AX(60,120,480,26)+P("M80 42 C160 132 340 132 460 52","a","")
  +T(124,34,"primauté","ta")+T(436,38,"récence","ta")+T(270,92,"milieu : moins retenu","tm")
  +T(20,18,"rappel","tm","start")+T(480,140,"position dans la liste","tm","end"),
  `On retient mieux le début et la fin d'une liste que son milieu. Allure schématique.`],
"tesler's law (conservation of complexity)":[130,
  L(70,26,450,26,"","")+L(70,20,70,32,"","")+L(450,20,450,32,"","")+T(260,16,"même complexité totale","tm")
  +R(70,42,260,28,"hs")+R(330,42,120,28,"n")+T(200,61,"utilisateur","ta")+T(390,61,"logiciel")
  +R(70,84,100,28,"hs")+R(170,84,280,28,"n")+T(120,103,"utilisateur","ta")+T(310,103,"logiciel"),
  `La longueur totale ne change pas : on choisit seulement quelle part revient à l'utilisateur et quelle part au logiciel.`],
"postel's law (robustness principle)":[140,
  L(170,33,214,62)+L(170,71,214,71)+L(170,109,214,80)+L(326,71,358,71,"a","a")
  +box(20,20,150,26,"06 12 34 56 78")+box(20,58,150,26,"06-12-34-56-78")+box(20,96,150,26,"0612345678")
  +box(216,56,110,30,"normaliser")+box(360,56,140,30,"+33612345678","a")
  +T(430,108,"une seule forme","ta")+T(430,124,"en sortie","ta"),
  `Le champ accepte toutes les façons d'écrire le numéro et se charge de les ramener à une seule. Numéro fictif.`],
"choice overload":[150,
  [...Array(24)].map((_,i)=>C(60+28*(i%6),30+24*Math.floor(i/6),8,"n")).join("")
  +[...Array(6)].map((_,i)=>C(362+28*(i%3),54+24*Math.floor(i/3),8,"hs")).join("")
  +T(130,128,"24 confitures")+T(130,144,"moins d'achats","tm")+T(390,128,"6 confitures","ta")+T(390,144,"plus d'achats","ta"),
  `L'expérience d'Iyengar et Lepper (2000) : le grand étal faisait moins acheter que le petit. Sa portée a été discutée depuis.`],
"default effect":[150,
  T(130,18,"case vide par défaut","tm")+R(40,32,16,16,"n")+T(64,45,"je consens","","start")
  +T(390,18,"case cochée par défaut","ta")+R(300,32,16,16,"n a")+P("M303 40 L307 45 L313 35","a w3","")+T(324,45,"je consens","","start")
  +L(130,56,130,82)+L(390,56,390,82)
  +R(40,88,180,16,"n")+R(40,88,36,16,"hs")+R(300,88,180,16,"n")+R(300,88,156,16,"hs")
  +T(130,128,"peu de consentements","tm")+T(390,128,"beaucoup de consentements","ta"),
  `La même question, deux préréglages : la plupart des gens laissent la case telle qu'ils la trouvent. Proportions schématiques.`],
};
