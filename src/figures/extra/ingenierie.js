import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* bruit pseudo-aléatoire reproductible */
const NZ=(()=>{let s=17;return Array.from({length:51},()=>{s=(s*73+29)%101;return s/50-1;});})();
const wave=(x0,amp,noise)=>"M"+NZ.map((n,i)=>`${x0+4*i} ${(75-amp*Math.sin(i*Math.PI/12.5)-(noise?amp*0.55*n:0)).toFixed(1)}`).join(" L");
/* --- deuxième passe : aides --- */
const pump=(x,y,t,ok)=>ok?box(x,y,90,28,t,"a"):R(x,y,90,28,"n d",4)+T(x+45,y+18,t,"tm");
/* --- fin aides 2 --- */
export default {
"rétroaction": [146,
  L(82,70,106,70)+L(132,70,178,70)+L(280,70,308,70)+L(410,70,450,70)+L(355,26,355,52,"d")
  +P("M430 70 V120 H120 V84","a","a")
  +C(120,70,12,"n")+box(180,54,100,32,"correcteur")+box(310,54,100,32,"système")+box(220,106,100,28,"mesure","a")
  +T(20,74,"consigne","","start")+T(500,74,"sortie","","end")+T(156,62,"écart","tm")+T(136,100,"−","ta")
  +T(355,18,"perturbation","tm"),
  `La sortie est mesurée et retranchée de la consigne ; l'écart pilote la correction. Une perturbation se retrouve dans la mesure, donc dans la commande suivante.`],
"coefficient de sécurité": [118,
  L(40,30,440,30,"a","")+L(40,24,40,36,"a","")+L(440,24,440,36,"a","")
  +R(40,50,200,26,"n")+R(240,50,200,26,"hs")+L(440,42,440,84,"w3","")
  +T(140,67,"charge en service")+T(340,67,"marge","ta")+T(240,20,"coefficient 2","ta")
  +T(240,100,"maximum prévu","tm")+T(500,100,"la pièce cède","","end"),
  `Avec un coefficient de 2, la pièce ne cède qu'au double de la charge maximale prévue en service. La valeur 2 est un exemple.`],
"chemin des charges": [160,
  L(40,134,480,134,"","")
  +R(110,44,300,14,"n")+R(120,58,16,62,"n")+R(384,58,16,62,"n")+R(104,120,48,14,"n")+R(368,120,48,14,"n")
  +L(260,12,260,42,"a","a")+L(246,51,142,51,"a","a")+L(274,51,378,51,"a","a")
  +L(128,62,128,116,"a","a")+L(392,62,392,116,"a","a")+L(128,136,128,152,"a","a")+L(392,136,392,152,"a","a")
  +T(272,26,"charge","ta","start")+T(260,76,"plancher, poutre","tm")+T(148,96,"poteau","tm","start")+T(372,96,"poteau","tm","end")
  +T(260,128,"fondations","tm")+T(260,152,"sol","tm"),
  `Le poids posé sur le plancher passe dans la poutre, descend par les poteaux, puis rejoint le sol par les fondations.`],
"goulot d'étranglement": [136,
  L(30,70,78,70)+L(310,70,348,70)+L(440,70,488,70,"a","a")
  +[[178,70],[188,70],[198,70],[208,70],[183,61],[193,61],[203,61],[183,79],[193,79],[203,79]].map(([x,y])=>C(x,y,4,"f")).join("")
  +R(80,40,90,60,"n",4)+R(220,58,90,24,"hs",4)+R(350,46,90,48,"n",4)
  +T(125,74,"étape 1")+T(265,74,"étape 2","ta")+T(395,74,"étape 3")
  +T(125,30,"10 / h","tm")+T(265,48,"4 / h","ta")+T(395,36,"8 / h","tm")
  +T(194,104,"file","tm")+T(500,118,"sortie : 4 / h","ta","end"),
  `L'étape la moins capable fixe le débit de toute la chaîne : les pièces s'accumulent devant elle, et accélérer les autres étapes n'y change rien. Capacités illustratives.`],
"signal et bruit": [150,
  P(wave(30,13,true),"a","")+P(wave(30,13,false),"w3","")+L(240,75,276,75)
  +P(wave(290,30,true),"a","")+P(wave(290,30,false),"w3","")
  +T(30,20,"signal","","start")+T(82,20,"+ bruit","ta","start")
  +T(130,140,"mesure","tm")+T(390,140,"amplifiée","tm"),
  `Trait épais : le signal recherché. Trait fin : ce qu'on mesure, bruit compris. Amplifier grossit les deux dans la même proportion, sans rien rendre plus lisible.`],
"rendement d'un moteur thermique": [160,
  L(260,36,260,60)+L(260,98,260,122)+L(300,80,384,80,"a","a")
  +box(180,10,160,26,"source chaude")+box(220,62,80,36,"moteur")+box(180,124,160,26,"source froide")
  +T(272,53,"chaleur reçue","tm","start")+T(272,115,"chaleur rejetée","tm","start")+T(392,84,"travail","ta","start")
  +T(20,76,"rendement =","","start")+T(20,92,"travail / chaleur reçue","","start"),
  `Le moteur ne transforme en travail qu'une part de la chaleur reçue : le reste est forcément rejeté vers la source froide, d'où un rendement toujours inférieur à 1.`],
/* --- deuxième passe --- */
"redondance": [164,
  L(20,75,50,75,"","")+P("M50 75 V50 H70","","")+P("M50 75 V100 H70","a","")+P("M160 50 H180 V75","d lm","")+P("M160 100 H180 V75 H222","a","a")
  +pump(70,36,"en panne",false)+pump(70,86,"pompe 2",true)
  +T(118,16,"pannes indépendantes","tm")+T(118,140,"le débit continue","ta")
  +L(290,75,320,75,"","")+P("M320 75 V50 H340","","")+P("M320 75 V100 H340","","")+P("M430 50 H450 V75","d lm","")+P("M430 100 H450 V75 H486","d lm","")
  +L(385,156,385,114,"w3","")+L(385,86,385,64,"w3","")
  +L(378,128,392,142,"a w3","")+L(378,142,392,128,"a w3","")
  +pump(340,36,"à l'arrêt",false)+pump(340,86,"à l'arrêt",false)
  +T(385,16,"un seul câble pour deux","tm")+T(400,139,"câble coupé","ta","start"),
  `À gauche, une pompe tombe en panne et l'autre prend le relais. À droite, les deux pompes dépendent du même câble : une seule coupure les arrête ensemble, la redondance ne protège plus.`],
"modularité": [150,
  L(260,52,260,76,"a","a")
  +R(150,92,55,12,"n")+R(315,92,55,12,"n")
  +box(40,80,110,36,"module A")+box(205,80,110,36,"module B")+box(370,80,110,36,"module C")
  +box(205,20,110,30,"B′","a")+T(326,40,"remplaçant","ta","start")
  +T(177,134,"interface","tm")+T(342,134,"interface","tm"),
  `Les modules ne se touchent que par des interfaces fixées à l'avance. Tant que le remplaçant B′ respecte les mêmes interfaces, on change B sans toucher ni à A ni à C.`],
};
