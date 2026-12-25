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

"snow / ground deformation": [164,
  PG("20,70 90,70 96,100 154,100 160,70 250,70 250,100 330,100 330,70 500,70 500,112 20,112","n")
  +R(20,112,480,6,"f")+R(254,50,72,50,"n",8)
  +Array.from({length:24},(_,i)=>{const x=20+20*i,m=x+10;return R(x,126,20,12,(m>92&&m<158)||(m>250&&m<330)?"hs":"n lm");}).join("")
  +T(125,60,"trace","ta")+T(290,40,"pied")+T(430,60,"neige","tm")
  +T(20,156,"texture de hauteur : orange = enfoncé","tm","start"),
  `Vue en coupe. Ce qui s'enfonce dans la neige est noté dans une texture de hauteur (la bande du bas). La surface est abaissée là où la texture le dit, et la trace reste après le passage du pied.`],
"heightfield terrain / heightfield collision": [150,
  (()=>{const hs=[92,78,60,70,52,64,84,96],X=i=>60+60*i;
  const yq=70+(52-70)*(265-240)/60;
  return hs.map((h,i)=>L(X(i),120,X(i),h,"lm","")).join("")+L(40,120,500,120,"","")
  +hs.slice(1).map((h,i)=>L(X(i),hs[i],X(i+1),h,"","")).join("")
  +L(265,34,265,r1(yq),"a d","")+hs.map((h,i)=>C(X(i),h,4,i===3||i===4?"af":"f")).join("")
  +C(265,24,9,"hs")+C(265,r1(yq),3,"af")
  +T(300,28,"objet","ta","start")+T(60,140,"une hauteur par point de grille","tm","start");})(),
  `Le terrain en coupe : des hauteurs posées à intervalles réguliers. Pour savoir où est le sol sous l'objet, on lit les échantillons voisins (en orange) et on interpole entre eux. Sur la grille complète, ils sont quatre.`],
"foliage interaction / grass bending": [150,
  (()=>{let g="";for(let x=38;x<=484;x+=18){const dx=x-260,a=Math.abs(dx);if(a<12)continue;
    const k=Math.max(0,1-a/100),b=Math.sign(dx)*26*k,h=38-16*k;
    g+=P(`M${x} 125 Q${x} ${r1(125-h*0.6)} ${r1(x+b)} ${r1(125-h)}`,k>0?"a":"","");}
  return g+L(20,125,500,125,"","")+C(260,103,22,"n")
  +T(260,70,"personnage")+T(70,146,"au repos","tm")+T(260,146,"brins écartés","ta");})(),
  `Autour du personnage, chaque brin s'incline à l'écart, d'autant plus qu'il est proche. Plus loin, l'herbe reste droite.`],
};
