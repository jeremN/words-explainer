import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"algebraic effects": [118,
  L(180,44,348,44)+L(350,62,182,62,"a","a")
  +box(20,30,160,44,"x = lire() ; f(x)")+box(350,30,150,44,"handler de lire")
  +T(265,36,"opération")+T(265,82,"reprise : x = 42","ta")
  +T(100,100,"calcul suspendu","tm")+T(425,100,"reçoit la suite","tm"),
  `Le calcul déclenche l'opération lire et se suspend. Le handler reçoit la suite du calcul et choisit ici de la reprendre avec la valeur 42 (exemple).`],
"normalization by evaluation": [140,
  L(95,84,178,50)+L(342,50,425,84,"a","a")
  +box(20,84,150,32,"(λx. x) y")+box(150,16,220,32,"valeur dans le langage hôte")+box(350,84,150,32,"y","a")
  +T(126,62,"évaluer","","end")+T(394,62,"relire","ta","start")
  +T(95,134,"terme","tm")+T(425,134,"forme normale","tm"),
  `On ne réécrit pas le terme pas à pas : on l'évalue dans le langage hôte, puis on relit la valeur obtenue comme de la syntaxe, qui est la forme normale.`],
"game semantics": [156,
  L(140,44,480,44,"lm","")+L(140,104,480,104,"lm","")
  +L(170,44,206,100)+L(250,104,286,48,"a","a")+L(330,44,366,100)+L(410,104,446,48,"a","a")
  +C(170,44,4,"f")+C(250,104,4,"af")+C(330,44,4,"f")+C(410,104,4,"af")
  +T(20,48,"Environnement","","start")+T(20,108,"Programme","ta","start")
  +T(170,30,"résultat ?")+T(250,124,"x ?","ta")+T(330,30,"x = 3")+T(410,124,"4","ta")
  +L(140,140,486,140)+T(500,144,"t","tm","end"),
  `Le programme x + 1 vu comme un dialogue : on lui demande son résultat, il demande x, on répond 3, il répond 4. Sa stratégie, ce sont ses coups (en orange).`],
"full abstraction": [150,
  T(20,43,"source","","start")+T(20,125,"cible","","start")
  +L(135,54,135,102)+L(385,54,385,102)+T(143,84,"compiler","tm","start")
  +L(260,58,260,98,"a","a")+L(260,98,260,58,"a","a")+T(270,84,"et inversement","ta","start")
  +box(90,24,90,30,"P1")+box(340,24,90,30,"P2")+box(90,106,90,30,"C(P1)")+box(340,106,90,30,"C(P2)")
  +T(260,43,"indistinguables")+T(260,125,"indistinguables"),
  `Deux programmes que rien ne distingue avant compilation restent indistinguables après, et inversement : la compilation ne laisse rien fuir.`],
};
