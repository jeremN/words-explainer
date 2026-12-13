import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const G=[[20,18],[45,30],[70,16],[98,26],[30,48],[58,52],[86,46],[104,62],[18,68],[44,70],[72,66]];
const pan=(ox,f)=>R(ox,28,120,80,"n")+G.map(([x,y],i)=>f(i)?C(ox+x,28+y,5,f(i)):"").join("");
const XS=[200,280,360,440];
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
};
