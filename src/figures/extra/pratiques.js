import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const cells=(x,y,w,h,vals)=>vals.map((v,i)=>R(x+w*i,y,w,h)+T(x+w*i+w/2,y+h/2+4,v)).join("");
export default {
"dry (don't repeat yourself)": [150,
  T(125,16,"copiée trois fois","tm")
  +box(30,34,90,26,"règle v2","a")+box(30,70,90,26,"règle v1")+box(30,106,90,26,"règle v1")
  +T(132,51,"corrigée","ta","start")+T(132,87,"oubliée","tm","start")+T(132,123,"oubliée","tm","start")
  +L(250,8,250,142,"lm d","")
  +T(390,16,"une seule source","tm")+L(350,47,406,74)+L(350,83,406,83)+L(350,119,406,92)
  +R(300,34,50,26,"n",4)+R(300,70,50,26,"n",4)+R(300,106,50,26,"n",4)+box(410,66,90,34,"règle v2","a"),
  `La règle vient de changer. Copiée à trois endroits, on en corrige un et on oublie les autres ; avec une seule source qui fait autorité, tous ceux qui s'y réfèrent suivent.`],
"refactoring": [150,
  T(125,18,"avant","tm")+L(20,75,58,75)+R(60,34,130,82,"n",4)+L(190,75,228,75)
  +P("M72 75 C86 30 96 124 112 62 S128 112 142 50 S166 104 178 75","","")
  +T(395,18,"après","tm")+L(290,75,328,75)+R(330,34,130,82,"n",4)+L(460,75,498,75)
  +L(366,75,378,75,"a","")+L(412,75,424,75,"a","")+R(340,61,26,28,"hs",3)+R(378,61,34,28,"hs",3)+R(424,61,26,28,"hs",3)
  +T(260,142,"même comportement vu de l'extérieur","tm"),
  `Seule la structure interne change : ce qui entre et ce qui sort reste identique, et les tests le confirment à chaque petite étape.`],
"pure function / side effect": [150,
  T(120,16,"fonction pure","tm")+L(30,70,78,70)+box(80,52,80,36,"f")+L(160,70,208,70)+T(54,62,"x")+T(186,62,"f(x)")
  +T(120,134,"ne touche à rien d'autre","tm")
  +L(250,8,250,142,"lm d","")
  +T(390,16,"avec effets de bord","tm")+L(300,70,348,70)+box(350,52,80,36,"g")+L(430,70,478,70)+T(324,62,"x")+T(456,62,"g(x)")
  +L(372,88,352,114,"a","a")+L(408,88,428,114,"a","a")+T(340,132,"fichier","ta")+T(440,132,"réseau","ta"),
  `Une fonction pure ne fait que transformer ses arguments en résultat. Tout ce qu'une fonction fait en plus, écrire un fichier ou appeler le réseau, est un effet de bord.`],
"immutability": [150,
  T(125,16,"modifiable","tm")+T(40,58,"A")+T(40,106,"B")+L(52,56,98,70)+L(52,100,98,84)+box(100,60,110,34,"[1, 2, 3]")
  +T(125,140,"changé pour les deux","tm")
  +L(250,8,250,142,"lm d","")
  +T(390,16,"immuable","tm")+T(300,54,"A")+T(300,110,"B")+L(312,50,336,50)+L(312,106,336,106,"a","a")
  +box(340,36,100,28,"[1, 2]")+box(340,92,100,28,"[1, 2, 3]","a")+T(448,54,"intacte","tm","start")+T(390,140,"nouvelle version","ta"),
  `B ajoute 3 à la liste [1, 2] que A utilise aussi. Si la liste est modifiable, A la voit changer dans son dos ; immuable, elle reste intacte et B reçoit une nouvelle version.`],
"higher-order function": [124,
  cells(20,50,22,26,["1","2","3","4"])+L(108,63,166,63)+T(138,54,"map")+T(138,82,"× 2","ta")
  +cells(170,50,22,26,["2","4","6","8"])+L(258,63,316,63)+T(288,54,"filter")+T(288,82,"&gt; 4","ta")
  +cells(320,50,22,26,["6","8"])+L(364,63,422,63)+T(394,54,"reduce")+T(394,82,"+","ta")
  +box(426,48,44,30,"14")+T(260,112,"en orange : la fonction passée en argument","tm"),
  `Chaque brique s'occupe du parcours et reçoit le traitement sous forme de fonction : map transforme, filter garde, reduce combine (valeurs d'exemple).`],
"closure": [150,
  T(125,22,"appel terminé","tm")+R(40,30,170,90,"s d",6)
  +L(338,76,186,76,"a","a")+T(262,68,"garde accès","ta")
  +box(70,60,110,32,"n = 0","a")+box(340,60,140,32,"incrémenter")
  +T(125,140,"variable capturée","ta")+T(410,112,"fonction renvoyée","tm"),
  `La fonction qui a créé le compteur a fini de s'exécuter, mais la fonction qu'elle a renvoyée garde accès à sa variable n (exemple du compteur).`],
"leaky abstraction": [150,
  R(60,20,380,28,"n",3)+T(230,38,"ton code")+R(60,62,340,28,"n",3)+T(230,80,"abstraction : ORM")
  +R(60,104,380,28,"n",3)+T(230,122,"détail caché : requêtes SQL")
  +L(420,104,420,52,"a","a")+T(448,80,"fuite","ta","start"),
  `L'abstraction cache le détail du dessous, sauf là où elle fuit : le détail remonte, et il faut le connaître pour comprendre ce qui se passe (exemple de l'ORM).`],
"premature optimization": [124,
  T(20,32,"optimisé sans mesurer","ta","start")
  +R(20,44,40,30,"hs")+R(60,44,330,30)+R(390,44,60,30)+R(450,44,50,30)+T(225,63,"ce qui ralentit vraiment")
  +T(260,102,"temps total d'exécution (parts illustratives)","tm"),
  `Sans mesure, on complique une partie qui ne pèse presque rien dans le temps total, alors que le gain possible est ailleurs.`],
"mock / stub": [150,
  T(125,20,"stub","tm")+L(90,60,148,60)+L(150,74,92,74)+box(20,50,70,34,"test")+box(150,50,80,34,"stub")
  +T(125,108,"renvoie une réponse","tm")+T(125,124,"préparée","tm")
  +L(260,8,260,142,"lm d","")
  +T(395,20,"mock","tm")+L(360,60,418,60)+L(420,74,362,74)+L(460,84,460,98,"a","a")+box(290,50,70,34,"test")+box(420,50,80,34,"mock")
  +T(440,116,"note les appels,","ta")+T(440,132,"puis les vérifie","ta"),
  `Les deux remplacent une vraie dépendance et répondent ce qu'on a préparé. Le mock vérifie en plus comment on l'a appelé : quelle méthode, quels arguments, combien de fois.`],
};
