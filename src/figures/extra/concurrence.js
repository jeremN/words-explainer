import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const D=(x,y,c="n")=>C(x,y,6,c);
export default {
"hazard pointers": [160,
  L(210,40,258,40)+L(320,40,368,40)+L(160,100,268,57,"a","a")+L(404,100,312,57,"d")
  +box(150,26,60,28,"A")+box(260,26,60,28,"B","a")+box(370,26,60,28,"C")
  +box(40,100,150,30,"T1 lit B : publié","a")+box(340,100,160,30,"T2 veut libérer B")
  +T(115,150,"pointeur à risque","ta")+T(420,150,"attend : B est publié","tm"),
  `Avant de lire le nœud B, le thread T1 publie son pointeur. Tant que B figure parmi les pointeurs publiés, T2 peut le détacher de la liste mais pas libérer sa mémoire.`],
"dynamic partial-order reduction": [160,
  T(130,14,"opérations indépendantes","tm")
  +L(126,38,84,76,"","")+L(84,84,126,122,"","")+L(134,38,176,76,"lm d","")+L(176,84,134,122,"lm d","")
  +D(130,34)+D(80,80)+D(180,80,"s lm d")+D(130,126,"f")
  +T(92,52,"x = 1","","end")+T(92,114,"y = 2","","end")+T(168,52,"y = 2","tm","start")+T(168,114,"x = 1","tm","start")
  +T(130,152,"même état : un ordre suffit","tm")
  +L(260,8,260,150,"lm d","")
  +T(390,14,"opérations en conflit","tm")
  +L(386,38,344,76,"a","")+L(394,38,436,76,"a","")+L(340,86,340,120,"a","")+L(440,86,440,120,"a","")
  +D(390,34)+D(340,80)+D(440,80)+D(340,126,"af")+D(440,126,"af")
  +T(352,52,"x = 1","","end")+T(428,52,"x = 2","","start")+T(332,107,"x = 2","","end")+T(448,107,"x = 1","","start")
  +T(340,150,"x = 2","ta")+T(440,150,"x = 1","ta"),
  `Deux threads, une opération chacun. Si elles ne se gênent pas, les deux ordres mènent au même état et le second est sauté. Si elles touchent la même variable, il faut tester les deux.`],
};
