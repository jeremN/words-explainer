import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"preemptive pluralization": [144,
  L(140,65,180,65,"","")+L(390,65,420,35,"","")+L(390,65,420,67,"","")+L(390,65,420,99,"","")
  +box(40,50,100,30,"utilisateur")+box(180,50,70,30,"compte")
  +box(290,50,100,30,"utilisateur")+box(420,22,70,26,"compte","a")+R(420,54,70,26,"s a d",4)+R(420,86,70,26,"s a d",4)
  +T(145,104,"un seul, en dur","tm")+T(400,136,"une liste, dès le départ","ta"),
  `Aujourd'hui il n'y a qu'un compte dans les deux cas. À droite, la structure accepte déjà les suivants : passer de 1 à N ne demandera pas de tout réécrire.`],
"versioning schemas": [150,
  L(240,20,240,122,"d lm","")+L(370,20,370,122,"d lm","")
  +L(120,84,370,84,"w","")+L(240,110,490,110,"a w","")
  +box(120,24,120,26,"v1")+box(240,24,130,26,"v1 + v2","a")+box(370,24,120,26,"v2")
  +T(20,41,"schéma","","start")+T(20,88,"ancien code","","start")+T(20,114,"nouveau code","ta","start")
  +T(305,70,"cohabitation","ta")
  +T(180,142,"avant","tm")+T(305,142,"expand","tm")+T(430,142,"contract","tm"),
  `Une migration en deux temps : on ajoute d'abord la nouvelle forme à côté de l'ancienne, le temps que les deux versions du code coexistent, puis on retire l'ancienne.`],
};
