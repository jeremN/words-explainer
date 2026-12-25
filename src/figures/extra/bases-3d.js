import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const RAD=Math.PI/180;
/* Pixels dont le centre tombe dans le triangle. */
const TRI=[[60,130],[150,24],[240,110]];
const inTri=(x,y)=>{const s=(a,b)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);const u=s(TRI[0],TRI[1]),v=s(TRI[1],TRI[2]),w=s(TRI[2],TRI[0]);return (u<=0&&v<=0&&w<=0)||(u>=0&&v>=0&&w>=0);};
let px="";for(let i=0;i<12;i++)for(let j=0;j<7;j++)px+=R(40+18*i,16+18*j,18,18,inTri(49+18*i,25+18*j)?"hs":"n lm");
const bill=(cx,dx)=>{const n=Math.hypot(80,dx),ux=80/n*26,uy=dx/n*26,vx=dx/n*30,vy=80/n*30;
  return L(cx+dx,120,cx,40,"d lm","")+L(r1(cx-ux),r1(40-uy),r1(cx+ux),r1(40+uy),"a w3","")+L(cx,40,r1(cx+vx),r1(40+vy),"","k")+C(cx+dx,120,5,"f");};
const ZT=[60,66,73.9,84.4,98.2,116.4,140.4,172.2,214.1,269.4,342.3,438.7];

export default {
"fragment shader": [158,
  px+PG(TRI.map(p=>p.join(",")).join(" "),"s w3")
  +L(262,57,326,57)+box(330,40,150,34,"fragment shader")+L(405,74,405,98)
  +T(405,28,"pour chaque pixel couvert","ta")+T(405,116,"sa couleur finale"),
  `Le triangle recouvre un certain nombre de pixels (en orange). Le fragment shader est exécuté une fois pour chacun et décide de sa couleur.`],
"billboarding": [164,
  bill(100,-50)+bill(260,0)+bill(420,50)
  +T(134,36,"plan","ta","start")+T(50,140,"caméra","tm")+T(260,156,"vu de dessus : le plan tourne avec la caméra","tm"),
  `Trois positions de caméra, vues de dessus. Le plan (trait orange) pivote pour rester face à elle, si bien qu'on n'en voit jamais la tranche.`],
"quaternions": [150,
  C(150,78,55,"s lm")
  +[127.5,95,62.5].map(a=>L(150,78,r1(150+55*Math.cos(a*RAD)),r1(78-55*Math.sin(a*RAD)),"a","a")).join("")
  +[160,30].map(a=>L(150,78,r1(150+55*Math.cos(a*RAD)),r1(78-55*Math.sin(a*RAD)),"w3","k")).join("")+C(150,78,4,"f")
  +T(84,58,"A")+T(210,48,"B")
  +T(270,54,"A, B : deux orientations","","start")+T(270,86,"étapes intermédiaires","ta","start")+T(270,102,"régulières, sans à-coup","ta","start"),
  `Entre deux orientations, les quaternions fournissent des étapes intermédiaires régulièrement espacées : la rotation passe de l'une à l'autre sans à-coup.`],
"z-fighting": [158,
  R(342.3,96,96.4,28,"as")+L(40,110,480,110,"","")+ZT.map(x=>L(x,102,x,118,"","")).join("")
  +L(88,40,88,104,"w3","")+L(102,40,102,104,"w3","")+L(370,40,370,104,"a w3","")+L(384,40,384,104,"a w3","")
  +C(40,110,5,"f")+T(44,136,"caméra","tm")+T(480,136,"profondeur →","tm","end")
  +T(95,28,"proches : distinguées","tm")+T(377,28,"loin : confondues","ta")
  +T(260,152,"graduations : valeurs que le tampon sait distinguer","tm"),
  `Deux paires de surfaces séparées par le même écart. Près de la caméra, le tampon de profondeur a des graduations fines et les sépare ; au loin, les deux tombent dans la même case et le pixel hésite. Graduations illustratives.`],

"sdf raymarching (sphere tracing)": [170,
  (()=>{const A=[140,50,22],WX=310,Y=90;const d=x=>Math.min(Math.hypot(x-A[0],Y-A[1])-A[2],WX-x);
  let x=70,c="",p="";for(let k=0;k<12;k++){const r=d(x);p+=C(r1(x),Y,3.5,"af");if(r<0.5)break;c+=C(r1(x),Y,r1(r),"s lm");x+=r;}
  return c+R(WX,12,50,150,"n")+C(A[0],A[1],A[2],"n")+L(70,Y,WX-2,Y,"a","a")+p+C(70,Y,5,"f")
  +T(70,164,"caméra","tm")+T(335,94,"mur")
  +T(372,56,"cercle : distance","tm","start")+T(372,72,"à la surface la","tm","start")+T(372,88,"plus proche","tm","start")
  +T(372,116,"points : pas","ta","start")+T(372,132,"successifs","ta","start");})(),
  `À chaque pas, la fonction de distance donne le rayon d'un cercle où il n'y a rien : le rayon avance d'autant. Près de l'objet rond, les pas raccourcissent, puis ils s'allongent jusqu'au mur.`],
"depth buffer / z-buffer": [150,
  L(40,75,470,75,"lm","")+L(220,40,220,110,"a w3","")+L(380,40,380,110,"w3","")
  +C(40,75,5,"f")+C(220,75,5,"af")+C(380,75,5,"f")
  +T(40,100,"caméra","tm")+T(130,66,"un pixel","tm")
  +T(220,28,"proche : gardée","ta")+T(380,28,"loin : jetée","tm")
  +T(220,130,"z = 0,3","ta")+T(380,130,"z = 0,7","tm")+T(500,144,"profondeur →","tm","end"),
  `Deux surfaces se trouvent derrière le même pixel. Le tampon ne retient que la plus petite profondeur vue : la surface proche gagne, quel que soit l'ordre de dessin. Valeurs illustratives.`],
"draw-call sort keys": [124,
  box(40,44,70,32,"couche","a")+box(110,44,80,32,"passe")+box(190,44,140,32,"matériau")+box(330,44,150,32,"profondeur")
  +T(40,30,"bits de poids fort","ta","start")+T(480,30,"poids faible","tm","end")
  +L(40,98,200,98,"","k")+T(212,102,"le tri compare dans cet ordre","tm","start"),
  `Une clé de tri découpée en champs. Le champ le plus à gauche l'emporte toujours : deux draw calls ne sont départagés par le matériau que s'ils ont la même couche et la même passe. Découpage illustratif.`],
};
