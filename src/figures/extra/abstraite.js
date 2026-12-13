import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const XS=[90,210,330,450];
export default {
"size-change termination":[156,
  [0,1,2].map(i=>L(XS[i]+13,56,XS[i+1]-13,104,i%2?"":"a",i%2?"k":"a")+L(XS[i]+13,104,XS[i+1]-13,56,i%2?"a":"",i%2?"a":"k")
    +T(XS[i]+28,54,"↓",i%2?"":"ta")+T(XS[i]+28,116,"=",i%2?"ta":"")).join("")
  +XS.map((x,i)=>ND(x,50,"x",i%2===0)+ND(x,110,"y",i%2===1)+T(x,20,"appel "+(i+1),"tm")).join("")
  +T(492,84,"…","tm")+T(250,148,"↓ : la valeur diminue","tm","end")+T(290,148,"= : elle est recopiée","tm","start"),
  `Exemple : f(x, y) appelle f(y, x − 1). Le fil orange suit une valeur d'appel en appel : elle diminue une fois sur deux. Une suite infinie d'appels la ferait décroître sans fin, ce qu'un entier naturel ne permet pas.`],
};
