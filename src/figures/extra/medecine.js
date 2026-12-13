import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const G=[[20,18],[45,30],[70,16],[98,26],[30,48],[58,52],[86,46],[104,62],[18,68],[44,70],[72,66]];
const pan=(ox,f)=>R(ox,28,120,80,"n")+G.map(([x,y],i)=>f(i)?C(ox+x,28+y,5,f(i)):"").join("");
const XS=[200,280,360,440];
/* Deuxième série. */
const VG=["nnInV","IIIIn","VnnIn"],VD=["VVnVV","IVVVn","VVVnV"];
const vcl={n:"n",V:"hs",I:"f"};
const foule=(ox,g)=>g.map((row,j)=>row.split("").map((k,i)=>C(ox+15+35*i,46+30*j,8,vcl[k])).join("")).join("");
const vfl=(ox,i,j,di,dj)=>L(ox+15+35*i+10*di,46+30*j+10*dj,ox+15+35*(i+di)-11*di,46+30*(j+dj)-11*dj);
const TUM=[[214,36],[232,36],[250,36],[268,36],[286,36],[223,52],[241,52],[259,52],[277,52],[232,68],[250,68],[268,68],[241,84],[259,84]];
const paroi=ox=>L(ox,50,ox+50,50,"w3","")+L(ox+80,50,ox+130,50,"w3","")+L(ox,110,ox+130,110,"w3","");
const PLQ=[[55,52],[65,47],[75,52],[60,59],[70,59],[65,67]];
const plaq=ox=>PLQ.map(([x,y])=>C(ox+x,y,5,"n")).join("");
export default {
"essai contrôlé randomisé":[150,
  L(130,76,153,76)+L(270,68,303,46,"a","a")+L(270,84,303,106,"a","a")+L(395,44,428,66)+L(395,108,428,86)
  +box(20,60,110,32,"participants")+box(155,60,115,32,"tirage au sort","a")
  +box(305,28,90,32,"traité")+box(305,92,90,32,"témoin")+box(430,60,70,32,"comparer")
  +T(170,142,"le hasard seul décide du groupe","ta"),
  `Le tirage au sort répartit les participants en deux groupes comparables en moyenne ; une différence de résultats peut alors être attribuée au traitement.`],
"relation dose-effet":[150,
  AX(60,124,490,24)+L(60,46,330,46,"a d","")+P("M60 122 C200 122 200 46 340 46 H480","w3","")
  +T(68,36,"effet","tm","start")+T(400,36,"plateau","ta")+T(490,142,"dose","tm","end"),
  `Cas général : l'effet augmente avec la dose, puis plafonne. Courbe schématique.`],
"sensibilité et spécificité":[170,
  L(190,34,328,34)+L(190,84,328,84)+P("M105 98 V134 H328","a","a")
  +box(20,20,170,28,"10 malades")+box(20,70,170,28,"990 non-malades")
  +box(330,20,170,28,"9 détectés")+box(330,70,170,28,"891 négatifs")+box(330,120,170,28,"99 faux positifs","a")
  +T(254,28,"sensibilité 90 %","tm")+T(254,78,"spécificité 90 %","tm")+T(218,128,"les 10 % restants","ta")
  +T(260,164,"positifs : 9 vrais pour 99 faux","ta"),
  `Valeurs illustratives : sur 1 000 personnes dont 10 malades, un test sensible et spécifique à 90 % donne bien plus de faux positifs que de vrais.`],
"marge thérapeutique":[160,
  R(60,52,420,52,"as")+AX(60,134,490,24)
  +P("M60 134 L75 70 Q95 92 115 98 L125 62 Q150 84 170 94 L180 60 Q205 82 225 92 L235 60 Q260 82 280 92 L290 60 Q305 76 320 84","w3","")
  +T(68,36,"concentration","tm","start")+T(480,42,"toxique","tm","end")+T(480,84,"marge thérapeutique","ta","end")+T(480,122,"pas assez d'effet","tm","end")
  +T(190,152,"prises successives","tm")+T(490,152,"temps","tm","end"),
  `Au fil des prises, la concentration du médicament dans le sang doit rester entre le seuil d'efficacité et le seuil de toxicité. Courbe schématique.`],
"résistance aux antibiotiques":[140,
  L(156,68,192,68)+L(326,68,362,68)
  +pan(30,i=>i===3||i===8?"af":"n")+pan(200,i=>i===3||i===8?"af":"")+pan(370,()=>"af")
  +C(170,12,5,"n")+T(180,16,"sensible","tm","start")+C(290,12,5,"af")+T(300,16,"résistante","ta","start")
  +T(90,128,"avant")+T(260,128,"après antibiotique")+T(430,128,"repousse","ta"),
  `L'antibiotique élimine les bactéries sensibles ; les rares résistantes survivent et occupent ensuite toute la place.`],
"triage":[136,
  L(200,54,352,94)+L(280,54,280,94)+L(360,54,208,94,"a w3","a")+L(440,54,440,94)
  +XS.map((x,i)=>ND(x,40,String(i+1),i===2)).join("")+[3,2,1,4].map((n,i)=>ND(XS[i],108,String(n),n===3)).join("")
  +T(200,16,"léger","tm")+T(280,16,"moyen","tm")+T(360,16,"grave","ta")+T(440,16,"léger","tm")
  +T(20,44,"ordre d'arrivée","","start")+T(20,112,"ordre de soin","","start"),
  `Quatre patients numérotés par ordre d'arrivée : le plus gravement atteint, arrivé troisième, est soigné le premier.`],
"vaccination et immunité collective": [150,
  vfl(50,0,1,1,0)+vfl(50,1,1,1,0)+vfl(50,2,1,1,0)+vfl(50,2,1,0,-1)+vfl(50,3,1,0,1)
  +foule(50,VG)+foule(300,VD)
  +C(60,14,5,"n")+T(70,18,"non vacciné","tm","start")+C(200,14,5,"hs")+T(210,18,"vacciné","ta","start")+C(310,14,5,"f")+T(320,18,"infecté","","start")
  +T(135,140,"peu de vaccinés : ça se propage")+T(385,140,"beaucoup : la chaîne s'arrête","ta"),
  `Quand assez de personnes sont immunisées, le microbe ne trouve plus de chemin de l'une à l'autre : les non-vaccinés sont protégés indirectement. Le seuil nécessaire dépend de la contagiosité.`],
"effet placebo": [156,
  AX(60,130,300,20)+L(100,90,286,90,"d lm","")
  +R(100,90,60,40,"n")+R(210,90,60,40,"n")+R(210,54,60,36,"hs")
  +T(68,24,"amélioration ressentie","tm","start")
  +T(130,146,"sans traitement")+T(240,146,"sous placebo")
  +T(290,68,"attente du patient,","ta","start")+T(290,84,"contexte du soin","ta","start")+T(290,114,"évolution naturelle","tm","start"),
  `Une partie de l'amélioration observée sous placebo se serait produite de toute façon ; le reste tient à l'attente du patient et au contexte du soin. Hauteurs illustratives.`],
"cancer": [150,
  L(40,56,196,56,"","")+L(304,56,486,56,"","")
  +[40,66,92,118,144,170,304,330,356,382,408,434,460].map(x=>R(x,30,26,22,"n")).join("")
  +R(40,112,446,24,"n")
  +L(272,92,318,115,"a","a")+L(340,124,372,124,"a","a")
  +TUM.map(([x,y])=>C(x,y,9,"hs")).join("")+C(328,124,7,"hs")
  +T(250,16,"division sans contrôle","ta")+T(480,76,"cellules normales","tm","end")
  +T(196,88,"envahit les tissus","ta","end")+T(50,128,"vaisseau","tm","start")+T(378,128,"se dissémine","ta","start"),
  `Des cellules qui se multiplient sans contrôle forment une masse, franchissent la limite de leur tissu et peuvent gagner d'autres parties du corps par les vaisseaux.`],
"inflammation": [160,
  L(30,60,220,60,"w3","")+L(30,84,220,84,"w3","")+[60,110,160,200].map(x=>C(x,72,5,"n")).join("")
  +L(234,72,276,72)
  +L(290,48,490,48,"a w3 d","")+L(290,96,490,96,"a w3 d","")
  +[310,340,372,404,436,468].map((x,i)=>C(x,i%2?62:80,5,"n")).join("")
  +L(350,90,350,120,"a","a")+L(400,90,400,120,"a","a")+L(450,90,450,120,"a","a")
  +C(350,128,5,"hs")+C(400,128,5,"hs")+C(450,128,5,"hs")
  +T(125,40,"vaisseau au repos","tm")+T(390,30,"dilaté, plus perméable","ta")
  +T(400,152,"cellules immunitaires sur place","tm","middle"),
  `Près de la lésion, les vaisseaux se dilatent et laissent passer liquide et cellules immunitaires vers le tissu : d'où rougeur, chaleur, gonflement et douleur.`],
"coagulation sanguine": [150,
  L(174,80,190,80)+L(329,80,345,80)
  +paroi(40)+paroi(195)+paroi(350)
  +L(105,74,105,30)+[[60,92],[140,86],[84,98]].map(([x,y])=>C(x,y,4,"n")).join("")
  +plaq(195)+plaq(350)
  +L(390,48,424,76,"a","")+L(404,38,440,68,"a","")+L(440,48,406,76,"a","")+L(426,38,390,68,"a","")+L(388,58,442,58,"a","")
  +T(105,22,"le sang fuit","tm")+T(60,128,"paroi du vaisseau","tm","start")
  +T(105,144,"1. brèche")+T(260,144,"2. plaquettes")+T(415,144,"3. fibrine","ta"),
  `Coupe d'un vaisseau lésé : les plaquettes s'agglutinent sur la brèche, puis des filaments de fibrine consolident le bouchon.`],
};
