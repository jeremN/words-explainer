import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
const TAU=2*Math.PI;
const tr=x=>12*Math.sin(TAU*(x-110)/300),br=x=>6*Math.sin(TAU*(x-110)/80),lf=x=>3*Math.sin(TAU*(x-110)/16);
const gy=x=>104-4*(x-150)/110;
const blade=(x,b,h)=>PG(`${x-4},130 ${x+4},130 ${x+b*0.4+3},${130-h*0.5} ${x+b},${130-h} ${x+b*0.4-3},${130-h*0.5}`,"n");

export default {
"wind animation (trunk, branch, leaf)": [164,
  T(20,34,"tronc","","start")+T(20,66,"branches","","start")+T(20,92,"feuilles","","start")+T(20,132,"total","ta","start")
  +F(110,480,x=>30-tr(x))+F(110,480,x=>62-br(x))+F(110,480,x=>88-lf(x),"",1)+F(110,480,x=>128-tr(x)-br(x)-lf(x),"a w3",1)
  +T(480,158,"temps →","tm","end"),
  `Trois oscillations de rythmes différents : lente et ample pour le tronc, moyenne pour les branches, rapide et fine pour les feuilles. Leur somme donne le mouvement d'une feuille.`],
"grass blades": [154,
  L(30,130,220,130,"","")+R(50,36,120,94,"s d")
  +Array.from({length:11},(_,k)=>L(62+9*k,130,62+9*k+((k*5)%3-1)*6,58+(k*11)%34,"","")).join("")
  +L(290,130,490,130,"","")
  +PG("330,130 342,130 345,100 351,72 356,46 342,72 334,100","hs")+L(334,100,345,100,"a","")+L(342,72,351,72,"a","")+L(330,130,345,100,"a","")+L(334,100,351,72,"a","")
  +blade(390,-14,56)+blade(418,10,70)+blade(446,-6,48)+blade(470,12,62)
  +T(110,148,"touffe peinte sur plaque","tm")+T(390,148,"un brin = quelques triangles","ta"),
  `À gauche, l'ancienne méthode : une touffe dessinée sur un rectangle plat. À droite, chaque brin est une petite forme à part entière, que le GPU génère et anime.`],
"procedural scattering": [160,
  P("M30 126 L110 122 L150 104 L260 100 L330 44 L480 40","w3","")+L(30,116,123,116,"","")
  +[130,138,146].map(x=>L(x,r1(113-(x-130)*0.45),x,r1(97-(x-130)*0.45),"a","")+C(x,r1(95-(x-130)*0.45),2,"af")).join("")
  +[180,214,246].map(x=>PG(`${x-9},${r1(gy(x))} ${x+9},${r1(gy(x))} ${x},${r1(gy(x)-32)}`,"hs")).join("")
  +PG("276,88 286,74 296,78 292,90","hs")+PG("300,68 308,54 318,56 316,66","hs")
  +[350,365,380,395,410,425,440,455,470].map(x=>L(x,r1(44-4*(x-330)/150),x,r1(37-4*(x-330)/150),"a","")).join("")
  +T(40,108,"eau","tm","start")+T(124,60,"bord de l'eau :","tm")+T(124,76,"roseaux","ta")
  +T(214,40,"terrain plat :","tm")+T(214,56,"arbres","ta")
  +T(346,88,"pente forte :","tm","start")+T(346,104,"rochers","ta","start")+T(480,24,"altitude : herbe rase","tm","end"),
  `Le terrain vu en coupe. Chaque élément se place tout seul là où ses règles sont remplies : pente, altitude, proximité de l'eau. Règles données à titre d'exemple.`],
"erosion / hydrology": [150,
  P("M60 30 L300 120","d lm","")+P("M60 30 C110 80 190 118 300 120 H480","w3","")
  +`<path class="hs" d="M300 120 Q365 92 450 120 Z"/>`+P("M84 40 C122 80 186 106 276 111","a","a")
  +T(196,60,"ruissellement","ta","start")+T(70,128,"relief creusé","tm","start")+T(375,140,"sédiments déposés","ta")+T(330,40,"pointillé : avant","tm","start"),
  `Une pente vue en coupe, avant et après. L'eau qui ruisselle creuse le haut de la pente et dépose en bas ce qu'elle a arraché.`],
};
