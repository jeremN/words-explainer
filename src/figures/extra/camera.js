import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const OP=(x,y,w,h,o)=>`<rect class="f" fill-opacity="${o}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const ring=(rx,ry)=>`<path class="f" fill-opacity=".12" fill-rule="evenodd" d="M160 10h200v110h-200z M${260-rx} 65a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0z"/>`;
const grid=(cx,k,c)=>{const cy=62,h=44,s=1/(1+2*k*(k>0?1:0.5));let o="";
  const pt=(u,v)=>{const f=(1+k*(u*u+v*v))*s;return (cx+h*u*f).toFixed(1)+" "+(cy+h*v*f).toFixed(1)};
  for(let i=-2;i<=2;i++){const a=i/2;let d1="",d2="";
    for(let j=-8;j<=8;j++){const b=j/8;d1+=(j===-8?"M":" L")+pt(b,a);d2+=(j===-8?"M":" L")+pt(a,b)}
    o+=P(d1,c,"")+P(d2,c,"")}return o};
export default {
"exposure / eye adaptation": [150,
  AX(60,120,480,14)+P("M60 100 H180 V24 H470","d","")+P("M60 84 H180 V44 C230 44 270 82 350 84 H470","a w3","")
  +T(476,18,"scène","tm","end")+T(172,62,"ébloui","ta","end")+T(476,104,"image : l'exposition s'adapte","ta","end")
  +T(120,138,"tunnel","tm")+T(330,138,"plein jour","tm")+T(480,138,"temps","tm","end"),
  `La scène devient brusquement très lumineuse (pointillé). L'image est d'abord trop claire, puis l'exposition se règle et elle retrouve son niveau.`],
"colour grading / lut": [150,
  AX(50,120,170,16)+L(50,120,150,20,"d lm","")+P("M50 120 C90 118 110 22 150 20","a w3","")
  +[.1,.3,.5,.7,.9].map((o,i)=>OP(290+40*i,30,34,26,o)+R(290+40*i,30,34,26,"s")+L(307+40*i,60,307+40*i,82)).join("")
  +[.02,.14,.5,.86,.98].map((o,i)=>OP(290+40*i,86,34,26,o)+R(290+40*i,86,34,26,"s a")).join("")
  +T(280,48,"entrée","","end")+T(280,104,"sortie","ta","end")+T(110,138,"entrée","tm")+T(20,12,"sortie","tm","start")
  +T(387,134,"la table, case par case","tm"),
  `Une LUT associe à chaque valeur d'entrée une valeur de sortie. Ici, à titre d'exemple, elle renforce le contraste : les sombres plus sombres, les clairs plus clairs.`],
"motion blur": [122,
  C(110,60,16,"f")+R(280,44,170,32,"hs",16)+C(296,60,16,"s d")+C(434,60,16,"s d")+L(296,30,434,30,"a","a")
  +T(365,22,"mouvement","ta")+T(110,104,"pose courte : net","tm")+T(365,104,"pose longue : traînée","ta"),
  `Pendant le temps de pose, l'objet se déplace : l'image enregistre toute la traînée entre sa position de départ et celle d'arrivée.`],
"bloom / glare": [142,
  AX(60,115,480,20)+P("M60 115 H220 V30 H300 V115 H470","d","")
  +P("M60 115 C150 113 200 95 220 60","a w3","")+P("M300 60 C320 95 370 113 470 115","a w3","")
  +T(260,22,"zone très lumineuse","tm")+T(170,88,"halo","ta","end")+T(350,88,"halo","ta","start")
  +T(480,134,"position dans l'image","tm","end")+T(20,14,"luminosité","tm","start"),
  `Coupe à travers une zone très lumineuse. Sans bloom, le bord est net (pointillé) ; avec, la lumière déborde autour.`],
"lens flare": [142,
  R(110,14,300,104,"n")+L(170,40,380,100.7,"d lm","")
  +C(224,55.6,5,"hs")+C(305,79,10,"hs")+C(350,92,16,"s a")+C(350,92,10,"s a")+C(170,40,7,"f")
  +[0,45,90,135,180,225,270,315].map(a=>L((170+10*Math.cos(a*Math.PI/180)).toFixed(1),(40+10*Math.sin(a*Math.PI/180)).toFixed(1),(170+16*Math.cos(a*Math.PI/180)).toFixed(1),(40+16*Math.sin(a*Math.PI/180)).toFixed(1),"","")).join("")
  +T(194,34,"lumière","tm","start")+T(260,136,"taches et anneaux : reflets entre les lentilles","ta"),
  `Une source vive dans le cadre : ses reflets entre les lentilles de l'objectif dessinent des taches et des anneaux dans l'image.`],
"chromatic aberration": [146,
  `<ellipse class="n" cx="200" cy="70" rx="12" ry="52"/>`+L(40,36,196,36)+L(204,36,378,76,"","")+L(204,36,378,92,"a","")
  +L(380,20,380,120,"w3","")+L(372,76,372,92,"a w3","")
  +T(110,28,"lumière blanche","tm")+T(390,74,"une couleur","","start")+T(390,98,"une autre","ta","start")
  +T(200,140,"objectif","tm")+T(380,140,"capteur","tm"),
  `L'objectif ne dévie pas toutes les couleurs de la même façon : elles n'arrivent pas au même point du capteur, d'où une frange colorée. Écart exagéré.`],
"vignetting": [130,
  ring(100,55)+ring(96,52)+ring(92,49)+ring(88,46)+ring(84,43)+R(160,10,200,110,"s")
  +T(150,70,"centre clair","tm","end")+T(372,24,"coins","ta","start")+T(372,40,"assombris","ta","start"),
  `L'image s'assombrit en s'éloignant du centre ; les coins sont les plus touchés.`],
"lens distortion": [146,
  grid(100,0,"")+grid(260,-0.18,"a")+grid(420,0.22,"a")
  +T(100,136,"sans déformation","tm")+T(260,136,"barillet","ta")+T(420,136,"coussinet","ta"),
  `La même grille vue par trois objectifs. En barillet, les droites bombent vers l'extérieur ; en coussinet, elles se creusent vers l'intérieur.`],
"halation": [136,
  R(60,50,400,22,"n")+R(60,72,400,30,"n")+R(135,50,30,22,"hs")+R(235,50,30,22,"hs")+R(190,50,20,22,"f")
  +L(200,12,200,48,"w3","k")+L(200,72,200,102,"d","")+L(198,102,152,74,"a","a")+L(202,102,248,74,"a","a")
  +T(212,26,"lumière vive","","start")+T(452,65,"film","tm","end")+T(452,92,"support","tm","end")
  +T(260,124,"halo : le film est impressionné à nouveau","ta"),
  `Coupe de la pellicule. La lumière traverse le film, rebondit sur son support et l'impressionne une seconde fois autour du point d'origine.`],
};
