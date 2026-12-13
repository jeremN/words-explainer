import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const rng=s=>()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
/* rendu basse résolution 2×2, un point de mesure par pixel, décalé de (dx,dy) */
const low=(ox,dx,dy)=>R(ox,44,48,48,"n")+L(ox+24,44,ox+24,92,"lm","")+L(ox,68,ox+48,68,"lm","")
  +seq(2,i=>seq(2,j=>C(ox+6+24*i+12*dx,50+24*j+12*dy,3,"af")));
/* route en perspective : bandes transversales jusqu'à la k-ième */
const road=(cx,kmax,from=1)=>{const w=y=>6+(y-30)*0.7;let o="";
  for(let k=from;k<=kmax;k++){const y=30+90/k;o+=L(cx-w(y),y,cx+w(y),y,k>3?"a":"","")}return o};
const roadEdge=cx=>L(cx-6,30,cx-69,120,"","")+L(cx+6,30,cx+69,120,"","")+L(cx-90,30,cx+90,30,"lm","");
const white=(ox,n)=>{const r=rng(11);let o="";for(let i=0;i<n;i++)o+=C(ox+4+r()*92,24+4+r()*92,2.2,"f");return o};
const blue=(ox,n)=>{const r=rng(5),pts=[];let o="";
  for(let i=0;i<n;i++){let best=null,bd=-1;for(let k=0;k<30;k++){const p=[4+r()*92,4+r()*92];
    const d=Math.min(1e9,...pts.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])));if(d>bd){bd=d;best=p}}
    pts.push(best);o+=C((ox+best[0]).toFixed(1),(24+best[1]).toFixed(1),2.2,"af")}return o};
const noisy=(ox)=>{const r=rng(3);let o="";for(let i=0;i<420;i++){const x=r()*120,y=r()*90,right=x>40+y*0.4;
  if(right?r()<0.55:r()<0.04)o+=C((ox+x).toFixed(1),(24+y).toFixed(1),1.6,"f")}return o};
export default {
"taau / temporal upscaling": [146,
  low(30,0,0)+low(90,1,0)+low(150,0,1)+low(210,1,1)+L(270,68,318,68,"a","a")
  +R(330,20,96,96,"hs")+seq(3,i=>L(354+24*i,20,354+24*i,116,"a","")+L(330,44+24*i,426,44+24*i,"a",""))
  +seq(4,i=>seq(4,j=>C(342+24*i,32+24*j,3,"af")))
  +T(144,112,"4 rendus en basse résolution","tm")+T(378,136,"image en haute résolution","ta"),
  `Chaque petit rendu mesure la scène à un endroit légèrement différent. Mis bout à bout, ils fournissent un point par pixel de l'image finale, quatre fois plus dense.`],
"msaa / fxaa / smaa": [144,
  R(70,24,84,84,"n")+PG("70,108 70,50 130,108","as")+L(56,36.5,136,113.8,"","")
  +C(91,45,5,"n")+C(133,60,5,"n")+C(85,88,5,"af")+C(108,101,5,"af")
  +seq(5,i=>R(270+16*i,88-16*i,16,16*(i+1),"f")+R(400+16*i,88-16*i,16,16*(i+1),"f"))
  +seq(4,i=>R(400+16*i,72-16*i,16,16,"hs"))+L(358,64,390,64)
  +T(112,134,"MSAA : 2 sur 4 couverts")+T(385,134,"FXAA, SMAA : contour adouci"),
  `MSAA place plusieurs échantillons dans le pixel traversé par le bord d'un triangle et mélange selon ceux qui sont couverts. FXAA et SMAA repèrent les marches d'escalier dans l'image finale et les estompent.`],
"ghosting": [138,
  C(206,72,24,"s a d")+C(262,72,24,"as")+C(320,72,24,"hs")+C(380,72,24,"n")
  +L(300,26,400,26)+T(292,30,"déplacement","tm","end")
  +T(380,76,"objet")+T(262,124,"traînée d'anciennes images","ta"),
  `L'objet a avancé, mais l'accumulation temporelle garde encore ses positions précédentes : elles s'effacent lentement derrière lui.`],
"motion vectors": [156,
  R(148,42,72,72,"s d")+R(220,42,72,72,"hs")
  +seq(10,i=>seq(5,j=>i>4&&i<8&&j>0&&j<4?L(104+24*i,30+24*j,120+24*i,30+24*j,"a","a"):i===3&&j===2?"":C(112+24*i,30+24*j,1.5,"f")))
  +R(100,18,240,120,"s")
  +T(184,82,"avant","tm")+T(356,60,"sur l'objet :","ta","start")+T(356,76,"son déplacement","ta","start")
  +T(356,108,"ailleurs : nul","tm","start"),
  `Un vecteur par pixel : de combien ce qu'il montre a bougé depuis l'image précédente. Ici la caméra est fixe, seul l'objet se déplace.`],
"denoising (svgf / a-trous)": [146,
  R(70,24,120,90,"n")+noisy(70)+L(214,69,296,69,"a","a")
  +R(320,24,120,90,"n")+PG("360,24 440,24 440,114 396,114","as")+L(360,24,396,114,"","")
  +T(130,134,"trop peu de rayons")+T(380,134,"moyenné, contour net","ta"),
  `L'image bruitée est moyennée dans le temps et entre pixels voisins, mais jamais de part et d'autre d'un contour : le bruit disparaît, le bord reste.`],
"specular aliasing": [128,
  seq(5,i=>R(52+88*i,28,60,60,"n")+seq(2,k=>L(72+88*i+20*k,28,72+88*i+20*k,88,"lm","")+L(52+88*i,48+20*k,112+88*i,48+20*k,"lm",""))
    +(i%2===0?R(72+88*i,48,20,20,"af"):"")+T(82+88*i,106,"image "+(i+1),"tm"))
  +T(260,122,"le même pixel s'allume une image sur deux","ta"),
  `Un reflet plus fin qu'un pixel : selon l'image, il tombe ou non sur le point de mesure. Le pixel clignote. Alternance illustrative.`],
"anisotropic filtering": [150,
  roadEdge(140)+road(140,3)+roadEdge(380)+road(380,7)
  +T(104,50,"flou","tm","end")+T(140,142,"filtrage ordinaire","tm")+T(380,142,"anisotrope : net au loin","ta"),
  `Une route rayée qui file vers l'horizon. Vue de biais, sa texture se brouille au loin avec un filtrage ordinaire ; le filtrage anisotrope garde les rayures lisibles.`],
"blue noise / dithering": [150,
  R(110,24,100,100,"n")+white(110,70)+R(310,24,100,100,"n")+blue(310,70)
  +T(160,142,"hasard pur : amas et trous","tm")+T(360,142,"bruit bleu : bien réparti","ta"),
  `Autant de points des deux côtés. Tirés au hasard, ils forment des taches ; en bruit bleu, ils restent irréguliers mais se tiennent à distance les uns des autres.`],
};
