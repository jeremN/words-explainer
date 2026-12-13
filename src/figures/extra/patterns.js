import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const cells=(x,y,w,h,vals)=>vals.map((v,i)=>R(x+w*i,y,w,h)+T(x+w*i+w/2,y+h/2+4,v)).join("");
export default {
"singleton": [140,
  L(120,30,336,62)+L(120,70,336,70)+L(120,110,336,78)
  +box(20,16,100,28,"module A")+box(20,56,100,28,"module B")+box(20,96,100,28,"module C")
  +box(340,46,160,48,"instance unique","a")+T(420,116,"état partagé","tm"),
  `Tout le programme passe par le même exemplaire. Pratique, mais c'est une variable globale déguisée : ce qu'un module y change, les autres le voient.`],
"facade": [170,
  L(350,40,460,63,"lm","")+L(350,103,460,63,"lm","")+L(350,40,350,103,"lm","")+L(350,103,460,126,"lm","")+L(460,63,460,126,"lm","")
  +L(100,78,148,78)+L(240,56,308,42)+L(240,78,308,100)+L(240,100,418,128)
  +R(296,8,214,138,"s d",6)
  +box(20,62,80,32,"client")+box(150,30,90,96,"façade","a")
  +R(310,26,80,28,"n",4)+R(420,50,80,28,"n",4)+R(310,89,80,28,"n",4)+R(420,112,80,28,"n",4)
  +T(403,164,"sous-système","tm")+T(60,114,"un seul","tm")+T(60,130,"point d'entrée","tm"),
  `Le client ne parle qu'à la façade, qui sait quelles classes appeler et dans quel ordre. Le sous-système reste là, avec toute sa complication.`],
"command": [150,
  L(110,76,178,76)+T(144,68,"crée","tm")+L(398,53,336,53,"a","a")+T(406,57,"annuler","ta","start")
  +box(20,60,90,32,"bouton")
  +box(180,96,150,26,"déplacer 10 px")+box(180,68,150,26,"renommer")+box(180,40,150,26,"recadrer","a")
  +T(255,142,"pile de commandes","tm"),
  `Chaque action devient un objet rangé sur une pile. Annuler, c'est demander à la dernière commande de se défaire (actions d'exemple).`],
"iterator": [150,
  T(20,42,"liste","","start")+cells(110,24,36,28,["a","b","c"])
  +T(20,112,"arbre","","start")+L(154,100,138,118,"","")+L(174,100,190,118,"","")+ND(164,90,"b")+ND(128,128,"a")+ND(200,128,"c")
  +L(220,40,306,66)+L(216,106,306,84)+box(310,56,74,36,"next()","a")+L(384,74,414,74,"a","a")+T(422,78,"a, b, c","","start"),
  `Liste ou arbre, le code qui parcourt ne voit que next() et reçoit les éléments un par un, sans savoir comment ils sont rangés.`],
"dependency injection": [150,
  T(125,16,"sans injection","tm")+R(40,30,170,90,"n",4)+T(125,52,"Service")+box(70,66,110,34,"new Base()")
  +T(125,140,"crée lui-même sa base","tm")
  +L(250,8,250,142,"lm d","")
  +T(390,16,"avec injection","tm")+R(400,30,100,90,"n",4)+T(450,52,"Service")+R(415,66,70,34,"s d a",4)+T(450,87,"base","ta")
  +L(360,54,412,76,"a","a")+L(360,106,412,92,"a d","a")
  +box(270,40,90,28,"vraie")+box(270,92,90,28,"fausse")+T(315,140,"pour les tests","tm"),
  `À gauche, le service fabrique sa dépendance et y reste lié. À droite, il la reçoit de l'extérieur : on peut lui donner la vraie base ou une fausse sans le toucher.`],
"composition over inheritance": [156,
  T(130,16,"héritage","tm")+L(80,104,112,60)+L(180,104,148,60)
  +box(85,28,90,28,"Mère")+box(30,104,90,28,"Fille A")+box(140,104,90,28,"Fille B")+T(130,150,"est une sorte de","tm")
  +L(260,8,260,148,"lm d","")
  +T(390,16,"composition","tm")+L(370,56,342,100,"a","a")+L(410,56,438,100,"a","a")
  +box(335,28,110,28,"Objet")+box(290,104,90,28,"Moteur")+box(400,104,90,28,"Journal")+T(390,150,"se sert de","ta"),
  `L'héritage lie chaque fille aux détails de sa mère. La composition assemble des objets qui s'utilisent, sans dépendre de leur intérieur (noms d'exemple).`],
};
