import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const rvPts=[[218,14],[222,40],[228,52],[225,60],[242,78],[233,84],[237,92],[232,100],[238,112],[227,124],[216,146]];
const rvCR=p=>{let d="";for(let i=0;i<p.length-1;i++){const a=p[Math.max(i-1,0)],b=p[i],c=p[i+1],e=p[Math.min(i+2,p.length-1)];
  d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]} ${c[1]}`;}return d;};
const rvR=rvPts.map(([x,y])=>[520-x,y]).reverse();
const rvVase=`<path class="hs" d="M218 14${rvCR(rvPts)} L${rvR[0][0]} ${rvR[0][1]}${rvCR(rvR)} Z"/>`;
const tvP=[0,0,4,4,5,5,4], tvO=[1,2,5,3,6,3];
export default {
"consonance et dissonance":[150,
  [30,130,230,290,390,490].map(x=>L(x,22,x,118,"lm d","")).join("")
  +[[30,45,1,""],[30,95,2,"a"],[290,45,2,""],[290,95,3,"a"]].map(([x0,cy,k,c])=>P("M"+[...Array(81)].map((_,i)=>`${(x0+i*2.5).toFixed(1)} ${(cy-16*Math.sin(Math.PI*k*i/40)).toFixed(1)}`).join(" L"),c,"")).join("")
  +T(130,140,"octave : 2 pour 1","tm")+T(390,140,"quinte : 3 pour 2","tm"),
  `Dans les intervalles les plus consonants, les fréquences sont en rapport simple : les deux vibrations retombent ensemble très souvent.`],
"tension et résolution":[150,
  AX(40,120,480,20)
  +P("M70 105 C180 105 250 36 330 36","","")+P("M330 36 C370 36 400 105 438 105","a","a")
  +C(70,105,4,"f")+C(330,36,5,"af")+C(442,105,4,"f")
  +T(46,28,"tension","tm","start")+T(170,64,"attente","tm")+T(330,24,"dominante","ta")+T(404,64,"résolution","ta","start")
  +T(70,138,"tonique","tm")+T(442,138,"tonique","tm"),
  `L'accord de dominante crée une attente que le retour à la tonique vient satisfaire. Allure schématique.`],
"rythme et mesure":[160,
  [34,80,126].map(y=>[160,325,490].map(x=>L(x,y-14,x,y+14,"","")).join("")).join("")
  +[0,1].map(m=>[0,1,2].map(i=>C(160+165*m+27.5+55*i,34,i?4:8,i?"n":"f")+T(160+165*m+27.5+55*i,58,i+1,"tm")).join("")).join("")
  +[0,1].map(m=>[0,1,2,3].map(i=>C(160+165*m+20.6+41.25*i,80,i?4:8,i?"n":"f")+T(160+165*m+20.6+41.25*i,104,i+1,"tm")).join("")).join("")
  +[0,1].map(m=>[0,1,2,3].map(i=>C(160+165*m+20.6+41.25*i,126,i===0||i===3?8:4,i===0?"f":i===3?"af":"n")+T(160+165*m+20.6+41.25*i,150,i+1,i===3?"ta":"tm")).join("")).join("")
  +T(20,38,"valse : 3 temps","","start")+T(20,84,"marche : 4 temps","","start")+T(20,130,"syncope","ta","start"),
  `La mesure fixe le retour régulier des temps forts (gros points). La syncope déplace un accent sur un temps faible.`],
"contrepoint":[150,
  L(224,26,224,124,"lm d","")
  +[0,1,2,0,0,1,2,0,2,3,4,4,2,3,4,4].map((p,i)=>L(80+18*i,62-6*p,94+18*i,62-6*p,"w3","")).join("")
  +[0,1,2,0,0,1,2,0,2,3,4,4].map((p,i)=>L(224+18*i,116-6*p,238+18*i,116-6*p,"a w3","")).join("")
  +T(20,58,"voix 1","","start")+T(20,112,"voix 2","ta","start")+T(224,142,"entrée décalée","ta")+T(384,58,"…","tm")+T(450,112,"…","tm"),
  `Dans un canon comme « Frère Jacques », la seconde voix reprend la même mélodie en décalé : deux lignes indépendantes se superposent.`],
"perspective linéaire":[160,
  L(20,60,500,60,"lm","")+L(40,158,260,60,"lm d","")+L(40,10,260,60,"lm d","")
  +L(150,158,260,60,"","")+L(370,158,260,60,"","")
  +[150,120,97,81,71].map(y=>L(260-110*(y-60)/98,y,260+110*(y-60)/98,y,"","")).join("")
  +[70,130,178,212].map(x=>L(x,158-(x-40)*98/220,x,10+(x-40)*50/220,"w3","")).join("")
  +C(260,60,4,"af")+T(272,44,"point de fuite","ta","start")+T(498,54,"ligne d'horizon","tm","end")+T(372,112,"loin = petit","tm","start"),
  `Les lignes parallèles convergent vers un point de fuite placé sur l'horizon, et les objets rapetissent en s'éloignant.`],
"couleurs complémentaires":[170,
  C(150,85,55,"s")+L(197.6,57.5,102.4,112.5,"lm d","")+L(197.6,112.5,102.4,57.5,"lm d","")+L(150,30,150,140,"a w3","")
  +[[150,30],[197.6,57.5],[197.6,112.5],[150,140],[102.4,112.5],[102.4,57.5]].map(([x,y],i)=>C(x,y,5,i%3?"n":"af")).join("")
  +T(150,18,"rouge","ta")+T(150,160,"vert","ta")+T(208,56,"orange","","start")+T(208,120,"jaune","","start")+T(92,120,"bleu","","end")+T(92,56,"violet","","end")
  +T(300,62,"face à face sur le cercle","ta","start")+T(300,90,"mélangées : gris","tm","start")+T(300,110,"côte à côte : contraste","tm","start"),
  `Sur le cercle chromatique des peintres, chaque couleur fait face à sa complémentaire : rouge et vert, orange et bleu, jaune et violet.`],
"espace négatif":[168,
  R(180,14,160,132,"f")+rvVase
  +T(260,34,"vase","ta")+T(170,84,"profil","","end")+T(350,84,"profil","","start")
  +T(260,162,"le vide entre les deux profils","tm"),
  `Le vase de Rubin : l'espace laissé vide entre deux profils qui se font face dessine lui-même une figure.`],
"thème et variations":[150,
  P("M"+tvP.map((p,i)=>`${130+50*i} ${62-5*p}`).join(" L"),"lm","")
  +P("M"+tvP.map((p,i)=>`${130+50*i} ${122-5*p}`+(i<6?` L${155+50*i} ${122-5*tvO[i]}`:"")).join(" L"),"lm","")
  +tvP.map((p,i)=>C(130+50*i,62-5*p,5,"af")+C(130+50*i,122-5*p,5,"af")).join("")
  +tvO.map((p,i)=>C(155+50*i,122-5*p,3,"f")).join("")
  +T(20,56,"thème","","start")+T(20,116,"variation","","start")
  +T(280,144,"en orange : les notes du thème, toujours là","ta"),
  `La variation ajoute des notes et change le dessin, mais les notes du thème restent en place et le laissent reconnaissable. Contour de « Ah ! vous dirai-je, maman » ; ornements illustratifs.`],
};
