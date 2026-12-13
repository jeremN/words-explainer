import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const ecoY=x=>84-14*(x-70)/390, engQ=t=>[70*(1-t)**2+600*t*(1-t)+460*t*t, 108*(1-t)**2+216*t*(1-t)+26*t*t];
const seX=(()=>{for(let t=0;t<=1;t+=0.002){const [x,y]=engQ(t);if(y<ecoY(x))return Math.round(x);}return 400;})();
const sePts=[];for(let t=0;t<=1.0001;t+=0.02){const [x,y]=engQ(t);if(x>=seX)sePts.push(x.toFixed(1)+","+y.toFixed(1));}
const seWedge=PG(`${seX},${ecoY(seX).toFixed(1)} ${sePts.join(" ")} 460,70`,"as");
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
"peste noire":[112,
  R(60,40,160,26,"n")+R(220,40,107,26,"n a d")+R(327,40,133,26,"hs")+L(222,76,458,76,"a","")
  +T(60,30,"population de l'Europe en 1347","tm","start")
  +T(140,58,"survivants")+T(273,58,"?","ta")+T(393,58,"un tiers","ta")
  +T(340,96,"morts : d'un tiers à 60 %","ta"),
  `Entre 1347 et 1352, la peste tue d'environ un tiers à 60 % de la population selon les estimations ; la partie en pointillé marque cette incertitude.`],
"surextension impériale":[150,
  AX(60,120,470,20)+seWedge+L(seX,120,seX,24,"lm d","")
  +L(70,84,460,70,"","")+P("M70 108 Q300 108 460 26","a w3","")
  +T(80,66,"ce que l'économie peut financer","","start")+T(seX-10,30,"engagements","ta","end")
  +T(470,104,"surextension","ta","end")+T(470,138,"temps","tm","end"),
  `Selon la thèse de Paul Kennedy, le déclin commence quand les engagements militaires et territoriaux dépassent ce que l'économie peut financer. Allure schématique.`],
"révolution":[150,
  AX(60,120,470,20)+P("M70 96 Q110 112 150 104 C230 90 300 50 350 40","","")+P("M350 40 L400 84","a w3","")
  +C(400,84,5,"af")
  +T(68,28,"conditions de vie","tm","start")+T(470,138,"temps","tm","end")
  +T(70,84,"pire de la misère","tm","start")+T(240,56,"amélioration","tm","end")
  +T(500,56,"arrêt brutal","ta","end")+T(410,88,"révolution","ta","start"),
  `Une thèse discutée : la révolution éclaterait souvent non au pire de la misère, mais quand une période d'amélioration est brutalement interrompue. Tracé illustratif.`],
};
