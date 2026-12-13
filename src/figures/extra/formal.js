import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"proof-carrying code":[132,
  L(110,58,148,58)+L(240,43,288,52)+L(240,73,288,64,"a","a")+L(400,58,440,58)+L(345,76,345,98)
  +box(20,40,90,36,"auteur")+box(150,30,90,26,"code")+box(150,60,90,26,"preuve","a")+box(290,40,110,36,"vérificateur")
  +T(65,26,"non fiable","tm")+T(345,26,"chez l'hôte","tm")+T(195,20,"livrés ensemble","tm")
  +T(500,62,"exécuté","","end")+T(345,116,"preuve invalide : rejeté","tm"),
  `L'hôte n'a pas à faire confiance à l'auteur : il contrôle la preuve jointe, ce qui est rapide, et n'exécute le code que si elle tient.`],
};
