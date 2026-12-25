import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Barres verticales centrées sur la ligne y : forme d'onde schématique. */
const bars=(x0,st,hs,y,c="")=>hs.map((h,i)=>L(x0+st*i,r1(y-h),x0+st*i,r1(y+h),c,"")).join("");
const SEC=[20,34,26,30,14];
export default {
"spatial audio / hrtf": [150,
  L(402,107,292,83,"a","a")+P("M402 113 Q300 142 238 94","d","k")
  +C(260,80,26,"n")+PG("254,56 260,46 266,56","n")+R(230,72,6,16,"n",3)+R(284,72,6,16,"hs",3)
  +C(410,110,8,"hs")+T(426,114,"source","","start")+T(260,36,"avant","tm")
  +T(350,84,"direct","ta")+T(214,84,"filtré par la tête","tm","end"),
  `Tête vue de dessus. Le son d'une source n'arrive pas de la même façon aux deux oreilles ; cet écart, propre à chaque direction, est ce que le rendu au casque reproduit.`],
"reverb zones / convolution reverb": [150,
  L(30,76,110,76,"lm","")+bars(46,7,SEC,76)
  +T(160,80,"∗")+L(200,76,330,76,"lm","")+bars(206,8,Array.from({length:15},(_,i)=>36*Math.exp(-i/4)),76,"a")
  +T(350,80,"=")+L(376,76,496,76,"lm","")+bars(382,6,Array.from({length:19},(_,i)=>i<5?SEC[i]:22*Math.exp(-(i-5)/4.5)),76)
  +T(70,134,"son sec","tm")+T(265,134,"empreinte du lieu","ta")+T(436,134,"son dans ce lieu","tm"),
  `La réverbération par convolution combine le son sec avec la réponse enregistrée d'un vrai lieu : le son en ressort avec la traîne de ce lieu.`],
"doppler effect": [152,
  [1,2,3].map(i=>C(270-10*i,72,20*i,"s")).join("")+C(270,72,5,"af")+L(276,72,326,72,"a","a")
  +C(60,72,6,"n")+C(460,72,6,"n")
  +T(105,146,"s'éloigne : plus grave","tm")+T(415,146,"s'approche : plus aigu","ta"),
  `La source avance vers la droite pendant qu'elle émet : les fronts d'onde se tassent devant elle et s'espacent derrière.`],
"ambience beds": [136,
  T(20,46,"nappe","","start")+R(110,32,380,20,"n")+[205,300,395].map(x=>L(x,32,x,52,"d","")).join("")+T(157,24,"une boucle","tm")
  +T(20,90,"ponctuels","ta","start")+[128,214,238,331,402,455].map(x=>R(x,76,10,20,"hs")).join("")
  +L(110,112,490,112,"","k")+T(110,129,"temps","tm","start"),
  `Le fond tourne en boucle sans interruption ; par-dessus, des sons isolés tombent à des instants tirés au hasard.`],
"randomized variation (pitch, volume)": [146,
  L(120,45,470,45,"d lm","")+L(120,100,470,100,"d lm","")
  +T(20,49,"répété","","start")+[0,1,2,3,4,5,6,7].map(i=>C(140+44*i,45,6,"f")).join("")
  +T(20,104,"varié","ta","start")+[[-8,5],[5,7],[-3,4],[9,6],[-6,8],[2,5],[7,4],[-4,7]].map(([dy,r],i)=>C(140+44*i,100+dy,r,"af")).join("")
  +T(295,138,"haut-bas : hauteur · taille : volume","tm"),
  `Chaque point est un déclenchement du même son. En haut, huit copies identiques ; en bas, hauteur et volume bougent un peu à chaque fois.`],
"audio lod": [156,
  [[140,28],[172,50],[204,24],[198,64]].map(([x,y])=>L(x,y,58,73,"lm","")+C(x,y,5,"f")).join("")
  +L(402,103,60,79,"a w3","")+C(430,105,28,"s a d")+[[418,96],[440,94],[430,108],[416,114],[444,116]].map(([x,y])=>C(x,y,4,"f")).join("")
  +C(50,76,8,"n")+T(50,104,"auditeur","tm")
  +T(170,146,"près : sources séparées","tm")+T(400,150,"loin : une seule source","ta"),
  `Les sons proches sont joués un par un. Le groupe lointain est fusionné et joué comme une seule source.`],
"sound priority / voice limiting": [140,
  [0,1,2,3].map(i=>C(68+70*i,67,12,"hs")).join("")+[0,1,2].map(j=>C(360+50*j,67,12,"s d")).join("")
  +L(320,26,320,96,"a w3","")+T(320,18,"limite","ta")+T(173,40,"gardent leur voix","ta")+T(410,40,"coupés","tm")
  +L(40,112,480,112,"","k")+T(40,130,"priorité décroissante","tm","start"),
  `Exemple avec quatre voix disponibles : les sons sont classés, les quatre premiers sont joués, les autres perdent leur voix.`],
"audio ducking": [150,
  AX(60,125,480,20)+P("M200 125 V60 H360 V125","a w3","")
  +P("M60 45 H180 C195 45 200 95 215 95 H345 C360 95 365 45 380 45 H470","w3","")
  +T(110,37,"musique")+T(280,52,"dialogue","ta")+T(280,114,"musique baissée","tm")
  +T(20,14,"volume","tm","start")+T(480,142,"temps →","tm","end"),
  `Dès que le dialogue commence, la musique descend d'elle-même ; elle remonte quand il s'arrête.`],
"mix buses / mixer snapshots": [140,
  [60,124,188,330,394,458].map((x,i)=>L(x,36,x,110,"lm","")+T(x,128,["musique","voix","effets"][i%3],"tm")
    +R(x-10,[46,46,46,46,76,96][i],20,8,i>3?"hs":"f")).join("")
  +L(236,72,290,72,"a","a")+T(263,62,"fondu","ta")+T(124,20,"snapshot Jeu")+T(394,20,"snapshot Pause","ta"),
  `Chaque curseur est un bus, qui règle tous les sons d'une famille. Un snapshot mémorise la position de tous les curseurs ; passer de l'un à l'autre fait glisser le mixage. Réglages d'exemple.`],
"distance attenuation / rolloff curves": [156,
  AX(60,130,480,22)+L(130,130,130,40,"d lm","")+L(420,130,420,40,"d lm","")
  +P("M60 40 H130 L420 130","","")+P("M130 40 C170 100 300 108 420 112","a w3","")+L(420,112,420,130,"a w3","")
  +T(310,84,"linéaire","","start")+T(150,118,"inverse","ta","start")+T(430,124,"coupure","ta","start")
  +T(130,148,"distance min","tm")+T(420,148,"distance max","tm")+T(20,16,"volume","tm","start"),
  `Plein volume jusqu'à la distance minimale, silence à la distance maximale. La courbe inverse, plus proche du réel, n'atteint pas zéro : le son se coupe net au bout.`],
"rtpc / game parameters": [146,
  AX(70,120,470,24)+L(274,120,274,70,"d","")+L(268,63,78,63,"d","k")
  +P("M70 110 C200 108 260 40 460 34","a w3","")+C(274,63,5,"af")
  +T(470,138,"régime moteur (valeur du jeu)","tm","end")+T(20,16,"hauteur du son","tm","start"),
  `Le jeu publie une valeur, ici le régime moteur. La courbe dessinée par le sound designer la convertit en propriété du son, ici la hauteur. Courbe d'exemple.`],
"stinger": [136,
  R(90,50,390,26,"n")+[150,210,270,330,390,450].map(x=>L(x,50,x,76,"lm","")).join("")
  +L(235,22,235,48)+P("M235 76 V99 H268","a d","a")+R(270,88,90,22,"hs")
  +T(20,67,"musique","","start")+T(235,16,"événement")+T(315,103,"stinger","ta")+T(315,126,"part sur la pulsation suivante","ta"),
  `L'événement tombe entre deux pulsations (traits gris). Le stinger attend la suivante pour partir, par-dessus la musique qui continue.`],
};
