import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"sea-of-nodes ir": [160,
  L(100,48,182,114,"a d","a")+L(265,48,298,70)+L(355,48,322,70)+L(297,91,244,122)
  +box(60,20,80,28,"Start")+box(240,20,50,28,"a")+box(330,20,50,28,"b")+ND(310,84,"+")+box(150,118,90,28,"Return")
  +T(122,92,"contrôle","ta","end")+T(290,122,"données","tm","start"),
  `Le programme « return a + b » : arêtes de données et arête de contrôle (en orange) vivent dans un seul graphe. L'addition n'a pas de place fixe, seulement des dépendances.`],
"equality saturation": [150,
  L(140,75,186,75)+L(360,75,426,75,"a","a")
  +box(20,58,120,34,"(a × 2) / 2")+T(80,112,"toutes les","tm")+T(80,128,"réécritures","tm")
  +R(190,24,170,106,"s d",6)+T(275,14,"formes équivalentes","tm")
  +T(275,48,"(a × 2) / 2")+T(275,70,"(a &lt;&lt; 1) / 2")+T(275,92,"a × (2 / 2)")+T(275,114,"a","ta")
  +box(430,58,70,34,"a","a")+T(500,112,"extraire","ta","end")+T(500,128,"la meilleure","ta","end"),
  `L'e-graph garde côte à côte toutes les formes obtenues par réécriture, sans en choisir une en route. On extrait la meilleure à la fin (expression d'exemple).`],
"translation validation": [150,
  L(120,39,188,39)+L(320,39,398,39)+L(70,54,182,100,"a","a")+L(450,54,328,100,"a","a")
  +box(20,24,100,30,"source")+box(190,24,130,30,"compilateur")+box(400,24,100,30,"sortie")
  +T(255,16,"non prouvé","tm")+box(185,92,140,32,"équivalents ?","a")+T(255,142,"vérifié à chaque compilation","ta"),
  `On ne prouve pas le compilateur : après chaque compilation, un validateur compare l'entrée et la sortie et vérifie qu'elles sont équivalentes.`],
};
