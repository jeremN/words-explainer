import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const RAD=Math.PI/180;
const fan=(x,y,r,degs,c="",m="k")=>degs.map(d=>L(x,y,r1(x+r*Math.cos(d*RAD)),r1(y-r*Math.sin(d*RAD)),c,m)).join("");

export default {
"ray-traced reflections": [150,
  L(60,30,150,120,"d lm","")+L(60,30,480,100,"d lm","")+L(40,120,480,120,"w3","")
  +L(60,30,219,119,"","")+L(220,120,361,41,"a","a")+R(360,14,50,26,"hs")+C(60,30,5,"f")
  +T(72,22,"caméra","tm","start")+T(420,30,"hors champ","ta","start")+T(480,112,"dans le champ","tm","end")+T(220,140,"sol miroir","tm"),
  `Le rayon du reflet part vraiment dans la scène : il atteint aussi un objet que la caméra ne voit pas directement.`],
"planar reflections": [156,
  L(30,80,490,80,"w3","")+R(360,30,40,50,"n")+R(360,80,40,50,"s a d")
  +L(90,40,224,79,"","")+L(225,80,358,41,"","k")+L(90,120,224,81,"a d","")
  +C(90,40,5,"f")+C(90,120,5,"af")
  +T(90,24,"caméra","tm")+T(90,144,"caméra miroir","ta")+T(486,68,"plan d'eau","tm","end")+T(412,108,"image rendue","ta","start")+T(412,124,"en miroir","ta","start"),
  `La scène est rendue une seconde fois depuis une caméra placée en miroir sous le plan. Cette image donne exactement ce que la surface reflète.`],
"reflection probes / box projection": [166,
  R(60,20,400,120,"n")+L(260,80,320,20,"d lm","")+L(100,140,219,21,"","k")+L(260,80,222,23,"a","a")
  +C(260,80,7,"hs")+C(220,20,4,"af")+C(100,140,4,"f")+C(320,20,3,"n")
  +T(260,104,"sonde","tm")+T(100,158,"point vu","tm")+T(332,40,"sans correction","tm","start")+T(220,13,"point réellement reflété","ta")
  +T(448,132,"pièce","tm","end"),
  `Sans correction, on lit l'image de la sonde dans la direction du reflet, comme si le point vu était à la place de la sonde. La projection en boîte cherche où le rayon touche la pièce, et lit l'image vers ce point-là.`],
"glossy reflections": [146,
  L(30,110,150,110,"","")+L(40,50,89,108,"","k")+L(90,110,140,50,"a","a")
  +R(170,44,30,24,"f")+R(200,44,30,24,"n")
  +L(280,110,410,110,"","")+L(290,50,339,108,"","k")+fan(340,110,75,[34,43,50,57,66],"a","a")
  +[0,1,2,3,4,5].map(i=>`<rect class="f" x="${430+10*i}" y="44" width="10" height="24" opacity="${1-i*0.2}"/>`).join("")+R(430,44,60,24,"s")
  +T(200,34,"reflet net","tm")+T(460,34,"reflet flou","ta")
  +T(120,134,"lisse : un rayon suffit","tm")+T(380,134,"rugueux : plusieurs rayons","ta"),
  `Une surface lisse renvoie le regard dans une seule direction. Une surface rugueuse l'éparpille : il faut plusieurs rayons, et leur moyenne donne un reflet flou.`],
};
