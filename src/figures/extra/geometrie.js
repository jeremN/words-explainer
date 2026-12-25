import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Tissu : grille 6 × 4 suspendue par ses deux coins du haut. */
const cp=(i,j)=>[150+44*i, r1(34+24*j+16*Math.sin(Math.PI*i/5)*(1+0.25*j))];
const seg=(a,b,c="")=>L(a[0],a[1],b[0],b[1],c,"");
let cloth="";
for(let j=0;j<4;j++)for(let i=0;i<6;i++){ if(i<5)cloth+=seg(cp(i,j),cp(i+1,j)); if(j<3)cloth+=seg(cp(i,j),cp(i,j+1)); }
cloth+=seg(cp(2,1),cp(3,1),"a w3");
for(let j=0;j<4;j++)for(let i=0;i<6;i++){const [x,y]=cp(i,j), pin=j===0&&(i===0||i===5); cloth+=C(x,y,pin?5:3,"f");}
const oct=Array.from({length:8},(_,k)=>{const a=(22.5+45*k)*Math.PI/180;return r1(260+56*Math.cos(a))+","+r1(76+56*Math.sin(a));}).join(" ");
const px=(x,a)=>R(x,40,56,56,"n")+[[14,14],[42,14],[14,42],[42,42]].map(([u,v],k)=>C(x+u,40+v,7,k<a?"af":"n")).join("");
const face=cx=>C(cx,52,26,"n")+C(cx-9,44,2,"f")+C(cx+9,44,2,"f");
/* --- deuxième passe : aides --- */
/* ruban de triangles en zigzag dans un rectangle (x, y, w, h), n pointes */
const zz=(x,y,w,h,n,c="")=>R(x,y,w,h,c?"hs":"n")+P("M"+Array.from({length:n+1},(_,i)=>r1(x+w*i/n)+" "+(i%2?y:y+h)).join(" L"),c,"");
const strand=i=>{const x=300+11.5*i, b=10*Math.sin(i*1.7), e=6*Math.sin(i*2.9+1);return P(`M${r1(x)} 42 Q${r1(x+b)} 84 ${r1(x+e)} ${r1(118+4*Math.sin(i*4.1))}`,"a","");};
const card=x=>PG(`${x},42 ${x+50},42 ${x+42},120 ${x-8},120`,"n")+[12,25,38].map(u=>L(x+u,46,x+u-7,116,"lm","")).join("");
/* --- fin aides 2 --- */
export default {
"alpha testing vs alpha blending":[128,
  [0,1,2,3,4,5,6,7].map(i=>R(30+22*i,40,22,34,i<4?"f":"n")).join("")
  +[1,.85,.7,.55,.4,.25,.1,0].map((o,i)=>`<rect class="af" x="${300+22*i}" y="40" width="22" height="34" opacity="${o}"/>`).join("")+R(300,40,176,34,"s a")
  +T(118,26,"test alpha")+T(388,26,"mélange alpha","ta")
  +T(118,96,"gardé ou rejeté : bord dur","tm")+T(118,114,"aucun tri","tm")
  +T(388,96,"dosé : vraie transparence","ta")+T(388,114,"tri du fond vers l'avant","ta"),
  `Le même bord de texture, pixel par pixel. Le test tranche en tout ou rien ; le mélange dose chaque pixel, mais oblige à dessiner du fond vers l'avant.`],
"alpha to coverage":[134,
  px(60,1)+px(175,2)+px(290,3)+px(405,4)
  +T(88,28,"alpha 25 %","tm")+T(203,28,"alpha 50 %","tm")+T(318,28,"alpha 75 %","tm")+T(433,28,"alpha 100 %","tm")
  +T(88,116,"1 sur 4","ta")+T(203,116,"2 sur 4","ta")+T(318,116,"3 sur 4","ta")+T(433,116,"4 sur 4","ta"),
  `Chaque carré est un pixel avec ses échantillons MSAA (ici 4). Plus le pixel est opaque, plus il couvre d'échantillons : le bord est adouci sans tri.`],
"cloth simulation":[162,
  cloth+L(440,40,440,92)+T(440,110,"gravité","tm")+L(40,84,104,84)+T(72,74,"vent","tm")
  +T(150,20,"point fixe","tm")+T(370,20,"point fixe","tm")+T(260,152,"contrainte de longueur","ta"),
  `Le tissu est une grille de points. Chaque lien garde sa longueur ; la gravité et le vent déplacent les points, et la forme en découle.`],
"skinning / blend shapes":[146,
  PG("40,74 56,65 130,74 56,83","n")+PG("130,74 148.3,74.8 206,36 140.3,58.8","n")
  +P("M36 50 H118 L195 14","w3","")+P("M36 98 H142 L217 58","w3","")
  +L(118,50,95,71,"a d","")+L(118,50,158,61,"a d","")+C(130,74,4,"f")+C(118,50,5,"af")
  +T(80,118,"os 1","tm")+T(226,44,"os 2","tm","start")+T(130,138,"skinning : point lié aux os")
  +face(318)+face(396)+face(474)+P("M306 62 H330","","")+P("M384 58 Q396 76 408 58","","")+P("M462 60 Q474 69 486 60","a w3","")
  +T(357,56,"+")+L(426,52,444,52)
  +T(318,98,"neutre","tm")+T(396,98,"sourire","tm")+T(474,98,"mélange","ta")+T(396,138,"blend shapes : mélange"),
  `À gauche, un point de la peau (trait épais) suit les deux os auxquels il est attaché. À droite, une expression obtenue en dosant deux formes sculptées.`],
"silhouette detail":[150,
  C(260,76,56,"s d lm")+PG(oct,"n a w3")
  +[[236,56],[262,48],[284,70],[244,84],[270,96],[228,100],[290,100]].map(([x,y])=>P(`M${x} ${y} q6 -8 12 0`,"lm","")).join("")
  +L(128,74,222,74,"lm","")+L(418,74,316,74,"a","a")
  +T(20,70,"relief simulé","tm","start")+T(20,86,"par la texture","tm","start")
  +T(500,70,"contour","ta","end")+T(500,86,"en facettes","ta","end")+T(260,146,"en pointillé : la forme ronde voulue","tm"),
  `La texture de relief habille l'intérieur, mais ne déplace aucun point : le contour révèle le petit nombre de triangles.`],
"bevelled edges / edge wear":[150,
  R(60,50,110,74,"n")+PG("250,124 250,50 346,50 360,64 360,124","n")+L(346,50,360,64,"a w","")
  +L(400,12,357,55)+T(408,18,"lumière","tm","start")
  +T(374,66,"reflet et usure","ta","start")
  +T(115,144,"arête vive : trop parfaite","tm")+T(305,144,"petit chanfrein","ta"),
  `Vue en coupe du coin d'un objet. Une arête parfaitement vive n'existe pas dans le réel ; un petit chanfrein offre une facette qui accroche la lumière et où l'usure se concentre.`],
/* --- deuxième passe --- */
"virtualized geometry / meshlets":[168,
  L(240,46,170,68,"","")+L(280,46,350,68,"","")+L(150,94,125,116,"","")+L(190,94,215,116,"","")+L(330,94,305,116,"","")+L(370,94,395,116,"","")
  +zz(220,20,80,26,2)+zz(130,68,80,26,4,"a")+zz(310,68,80,26,4)
  +zz(85,116,80,26,8)+zz(175,116,80,26,8)+zz(265,116,80,26,8,"a")+zz(355,116,80,26,8,"a")
  +T(20,37,"grossier","tm","start")+T(20,133,"fin","tm","start")+T(500,85,"dessinés","ta","end")
  +T(170,160,"loin de la caméra","tm")+T(350,160,"près de la caméra","tm"),
  `Le même modèle en paquets de triangles, du plus grossier au plus fin. Le moteur ne dessine que les paquets en orange : un niveau grossier suffit au loin, le niveau fin sert de près.`],
"hair and fur strands":[150,
  L(40,42,225,42,"w3","")+L(290,42,480,42,"w3","")+card(60)+card(112)+card(164)
  +Array.from({length:16},(_,i)=>strand(i)).join("")
  +T(132,22,"plaques texturées","tm")+T(385,22,"vrais brins","ta")
  +T(132,140,"quelques polygones plats","tm")+T(385,140,"une courbe par brin","ta"),
  `Deux façons de représenter une chevelure : à gauche, quelques plaques plates portant une image de cheveux ; à droite, chaque brin est une courbe simulée et éclairée pour elle-même.`],

"gaussian splatting (3dgs)": [150,
  (()=>{const E=(cx,cy,rx,ry,rot,c)=>`<ellipse class="${c}" fill-opacity="0.6" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})"/>`;
  return E(300,40,26,10,20,"n lm")+E(420,104,30,12,-30,"n lm")+E(180,108,22,9,10,"n lm")+E(370,36,18,8,-15,"n lm")
  +E(210,72,30,14,-25,"hs")+E(300,74,22,16,35,"hs")+E(400,70,34,13,10,"hs")
  +L(48,72,470,72,"","k")+C(40,72,5,"f")
  +T(40,96,"caméra","tm")+T(100,60,"un pixel","tm")
  +T(300,138,"taches traversées, mélangées dans l'ordre","ta");})(),
  `La scène est un nuage de taches floues. Pour un pixel, on mélange celles que son rayon traverse (en orange), de la plus proche à la plus lointaine. Les autres ne comptent pas pour ce pixel.`],
"vertex animation textures (vat)": [156,
  (()=>{let g="";for(let j=0;j<5;j++)for(let i=0;i<8;i++)g+=R(40+20*i,40+16*j,20,16,j===2?"hs":"n");
  const vy=i=>Math.round(80-22*Math.sin(i*0.9+0.4));
  let m="";for(let i=0;i<7;i++)m+=L(290+27*i,vy(i),290+27*(i+1),vy(i+1),"a","");
  m+=L(290,112,479,112,"d lm","");
  for(let i=0;i<8;i++)m+=C(290+27*i,112,2.5,"f")+L(290+27*i,112,290+27*i,vy(i),"lm","")+C(290+27*i,vy(i),4,"af");
  return g+L(206,80,278,80,"a","a")+m
  +T(120,30,"colonne = sommet","tm")+T(120,140,"ligne = image","tm")+T(242,70,"lecture","ta")
  +T(385,30,"sommets déplacés","ta")+T(385,140,"pointillé : repos","tm");})(),
  `Chaque ligne de la texture contient la position de tous les sommets à une image de l'animation. Le vertex shader lit la ligne de l'instant courant (en orange) et place les sommets en conséquence.`],
"flipbook animation / sprite sheets": [156,
  (()=>{let g="";for(let k=0;k<16;k++){const x=40+26*(k%4),y=22+26*Math.floor(k/4);g+=R(x,y,26,26,k===6?"hs":"n")+C(x+13,y+13,1.5+k*0.6,k===6?"af":"f");}
  return g+L(150,74,290,74,"a","a")+R(300,34,80,80,"hs")+C(340,74,15.3,"af")
  +T(92,146,"une texture, 16 images","tm")+T(220,64,"UV décalés","ta")+T(340,134,"image 7 affichée","ta");})(),
  `Les seize images de l'animation tiennent dans une seule texture. À chaque instant, on décale les coordonnées UV pour n'afficher qu'une case, ici la septième.`],
"sprite stacking": [156,
  (()=>{const sl=(cx,cy,c)=>PG(`${cx-44},${cy} ${cx-12},${cy-14} ${cx+44},${cy-4} ${cx+12},${cy+10}`,c);
  let a="",b="";for(let i=0;i<4;i++)a+=sl(130,116-26*i,i===3?"hs":"n");
  for(let i=0;i<8;i++)b+=sl(380,112-6*i,i===7?"hs":"n");
  return a+b+L(196,74,316,74,"","k")
  +T(130,146,"tranches dessinées","tm")+T(380,146,"empilées avec décalage","ta");})(),
  `À gauche, les tranches de l'objet, une par niveau de hauteur (vue éclatée). À droite, les mêmes tranches dessinées l'une sur l'autre avec quelques pixels de décalage : l'empilement donne l'illusion d'un volume.`],
};
