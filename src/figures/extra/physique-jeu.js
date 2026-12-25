import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Cellules de Voronoi exactes : on rogne le rectangle par la médiatrice de chaque paire de points. */
const SITES=[[28,22],[84,16],[146,30],[52,62],[112,58],[160,78],[30,90],[96,92]];
const clip=(poly,a,b,c)=>{const o=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],dp=a*p[0]+b*p[1]-c,dq=a*q[0]+b*q[1]-c;
  if(dp<=0)o.push(p);if((dp<0&&dq>0)||(dp>0&&dq<0)){const t=dp/(dp-dq);o.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}}return o;};
const CELLS=SITES.map((s,i)=>SITES.reduce((poly,o,j)=>j===i?poly:clip(poly,o[0]-s[0],o[1]-s[1],(o[0]*o[0]+o[1]*o[1]-s[0]*s[0]-s[1]*s[1])/2),[[0,0],[180,0],[180,100],[0,100]]));
const pts=(poly,ox,oy,k=1,cx=0,cy=0)=>poly.map(([x,y])=>(ox+cx+(x-cx)*k).toFixed(1)+","+(oy+cy+(y-cy)*k).toFixed(1)).join(" ");
const voro=()=>CELLS.map(c=>PG(pts(c,40,24),"n")).join("")+SITES.map(([x,y])=>C(40+x,24+y,2.5,"f")).join("")
  +CELLS.map((c,i)=>{const cx=c.reduce((a,p)=>a+p[0],0)/c.length,cy=c.reduce((a,p)=>a+p[1],0)/c.length;
    return PG(pts(c,300+(cx-90)*0.14,24+(cy-50)*0.14,0.86,cx,cy),i===4?"hs":"n");}).join("");
const SPH=[[70,40],[104,34],[150,44],[196,38],[60,74],[92,66],[128,84],[168,70],[204,82],[78,108],[116,112],[152,104],[190,112],[140,62]];
const FLP=[[312,44],[340,58],[372,40],[398,62],[430,46],[452,60],[318,92],[350,100],[384,84],[412,98],[446,90],[366,70]];
export default {
"broad phase / narrow phase": [150,
  R(56,54,48,48,"s d")+R(86,50,54,54,"s d")+R(194,84,32,32,"s d lm")+R(86,54,18,40,"as")
  +C(80,78,24,"s")+PG("86,104 140,104 140,50","s")+C(210,100,16,"n")
  +L(244,76,290,76)
  +C(370,78,36,"n")+PG("379,117 460,117 460,36","n")+L(394,102,372,80,"a","a")+C(394,102,4,"af")
  +T(100,22,"broad phase","tm")+T(100,38,"boîtes englobantes","tm")+T(98,128,"paire gardée","ta")+T(210,136,"écartée","tm")
  +T(400,22,"narrow phase","tm")+T(400,140,"contact et normale","ta"),
  `Les boîtes englobantes de deux objets se recouvrent (zone orange) : seule cette paire passe au test exact, qui donne le point de contact et la normale. Le troisième objet est écarté sans calcul.`],
"separating axis theorem (sat)": [150,
  [100,200,290,400].map(x=>L(x,30,x,118,"d lm","")).join("")
  +PG("100,70 130,30 180,34 200,66 150,92","n")+PG("290,50 340,24 400,60 350,90","n")
  +L(40,118,480,118,"lm","")+L(100,118,200,118,"w","")+L(290,118,400,118,"w","")+L(200,118,290,118,"a w3","")
  +T(150,64,"A")+T(346,60,"B")+T(150,138,"ombre de A","tm")+T(345,138,"ombre de B","tm")+T(245,108,"écart","ta")+T(476,108,"axe","tm","end"),
  `Les deux polygones projetés sur un axe : leurs ombres ne se recouvrent pas. Un seul axe de ce genre suffit à prouver qu'ils ne se touchent pas.`],
"island sleeping": [144,
  L(20,120,500,120,"w3","")
  +R(70,50,90,70,"s d lm",6)+R(80,90,30,30,"n")+R(112,90,30,30,"n")+R(96,60,30,30,"n")
  +R(320,50,90,70,"s d a",6)+R(330,90,30,30,"hs")+R(362,90,30,30,"hs")+R(346,60,30,30,"hs")
  +L(268,34,304,52,"a","a")+C(312,56,7,"af")
  +T(115,38,"île endormie","tm")+T(115,138,"plus simulée","tm")+T(365,38,"île réveillée","ta")+T(365,138,"simulée en bloc","ta")+T(262,26,"choc","ta","end"),
  `Deux piles de caisses, donc deux îles. Celle de gauche est immobile et dort ; celle de droite vient de recevoir un choc, et toutes ses caisses sont réveillées ensemble.`],
"shape cast / sweep test": [156,
  R(300,14,16,24,"f")+R(300,52,16,24,"f")+L(60,45,470,45)+C(60,45,4,"f")
  +R(300,86,16,24,"f")+R(300,124,16,24,"f")+R(60,103,226,28,"as")+C(60,117,14,"s")+C(286,117,14,"hs")+L(80,117,262,117,"a d","a")
  +T(500,33,"rayon : passe","tm","end")+T(500,100,"sphère : bloquée","ta","end")+T(20,22,"raycast","tm","start")+T(20,92,"sphere cast","tm","start")
  +T(326,121,"fente","tm","start"),
  `La même fente dans un mur. Le rayon, sans épaisseur, la traverse ; la sphère balayée le long du même trajet s'arrête contre le mur.`],
"restitution and friction (physics materials)": [150,
  L(30,30,490,30,"d lm","")+L(30,120,490,120,"w3","")
  +[90,230,380].map(x=>C(x,30,6,"s")+L(x,38,x,104)).join("")
  +C(90,114,6,"af")
  +P("M230 114 Q255 72 280 114","a w3","")+C(280,114,6,"af")
  +P("M380 114 Q410 -54 440 114","a w3","")+C(440,114,6,"af")
  +T(90,140,"restitution 0")+T(255,140,"0,5")+T(410,140,"1")+T(486,22,"hauteur de chute","tm","end"),
  `Trois billes lâchées de la même hauteur, cas idéal. À 0, la bille ne rebondit pas ; à 0,5, elle repart deux fois moins vite et remonte au quart ; à 1, elle retrouve sa hauteur de départ.`],
"raycast vehicle / suspension": [160,
  P("M20 140 H300 L330 122 H400 L430 140 H500","w3","")
  +L(190,78,190,140,"d","")+L(350,78,350,122,"d","")
  +C(190,124,16,"s")+C(350,106,16,"s")
  +R(130,44,280,34,"n",6)+T(270,65,"châssis")
  +L(190,42,190,28,"a","a")+L(350,42,350,10,"a","a")
  +T(180,34,"faible","ta","end")+T(362,24,"poussée forte","ta","start")
  +T(214,104,"rayon","tm","start")+T(365,138,"bosse","tm")+T(24,132,"sol","tm","start"),
  `Un rayon par roue mesure la distance au sol. Sur la bosse, le rayon est plus court, donc le ressort plus comprimé et la poussée sur le châssis plus forte. Les cercles ne sont que l'habillage des roues.`],
"buoyancy": [170,
  L(20,80,500,80,"","")+PG("150,67 366,93 366,115 150,89","n")
  +L(160,108,160,96,"a","a")+L(258,132,258,108,"a","a")+L(356,156,356,120,"a","a")
  +C(160,90,4,"af")+C(258,102,4,"af")+C(356,114,4,"af")
  +T(24,72,"surface de l'eau","tm","start")+T(344,152,"plus profond : pousse plus","ta","end")+T(148,112,"peu immergé","tm","end"),
  `Un radeau incliné et ses trois points de flottaison. Chaque point reçoit une poussée vers le haut proportionnelle à sa profondeur, ce qui redresse le radeau.`],
"fracture / destruction (voronoi)": [150,
  voro()+L(232,74,284,74)
  +T(130,142,"points semés, cellules","tm")+T(390,142,"un morceau par cellule","ta"),
  `À gauche, des points semés dans le bloc et les cellules de Voronoi qu'ils définissent : chaque zone est plus proche de son point que des autres. À droite, chaque cellule devient un morceau séparé.`],
"fluid simulation (sph / flip)": [150,
  C(140,62,34,"as")+SPH.map(([x,y],i)=>C(x,y,4,i===13?"af":"f")).join("")+C(140,62,34,"s a d")
  +[300,340,380,420,460].map(x=>L(x,30,x,110,"lm","")).join("")+[30,70,110].map(y=>L(300,y,460,y,"lm","")).join("")
  +FLP.map(([x,y])=>C(x,y,4,"f")).join("")
  +T(135,140,"SPH : voisines dans un rayon","ta")+T(380,140,"FLIP : particules + grille","tm"),
  `SPH n'a que des particules : chacune calcule densité et pression avec ses voisines proches (cercle orange). FLIP garde des particules pour transporter le fluide, mais résout la pression sur une grille.`],
};
