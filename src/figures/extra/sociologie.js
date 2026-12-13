import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const GA=[[60,40],[130,30],[150,95],[70,105],[105,68]], GB=GA.map(([x,y])=>[520-x,y]);
const clique=g=>g.map(([x,y],i)=>g.slice(i+1).map(([u,v])=>L(x,y,u,v,"","")).join("")).join("");
const dots=g=>g.map(([x,y])=>C(x,y,7,"n")).join("");
export default {
"force des liens faibles": [140,
  clique(GA)+clique(GB)+L(150,95,370,95,"a d w3","")+dots(GA)+dots(GB)
  +T(260,86,"lien faible","ta")+T(260,114,"information nouvelle","ta")
  +T(105,132,"cercle de proches","tm")+T(415,132,"autre cercle","tm"),
  `Dans chaque cercle, tout le monde se connaît et partage les mêmes informations. Seule la simple connaissance fait le pont vers l'autre cercle.`],
"diffusion des innovations": [160,
  AX(60,130,460,20)+L(180,130,180,24,"d lm","")+L(350,130,350,24,"d lm","")
  +P("M60 126 C220 126 250 30 460 30","a w3","")
  +T(70,34,"adoptants","tm","start")+T(500,134,"temps","tm","end")+T(366,72,"courbe en S","ta","start")
  +T(120,148,"pionniers","tm")+T(265,148,"majorité","tm")+T(405,148,"retardataires","tm"),
  `Le nombre d'adoptants démarre lentement avec les pionniers, s'envole quand la majorité suit, puis plafonne avec les retardataires.`],
"prophétie autoréalisatrice": [130,
  L(170,57,213,57)+L(325,57,368,57)+P("M435 74 V100 H95 V76","a","a")
  +box(20,40,150,34,"rumeur de faillite")+box(215,40,110,34,"retraits")+box(370,40,130,34,"banque ruinée","a")
  +T(95,28,"croyance fausse","tm")+T(270,28,"on agit","tm")+T(435,28,"elle se réalise","tm")
  +T(265,118,"la rumeur devient vraie","ta"),
  `L'exemple de Merton : la banque était saine, mais la rumeur déclenche les retraits qui la ruinent. La prédiction a créé sa propre confirmation.`],
};
