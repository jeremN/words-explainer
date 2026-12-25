import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const RAD=Math.PI/180;
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
const fan=(x,y,r,degs,c="",m="k")=>degs.map(d=>L(x,y,r1(x+r*Math.cos(d*RAD)),r1(y-r*Math.sin(d*RAD)),c,m)).join("");
const EL=(cx,cy,rx,ry,c="n")=>`<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
/* Arc de cercle de l'angle a0 à a1 (degrés, sens trigonométrique, y vers le haut). */
const arc=(cx,cy,r,a0,a1,c="")=>P(`M${r1(cx+r*Math.cos(a0*RAD))} ${r1(cy-r*Math.sin(a0*RAD))} A${r} ${r} 0 0 0 ${r1(cx+r*Math.cos(a1*RAD))} ${r1(cy-r*Math.sin(a1*RAD))}`,c,"");
/* Microfacettes : profil brisé et normale de chaque facette. */
const FACETS=[[30,100],[62,88],[86,106],[122,90],[150,102],[176,86],[212,104],[240,94]];
const facetNormals=FACETS.slice(1).map(([x,y],i)=>{const [px,py]=FACETS[i],mx=(x+px)/2,my=(y+py)/2,dx=x-px,dy=y-py,n=Math.hypot(dx,dy);
  return L(r1(mx),r1(my),r1(mx+dy/n*26),r1(my-dx/n*26),"a","a");}).join("");
const HT=[0,4,14,24,20,8,2,10,22,16,0];
const ROT=[0,90,200,45,310,130,270,20,160,240,75,335,110,180,290];
const motif=(cx,cy,rot)=>`<g transform="translate(${cx} ${cy}) rotate(${rot})"><polygon class="f" points="-9,9 9,9 -9,-9"/><circle class="n" cx="6" cy="-6" r="4"/></g>`;
const layerRow=(y,name,segs,cls="n")=>T(20,y+12,name,"tm","start")+R(130,y,350,16,"s d lm")+segs.map(([a,b])=>R(a,y,b-a,16,cls)).join("");

export default {
"ggx / microfacet model": [152,
  P("M"+FACETS.map(p=>p.join(" ")).join(" L"),"w3","")+facetNormals
  +T(135,128,"micro-miroirs","tm")+T(135,144,"orientés au hasard","tm")
  +AX(290,120,490,20)+F(292,488,x=>120-96/Math.pow(1+((x-390)/9)**2,1.1),"a w3",1)
  +T(404,38,"cœur vif","ta","start")+T(446,140,"longue traîne","ta")+T(292,140,"angle","tm","start"),
  `À gauche, la surface vue de très près : des facettes aux orientations variées. À droite, la répartition GGX de ces orientations : un pic étroit et une traîne qui s'étire. Allure illustrative.`],
"multi-scatter / energy compensation": [140,
  P("M40 30 L120 30 L200 120 L280 30 L330 30","w3","")
  +L(176,8,239,73,"","k")+L(240,75,166,80,"a","")+L(165,80,228,12,"a","a")
  +T(300,62,"1er rebond : compté","tm","start")+T(300,92,"rebonds suivants :","ta","start")+T(300,108,"énergie oubliée,","ta","start")+T(300,124,"à rendre","ta","start")
  +T(24,62,"creux entre","tm","start")+T(24,78,"deux facettes","tm","start"),
  `Dans un creux, la lumière rebondit d'une facette à l'autre avant de ressortir. Le modèle classique s'arrête au premier rebond ; la compensation rend l'énergie manquante.`],
"clear coat": [136,
  R(40,56,440,24,"as")+R(40,80,440,40,"n")+L(40,56,480,56,"","")
  +L(120,10,189,55,"","k")+L(190,56,258,12,"a","a")+L(190,56,215,80,"","")+L(215,80,240,56,"","")+L(240,56,308,12,"","k")
  +T(52,72,"vernis","ta","start")+T(52,104,"matériau","tm","start")
  +T(330,24,"1. reflet du vernis","ta","start")+T(330,42,"2. reflet du matériau","tm","start")
  +T(230,30,"1","ta","end")+T(312,30,"2","tm","start"),
  `Une partie de la lumière se reflète sur le vernis, le reste le traverse et se reflète sur le matériau dessous : deux reflets superposés.`],
"sheen": [152,
  C(110,72,50,"hs")+C(110,72,39,"n")+T(110,144,"ce que voit l'œil","tm")
  +C(360,60,40,"n")+arc(360,60,40,-50,10,"a w")+arc(360,60,40,170,230,"a w")
  +L(360,134,360,104,"","k")+L(360,134,327,82,"a","a")+C(360,138,5,"f")
  +T(372,142,"œil","tm","start")+T(372,122,"de face : rien","tm","start")+T(316,104,"de profil :","ta","end")+T(316,120,"reflet doux","ta","end")
  +T(414,34,"vu de dessus","tm","start"),
  `Une boule de velours. Le reflet n'apparaît que là où le tissu est vu presque de profil : il dessine un liseré clair sur les bords.`],
"anisotropy": [140,
  C(140,62,46,"n")+C(140,62,13,"af")
  +C(380,62,46,"n")+[-36,-24,-12,0,12,24,36].map(dy=>{const w=r1(Math.sqrt(46*46-dy*dy)-2);return L(380-w,62+dy,380+w,62+dy,"lm","");}).join("")+EL(380,62,6,34,"af")
  +T(140,130,"sans rayures : reflet rond","tm")+T(380,130,"rayures : reflet étiré","ta"),
  `Sur une surface rayée dans un seul sens, le reflet s'étire en travers des rayures au lieu de rester rond.`],
"translucency / transmission": [132,
  C(60,60,11,"hs")+[44,60,76].map(y=>L(78,y,247,y,"","k")+L(266,y,356,y,"a d","a")).join("")+R(250,22,14,78,"hs")+C(440,60,5,"f")
  +T(60,94,"lumière","tm")+T(257,120,"objet mince","tm")+T(440,84,"œil","tm")+T(346,32,"face arrière éclairée","ta"),
  `Dans un objet mince, une partie de la lumière ressort de l'autre côté : vu à contre-jour, il s'illumine.`],
"thin-film interference": [134,
  R(40,70,440,22,"as")+L(40,70,480,70,"","")+L(40,92,480,92,"","")
  +L(110,14,179,69,"","k")+L(180,70,200,92,"","")+L(200,92,220,70,"","")+L(180,70,249,15,"a","a")+L(220,70,289,15,"a","a")
  +T(48,86,"couche très mince","tm","start")+T(306,30,"deux reflets décalés","ta","start")+T(306,46,"qui interfèrent","ta","start")
  +T(260,116,"épaisseur ≈ longueur d'onde","tm"),
  `La lumière se reflète sur le dessus et sur le dessous de la couche. Les deux reflets se renforcent ou s'annulent selon la couleur et l'angle, d'où les teintes changeantes.`],
"roughness / metalness workflow": [132,
  L(40,100,230,100,"","")+L(62,30,133,98,"","k")+L(135,98,205,32,"","k")+fan(135,100,40,[70,90,110],"a","a")
  +L(300,100,490,100,"","")+L(322,30,393,98,"","k")+L(395,98,465,32,"a w3","a")
  +T(135,16,"non-métal","tm")+T(395,16,"métal","tm")+T(135,122,"couleur de base : diffus","ta")+T(395,122,"couleur de base : reflet","ta"),
  `La même carte de couleur de base joue deux rôles. Sur un non-métal, elle colore la lumière diffuse ; sur un métal, il n'y a pas de diffus et elle teinte le reflet.`],
"parallax occlusion mapping (pom)": [150,
  P("M40 70 H120 L140 110 H220 L240 70 H320 L340 110 H420 L440 70 H480","","")+L(40,50,480,50,"w3","")
  +L(95,20,231,94,"","")+L(233,94,233,50,"a d","")+L(150,40,233,40,"a","a")
  +[[172,62],[194,74],[216,86]].map(([x,y])=>C(x,y,3,"f")).join("")+C(233,95,4,"af")+C(95,20,4,"f")
  +T(84,24,"œil","tm","end")+T(192,32,"décalage","ta")+T(480,40,"surface réelle : plate","tm","end")+T(480,136,"carte de hauteur","tm","end")
  +T(40,136,"pas à pas jusqu'au relief","tm","start"),
  `Le rayon de vue avance pas à pas sous la surface jusqu'à toucher le relief de la carte de hauteur. La texture est lue à cet endroit, décalé par rapport au point d'entrée.`],
"displacement / tessellation": [140,
  L(40,100,230,100,"","")+HT.map((h,i)=>(h>=8?L(40+19*i,96,40+19*i,100-h,"a","a"):"")+C(40+19*i,100,3,"f")).join("")
  +L(244,84,276,84)+L(290,100,480,100,"d lm","")
  +P("M"+HT.map((h,i)=>(290+19*i)+" "+(100-h)).join(" L"),"a w3","")+HT.map((h,i)=>C(290+19*i,100-h,3,"f")).join("")
  +T(135,128,"surface subdivisée","tm")+T(385,128,"points réellement déplacés","ta"),
  `La surface reçoit de nouveaux points, puis chacun est déplacé selon la carte de hauteur. La forme change vraiment, contour compris.`],
"triplanar mapping": [150,
  L(40,130,480,130,"","")+L(120,130,120,50,"w3","")+L(120,50,260,50,"a w3","")+L(260,50,360,130,"a w3 d","")
  +[150,190,230].map(x=>L(x,16,x,44,"a","a")).join("")+[75,95,115].map(y=>L(50,y,113,y,"","k")).join("")
  +T(272,32,"projection du dessus","ta","start")+T(50,62,"de côté","tm","start")+T(334,84,"pente : mélange","","start"),
  `Vu en coupe, avec deux des trois axes. La face du dessus reçoit la texture projetée d'en haut, le flanc celle projetée de côté, et la pente un mélange des deux.`],
"texture bombing / anti-tiling": [152,
  [40,300].map((ox,k)=>R(ox,20,180,108,"n")
    +(k?"":[1,2,3,4].map(i=>L(ox+36*i,20,ox+36*i,128,"lm","")).join("")+[1,2].map(j=>L(ox,20+36*j,ox+180,20+36*j,"lm","")).join(""))
    +ROT.map((r,i)=>motif(ox+18+36*(i%5)+(k?(i*7%9)-4:0),38+36*Math.floor(i/5)+(k?(i*5%7)-3:0),k?r:0)).join("")).join("")
  +L(232,74,288,74)+T(130,146,"répétition visible","tm")+T(390,146,"décalé, tourné : brisée","ta"),
  `À gauche, le même motif répété tel quel : l'œil repère la grille. À droite, chaque copie est décalée et tournée au hasard.`],
"weathering / wear masks": [140,
  P("M60 120 V50 H200 V90 H300 V50 H440 V120","","")+L(40,120,480,120,"","")
  +P("M60 64 V50 H74","a w","")+P("M186 50 H200 V64","a w","")+P("M300 64 V50 H314","a w","")+P("M426 50 H440 V64","a w","")
  +PG("200,90 218,90 200,72","f")+PG("300,90 282,90 300,72","f")
  +T(250,30,"arêtes : éclats","ta")+T(250,110,"creux : saleté","tm"),
  `Un objet vu en coupe. Le masque d'usure met les éclats sur les arêtes saillantes et la saleté au fond des angles rentrants.`],
"wetness / puddles": [146,
  R(160,86,180,30,"as")+`<path class="n" d="M30 80 H160 C190 80 200 112 250 112 C300 112 310 80 340 80 H490 V146 H30 Z"/>`
  +L(182,86,318,86,"a w3","")+L(350,80,490,80,"w3","")
  +L(204,22,249,84,"a","")+L(251,84,296,22,"a","a")+L(62,26,89,76,"","")+fan(90,79,30,[35,65,95,125,155])
  +T(95,104,"sec : mat","tm")+T(250,134,"flaque : miroir","ta")+T(425,104,"mouillé : plus","tm")+T(425,120,"sombre et lisse","tm"),
  `Le sol sec diffuse la lumière dans tous les sens. Mouillé, il s'assombrit et devient lisse ; dans le creux, l'eau forme une flaque qui reflète comme un miroir.`],
"snow / dust accumulation": [158,
  L(30,130,490,130,"a w","")
  +R(80,62,90,68,"n")+R(77,54,96,8,"hs",4)
  +C(280,96,34,"n")+arc(280,96,37,30,150,"a w")
  +PG("370,130 420,62 470,130","n")+L(373,126,418,65,"a w3","")+L(467,126,422,65,"a w3","")
  +L(40,56,40,22)+T(50,32,"haut","tm","start")
  +T(260,150,"la couche suit les faces tournées vers le haut","ta"),
  `Trois objets différents, la même règle : la neige ou la poussière se dépose là où la surface regarde vers le haut, épaisse à plat, mince sur les pentes.`],
"texel density": [142,
  R(60,14,100,100,"n")+[1,2,3].map(i=>L(60+25*i,14,60+25*i,114,"","")+L(60,14+25*i,160,14+25*i,"","")).join("")
  +R(360,14,100,100,"n")+Array.from({length:15},(_,i)=>L(r1(366.25+6.25*i),14,r1(366.25+6.25*i),114,"lm","")+L(360,r1(20.25+6.25*i),460,r1(20.25+6.25*i),"lm","")).join("")
  +T(260,58,"même surface","ta")+T(260,76,"1 m × 1 m","ta")
  +T(110,134,"peu de texels : flou","tm")+T(410,134,"beaucoup de texels : net","tm"),
  `Deux surfaces de même taille, couvertes par plus ou moins de pixels de texture. Côte à côte, l'écart se voit ; une densité constante dans toute la scène l'évite. Grilles illustratives.`],
"virtual texturing": [162,
  [[3,1],[4,1],[2,2],[3,2],[4,2],[3,3]].map(([i,j])=>R(40+24*i,20+24*j,24,24,"hs")).join("")
  +Array.from({length:9},(_,i)=>L(40+24*i,20,40+24*i,140,"lm","")).join("")+Array.from({length:6},(_,j)=>L(40,20+24*j,232,20+24*j,"lm","")).join("")
  +L(244,80,336,80,"a","a")
  +[0,1,2].map(i=>[0,1].map(j=>R(350+24*i,56+24*j,24,24,"hs")).join("")).join("")
  +T(136,156,"texture gigantesque","tm")+T(390,156,"en mémoire : tuiles visibles","ta"),
  `La texture est découpée en tuiles. Seules celles que la caméra voit sont chargées en mémoire ; le reste n'est pas chargé.`],
"material layering / blending": [150,
  layerRow(14,"poussière",[[400,480]])+layerRow(38,"rouille",[[300,380]],"hs")+layerRow(62,"peinture",[[130,300],[380,480]])+layerRow(86,"métal",[[130,480]])
  +T(20,132,"résultat","","start")+R(130,120,170,16,"n")+R(300,120,80,16,"hs")+R(380,120,20,16,"n")+R(400,120,80,16,"n")
  +T(215,132,"peinture","tm")+T(340,132,"rouille","ta")+T(440,132,"poussière","tm"),
  `Chaque couche a son masque : elle n'existe que là où il est plein. En tout point, c'est la couche la plus haute présente qui se voit.`],

"toon / cel shading": [150,
  AX(60,120,460,24)+L(60,120,460,40,"d lm","")+P("M60 100 H260 V44 H460","a w3","")
  +T(68,20,"lumière renvoyée","tm","start")+T(60,138,"dos à la lumière","tm","start")+T(460,138,"face à la lumière","tm","end")
  +T(160,90,"ton d'ombre","ta")+T(360,34,"ton clair","ta")+T(280,112,"pointillé : dégradé continu","tm","start"),
  `Un éclairage classique passe de l'ombre à la lumière en dégradé (pointillé). Le toon shading le coupe par un seuil en deux tons nets (en orange) : la surface est soit dans l'ombre, soit éclairée.`],
"outlines (inverted hull / edge detection)": [150,
  C(90,66,30,"n")+C(240,66,37,"af")+C(420,66,37,"af")+C(420,66,30,"n")
  +T(162,70,"+")+T(330,70,"=")
  +T(90,128,"modèle","tm")+T(240,128,"coque gonflée","ta")+T(420,128,"contour visible","ta"),
  `La coque inversée : une copie du modèle, un peu gonflée et de couleur unie, est dessinée derrière lui. Seul le bord qui dépasse reste visible et forme le trait.`],
"indexed colour / palette swap": [164,
  (()=>{const M=[[0,1,1,1,0],[1,2,2,2,1],[1,2,1,2,1],[1,2,2,2,1],[0,1,1,1,0]];
  const grid=(ox,pal,num)=>M.map((row,j)=>row.map((v,i)=>R(ox+18*i,44+18*j,18,18,pal[v])+(num?T(ox+18*i+9,44+18*j+13,v,"tm"):"")).join("")).join("");
  const A=["n lm","f","af"],B=["n lm","af","as"];
  const sw=(ox,pal)=>pal.map((c,i)=>R(ox+24+16*i,14,14,14,c==="n lm"?"n":c==="as"?"hs":c)).join("");
  return grid(30,["n","n","n"],1)+grid(230,A)+grid(390,B)+sw(230,A)+sw(390,B)
  +L(126,89,222,89,"","k")+L(326,89,382,89,"a","a")
  +T(75,32,"image d'indices","tm")+T(275,154,"palette A","tm")+T(435,154,"palette B","ta");})(),
  `L'image ne contient que des numéros (à gauche). Chaque palette, les trois cases du haut, dit quelle couleur correspond à 0, 1 et 2 : changer de palette recolore le dessin sans toucher à l'image.`],
};
