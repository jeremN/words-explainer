import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"route de la soie":[130,
  L(92,70,388,70,"lm d","")
  +[[92,160],[160,235],[235,310],[310,388]].map(([a,b])=>P(`M${a} 62 Q${(a+b)/2} 26 ${b} 62`,"a","")).join("")
  +box(20,54,72,32,"Chine")+box(388,54,112,32,"Méditerranée")
  +[160,235,310].map(x=>C(x,70,6,"n")).join("")
  +T(160,96,"oasis","tm")+T(235,96,"oasis","tm")+T(310,96,"port","tm")
  +T(240,24,"de main en main","ta")+T(260,120,"soie, épices, papier, religions, maladies","tm"),
  `Peu de marchands font tout le trajet : chaque bien change de mains d'étape en étape, et les idées comme les maladies suivent le même chemin.`],
"échange colombien":[140,
  T(260,18,"après 1492","tm")
  +L(132,52,388,52)+L(388,82,132,82)+L(388,112,132,112,"a","a")
  +box(20,30,110,94,"Amériques")+box(390,30,110,94,"Ancien Monde")
  +T(260,46,"pomme de terre, maïs, tomate")+T(260,76,"blé, cheval, bétail")+T(260,106,"maladies : variole","ta"),
  `Plantes et animaux traversent l'Atlantique dans les deux sens. Les maladies venues d'Europe tuent une grande partie des populations amérindiennes.`],
"dissuasion nucléaire":[140,
  L(152,50,368,50,"d","k")+L(368,84,152,84,"a","a")
  +box(20,34,130,66,"États-Unis")+box(370,34,130,66,"URSS")
  +T(260,42,"première frappe ?","tm")+T(260,76,"représailles garanties","ta")
  +T(260,124,"et de même dans l'autre sens : destruction mutuelle assurée","tm"),
  `Chacun garde de quoi détruire l'autre même après avoir été frappé le premier : attaquer revient à se condamner soi-même.`],
"mondialisation":[150,
  AX(50,122,490,20)
  +P("M60 112 C120 108 160 72 200 62","","")+P("M200 62 C235 54 250 96 300 96","a w3","")+P("M300 96 C360 96 420 52 480 32","","")
  +T(58,28,"intégration","tm","start")+T(262,50,"recul","ta")
  +T(140,140,"fin XIXe s.","tm")+T(250,140,"guerres, crise","ta")+T(400,140,"après 1945","tm"),
  `La mondialisation avance par vagues et peut reculer, comme entre les deux guerres mondiales. Allure schématique, sans échelle.`],
};
