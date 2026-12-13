import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const ghO=new Set(["2,1","3,1","6,0","0,3","5,2"]);
export default {
"validité et solidité":[160,
  R(30,12,460,136,"s",24)+R(110,40,360,96,"n",22)+R(280,66,172,58,"hs",20)
  +T(50,32,"tous les arguments","tm","start")+T(128,60,"valides : la forme est correcte","","start")
  +T(366,92,"solides","ta")+T(366,110,"+ prémisses vraies","ta"),
  `Les arguments solides sont une partie des arguments valides : il faut la bonne forme et des prémisses vraies. Eux seuls garantissent la conclusion.`],
"homme de paille":[150,
  L(202,44,318,44,"d","k")+L(410,110,410,62,"a","a")
  +box(30,28,170,32,"réduire la vitesse")+box(320,28,180,32,"interdire la voiture","a")+box(350,110,120,28,"réfutation")
  +T(115,18,"thèse réelle","tm")+T(410,18,"homme de paille","ta")+T(260,36,"déformation","tm")+T(115,82,"jamais examinée","tm"),
  `On remplace la thèse de l'adversaire par une caricature, puis on réfute la caricature. La vraie thèse reste intacte.`],
"faux dilemme":[124,
  L(110,64,410,64,"lm","")
  +[185,260,335].map(x=>C(x,64,10,"n a d")).join("")
  +box(20,48,90,32,"option A")+box(410,48,90,32,"option B")
  +T(260,24,"« soit A, soit B »","tm")+T(260,104,"les autres options sont effacées","ta"),
  `Deux options sont présentées comme les seules possibles, alors qu'il existe des positions intermédiaires ou d'autres solutions.`],
"raisonnement circulaire":[150,
  P("M130 56 Q260 4 390 56","","k")+P("M390 94 Q260 146 130 94","a","a")
  +box(40,58,180,34,"prémisse")+box(300,58,180,34,"conclusion")
  +T(260,22,"démontre")+T(260,138,"déjà supposée","ta"),
  `La prémisse ne tient que si l'on admet déjà la conclusion : l'argument tourne en rond et ne prouve rien à qui doute.`],
"fausse cause":[150,
  L(270,16,270,134,"lm d","")+L(84,80,175,80,"a","a")+L(354,100,446,100,"lm d","")
  +L(390.4,46.2,350.3,89)+L(409.6,46.2,449.7,89)
  +ND(70,80,"A")+ND(190,80,"B")+ND(400,36,"C")+ND(340,100,"A")+ND(460,100,"B")
  +T(130,70,"cause ?","ta")+T(130,24,"ce qu'on conclut","tm")+T(130,124,"A et B varient ensemble","tm")+T(400,136,"un troisième facteur","tm"),
  `Deux phénomènes liés ne se causent pas forcément l'un l'autre : ils peuvent dépendre tous deux d'un troisième facteur.`],
"oubli de la fréquence de base":[156,
  L(30,66,30,100,"lm d","")+L(58,66,270,100,"lm d","")
  +R(35,40,455,26,"n")+R(35,40,23,26,"hs")+R(30,40,5,26,"f")
  +R(70,100,200,26,"hs")+R(30,100,40,26,"f")
  +T(30,30,"1 000 personnes : 10 malades, 990 sains","tm","start")+T(280,57,"sains, test négatif","tm")
  +T(170,117,"≈ 50 faux positifs","ta")+T(30,144,"≈ 10 vrais positifs","","start")
  +T(290,104,"parmi les tests positifs :","tm","start")+T(290,122,"≈ 1 malade sur 6","ta","start"),
  `Quand la maladie est rare, les faux positifs dépassent les vrais. Valeurs illustratives : 1 % de malades, un test juste dans 95 % des cas.`],
"généralisation hâtive":[146,
  L(232,69,302,69)+R(93,47,44,22,"s a d",11)
  +[0,1,2,3].map(j=>[0,1,2,3,4,5,6,7].map(i=>C(60+22*i,36+22*j,6,ghO.has(i+","+j)?"af":"n")+C(320+22*i,36+22*j,6,"af")).join("")).join("")
  +T(137,18,"la population","tm")+T(397,18,"la conclusion","tm")
  +T(137,132,"échantillon : 2 cas","ta")+T(397,132,"« tous pareils »","ta"),
  `Deux cas frappants, pris pour représentatifs, deviennent une règle sur tout le groupe. Un échantillon aussi petit ne dit rien de l'ensemble.`],
"sophisme de division":[150,
  L(60,120,400,120,"","")+[96,20,16,24,18,22,14].map((h,i)=>R(80+44*i,120-h,28,h,"n")).join("")
  +L(60,90,400,90,"a d","")
  +T(410,94,"moyenne","ta","start")+T(230,140,"chaque membre du groupe","tm"),
  `Une moyenne décrit le groupe, pas chacun de ses membres : ici presque tous sont en dessous. Hauteurs illustratives.`],
};
