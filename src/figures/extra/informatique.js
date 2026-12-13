import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const VALS=[3,8,12,17,23,31,42,56];
/* une ligne de la recherche : candidats de lo à hi, milieu mis en avant */
const row=(y,lo,hi,mid,label)=>T(20,y+18,label,"","start")+VALS.map((v,i)=>{
  const out=i<lo||i>hi, x=130+44*i;
  return R(x,y,40,26,out?"s d lm":i===mid?"hs":"n")+T(x+20,y+18,v,out?"tm":i===mid?"ta":"");
}).join("");
const TAPE=["0","1","1","0","1","1","0","",""];
export default {
"recherche dichotomique": [142,
  T(20,18,"cible : 42","tm","start")
  +row(26,0,7,3,"étape 1")+row(64,4,7,5,"étape 2")+row(102,6,7,6,"étape 3")
  +T(282,18,"milieu","ta"),
  `Liste triée de huit valeurs (exemple). À chaque étape on compare la cible au milieu des candidats restants, et la moitié qui ne peut pas la contenir est écartée.`],
"complexité algorithmique": [160,
  AX(60,130,490,18)+L(60,130,480,100,"","")+P("M60 130 Q195 130 330 25","a w3","")
  +L(160,130,160,116,"d lm","")+L(260,130,260,72,"d lm","")+C(160,116,4,"af")+C(260,72,4,"af")
  +T(160,146,"n","tm")+T(260,146,"2n","tm")+T(270,94,"coût × 4","ta","start")
  +T(340,30,"O(n²)","ta","start")+T(484,92,"O(n)","","end")
  +T(490,146,"taille des données","tm","end")+T(52,26,"coût","tm","end"),
  `Quand la taille double, le coût d'un algorithme en O(n) double, celui d'un algorithme en O(n²) quadruple. Les courbes donnent une allure, pas des mesures.`],
"hachage": [158,
  L(70,33,216,62)+L(110,75,216,75)+L(190,117,216,88)+L(330,62,396,33,"a","a")+L(330,75,396,75,"a","a")+L(330,88,396,117,"a","a")
  +box(20,20,50,26,"oui")+box(20,62,90,26,"bonjour")+box(20,104,170,26,"tout un roman…")
  +box(218,46,112,58,"hachage")
  +box(400,20,100,26,"7c4a91","a")+box(400,62,100,26,"e02b5f","a")+box(400,104,100,26,"19d3a8","a")
  +T(260,150,"tailles quelconques → empreintes de taille fixe","tm"),
  `Quelle que soit la longueur de l'entrée, l'empreinte a toujours la même taille, et la même entrée redonne toujours la même empreinte. Empreintes illustratives.`],
"commutation de paquets": [150,
  L(90,75,170,34,"","")+L(170,34,350,34,"","")+L(350,34,428,72)
  +L(90,75,428,75)
  +L(90,75,170,116,"","")+L(170,116,350,116,"","")+L(350,116,428,78)
  +[[170,34],[350,34],[170,116],[350,116],[140,75],[380,75]].map(([x,y])=>C(x,y,5,"n")).join("")
  +box(20,60,70,30,"A")+box(430,60,70,30,"B")
  +box(248,22,24,24,"1","a")+box(288,63,24,24,"2","a")+box(208,104,24,24,"3","a")
  +T(20,50,"émetteur","tm","start")+T(500,50,"destinataire","tm","end")
  +T(20,110,"message","tm","start")+T(20,126,"découpé","tm","start")+T(500,110,"message","tm","end")+T(500,126,"réassemblé","tm","end"),
  `Le message de A part en trois paquets. Chacun porte l'adresse de B et peut prendre un chemin différent ; B les remet dans l'ordre à l'arrivée.`],
"machine de turing": [140,
  L(271,42,271,66,"a","a")
  +TAPE.map((s,i)=>R(100+38*i,68,38,34,i===4?"hs":"n")+T(119+38*i,90,s,i===4?"ta":"")).join("")
  +T(84,90,"…","tm")+T(458,90,"…","tm")+T(20,90,"ruban","tm","start")
  +box(206,14,130,28,"tête : état q1","a")
  +T(260,128,"règle : (q1, lu 1) → écrire 0, aller à droite, état q2","tm"),
  `La tête lit la case sous elle ; la table de règles dit quoi écrire, de quel côté se déplacer et dans quel état passer. Règle et contenu du ruban donnés en exemple.`],
"diviser pour régner": [166,
  L(240,36,180,52)+L(280,36,340,52)+L(170,76,170,92)+L(350,76,350,92)+L(180,116,240,132,"a","a")+L(340,116,280,132,"a","a")
  +box(200,12,120,24,"5 2 8 1")+box(130,52,80,24,"5 2")+box(310,52,80,24,"8 1")
  +box(130,92,80,24,"2 5")+box(310,92,80,24,"1 8")+box(200,132,120,24,"1 2 5 8","a")
  +T(20,48,"découper","tm","start")+T(20,88,"résoudre","tm","start")+T(20,128,"combiner","ta","start"),
  `Le tri fusion sur quatre nombres : on coupe la liste en deux, on trie chaque moitié, puis on fusionne les deux moitiés triées.`],
};
