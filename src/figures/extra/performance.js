import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const tree=(cx,b,dx=0)=>L(cx,b,cx,b-18,"","")+(dx?C(cx+dx,b-22,8):"")+C(cx,b-32,14);
const vrs=(ox,bw,bh)=>R(ox,24,80,80,"n")+seq(3,i=>L(ox+20+20*i,24,ox+20+20*i,104,"lm","")+L(ox,44+20*i,ox+80,44+20*i,"lm",""))
  +seq(80/bw,i=>seq(80/bh,j=>R(ox+bw*i,24+bh*j,bw,bh,"s")+C(ox+bw*i+bw/2,24+bh*j+bh/2,3,"af")));
const hzb=(ox,c,hi)=>R(ox,24,80,80,"n")+seq(80/c-1,i=>L(ox+c+c*i,24,ox+c+c*i,104,"lm","")+L(ox,24+c+c*i,ox+80,24+c+c*i,"lm",""))
  +(hi?R(ox+40,64,40,40,"hs"):"")+R(ox+46,70,28,26,"s a w3");
const SKY=[[0,60,24,50],[30,40,30,70],[66,70,22,40],[94,50,28,60],[128,64,26,46]];
export default {
"percentile frame times (p99 / 1 % lows)": [150,
  R(470,20,18,100,"as")+AX(90,120,490,20)
  +L(90,94,470,94,"d lm","")+L(90,70,470,70,"a d","")+L(470,120,470,20,"a d","")
  +P("M90 102 L300 96 L420 88 L470 70 L486 26","w3","")
  +T(84,98,"moyenne","tm","end")+T(84,74,"p99","ta","end")+T(462,40,"1 % les plus lentes","ta","end")
  +T(96,24,"temps d'image","tm","start")+T(90,140,"images, de la plus rapide à la plus lente","tm","start"),
  `Les images triées par durée : la moyenne ne dit rien de la queue. Le p99 est la durée que 99 % des images ne dépassent pas. Allure illustrative.`],
"hitches / stutter": [146,
  L(60,116,480,116,"","")+seq(18,i=>R(64+23*i,i===11?22:[88,90,87,89][i%4],17,i===11?94:116-[88,90,87,89][i%4],i===11?"hs":"n"))
  +T(60,30,"temps d'image","tm","start")+T(308,40,"une image isolée,","ta","end")+T(308,56,"bien plus longue","ta","end")
  +T(480,136,"images →","tm","end"),
  `Toutes les images tiennent le rythme sauf une : celle où un shader se compile, où un chargement tombe, où le ramasse-miettes passe.`],
"cpu-bound vs gpu-bound": [158,
  L(115,110,255,110,"","")+L(315,110,455,110,"","")
  +R(125,60,50,50)+R(195,60,50,50)+R(325,60,50,50)+R(395,26,50,84,"hs")
  +T(20,30,"images/s","tm","start")+T(20,128,"résolution","tm","start")
  +T(150,128,"haute","tm")+T(220,128,"basse","tm")+T(350,128,"haute","tm")+T(420,128,"basse","tm")
  +T(185,150,"CPU : rien ne change")+T(385,150,"GPU : le framerate monte","ta"),
  `Le test : baisser la résolution. Si le framerate ne bouge pas, c'est le processeur qui limite ; s'il monte, c'était la carte graphique.`],
"state changes": [142,
  [[0,1,0,0,1,0,1,1],[0,0,0,0,1,1,1,1]].map((row,r)=>row.map((v,i)=>R(130+44*i,24+64*r,26,26,v?"f":"n")
    +(i&&v!==row[i-1]?L(121+44*i,18+64*r,121+44*i,56+64*r,"a w3",""):"")).join("")).join("")
  +T(20,42,"non trié","","start")+T(20,106,"trié","","start")
  +T(297,72,"5 changements","ta")+T(297,136,"1 changement","ta"),
  `Les mêmes huit objets, de deux matériaux (blanc et noir). Dessinés dans le désordre, on change d'état cinq fois ; triés, une seule.`],
"instancing / batching": [136,
  seq(5,i=>L(64,46+12*i,108,46+12*i))+L(314,70,358,70,"a w3","a")
  +box(20,40,44,60,"CPU")+box(110,40,44,60,"GPU")+box(270,40,44,60,"CPU")+box(360,40,44,60,"GPU")
  +seq(5,i=>PG(`${162+14*i},80 ${168+14*i},58 ${174+14*i},80`,"n")+PG(`${412+14*i},80 ${418+14*i},58 ${424+14*i},80`,"n"))
  +T(87,124,"5 appels","tm")+T(337,124,"1 appel, 5 copies","ta"),
  `Les mêmes cinq arbres : un appel de dessin par arbre, ou un seul appel qui dessine toutes les copies.`],
"hlod": [142,
  SKY.map(([x,y,w,h])=>R(50+x,y,w,h)).join("")+L(40,110,214,110,"","")
  +L(230,75,296,75)+T(263,66,"au loin","tm")
  +PG("320,110 320,60 344,60 344,110 350,110 350,40 380,40 380,110 386,110 386,70 408,70 408,110 414,110 414,50 442,50 442,110 448,110 448,64 474,64 474,110")
  +L(310,110,484,110,"","")
  +T(127,130,"5 objets","tm")+T(397,130,"1 modèle fusionné","ta"),
  `De près, chaque objet est dessiné séparément. Au loin, le groupe entier est remplacé par un seul modèle, avec une seule texture.`],
"impostors": [146,
  tree(62,104,8)+L(100,70,156,70)
  +R(164,40,56,68)+R(228,40,56,68)+R(292,40,56,68,"hs")+tree(192,102,-8)+tree(256,102)+tree(320,102,8)
  +L(350,74,406,74,"a","a")+R(414,36,64,76,"hs")+tree(446,104,8)
  +T(62,130,"objet","tm")+T(256,26,"images pré-rendues","tm")+T(256,130,"une par angle de vue","tm")+T(436,130,"rectangle affiché","ta"),
  `Au loin, l'objet n'est plus dessiné : un simple rectangle affiche celle de ses images pré-rendues qui correspond à l'angle de vue.`],
"hierarchical z-buffer (hzb)": [142,
  hzb(30,10)+hzb(150,20)+hzb(270,40,1)
  +T(70,124,"16 texels","tm")+T(190,124,"4 texels","tm")+T(310,124,"1 texel","ta")
  +T(372,52,"la boîte tient","ta","start")+T(372,68,"dans un texel :","ta","start")+T(372,84,"une lecture","ta","start"),
  `Le même tampon de profondeur, de plus en plus réduit. On prend le niveau où la boîte de l'objet (en orange) tient dans un seul texel : une lecture suffit à savoir si elle est cachée.`],
"shader permutations": [140,
  seq(2,i=>L(90,77,180,49+56*i,"",""))+seq(4,i=>L(180,49+56*(i>>1),280,35+28*i,"",""))+seq(8,i=>L(280,35+28*(i>>1),380,28+14*i,"",""))
  +C(90,77,5,"f")+seq(2,i=>C(180,49+56*i,4,"f"))+seq(4,i=>C(280,35+28*i,4,"f"))+seq(8,i=>R(375,23+14*i,10,10,"hs"))
  +T(80,81,"shader","","end")+T(180,14,"+ option 1","tm")+T(280,14,"+ option 2","tm")+T(380,14,"+ option 3","tm")
  +T(404,72,"3 options,","ta","start")+T(404,88,"8 variantes","ta","start"),
  `Chaque option activable double le nombre de variantes à compiler : trois options en donnent déjà huit.`],
"time slicing / amortization": [150,
  seq(4,r=>T(110,34+26*r,"image "+(r+1),"tm","end")+seq(8,i=>C(150+40*i,30+26*r,8,i===r?"af":"n")))
  +T(110,134,"…","tm","end")+T(290,138,"une sonde sur huit mise à jour par image","ta"),
  `Huit sondes d'éclairage à recalculer : au lieu de tout faire dans la même image, on en traite une par image, à tour de rôle.`],
"job system / multithreading": [150,
  seq(12,i=>R(110+30*i,20,30,20,"n"))+L(290,44,290,58)
  +seq(4,r=>T(20,79+20*r,"cœur "+(r+1),"tm","start")+seq(3,i=>R(110+30*i,68+20*r,30,14,"hs")))
  +T(20,34,"une image","","start")+T(230,102,"le même travail, réparti","ta","start"),
  `Le travail d'une image est découpé en petites tâches indépendantes, que tous les cœurs du processeur exécutent en même temps.`],
"memory pools / allocation-free frames": [140,
  P("M228 84 Q145 116 66 86","d")
  +R(60,50,400,30)+R(60,50,50,30,"hs")+R(110,50,80,30,"hs")+R(190,50,40,30,"hs")
  +L(230,30,230,47,"a","a")+T(230,22,"curseur","ta")+T(460,34,"bloc réservé à l'avance","tm","end")+T(345,70,"libre","tm")
  +T(60,130,"fin d'image : retour au début","tm","start"),
  `Un allocateur linéaire : chaque demande avance le curseur dans un bloc réservé une fois pour toutes ; à la fin de l'image, le curseur revient au début.`],
"dynamic resolution / upscaling": [150,
  L(110,60,490,60,"lm","")+L(110,128,490,128,"lm","")
  +P("M110 54 H220 L270 26 H370 L420 54 H490","","")
  +L(110,84,490,84,"d","")+P("M110 90 H245 V118 H395 V90 H490","a w3","")
  +T(20,44,"charge","","start")+T(20,88,"écran","tm","start")+T(20,112,"rendu","ta","start")
  +T(320,108,"résolution réduite","ta")+T(490,146,"temps →","tm","end"),
  `Quand la charge monte, l'image est rendue en plus petit puis reconstruite à la taille de l'écran, qui ne change pas.`],
"variable rate shading (vrs)": [136,
  vrs(50,20,20)+vrs(220,40,20)+vrs(390,40,40)
  +T(90,124,"1 calcul par pixel","tm")+T(260,124,"1 pour 2 pixels","ta")+T(430,124,"1 pour 4 pixels","ta"),
  `Chaque point est un calcul de couleur. Là où l'œil ne verra pas la différence, un seul calcul sert pour un bloc de deux ou quatre pixels.`],
"overdraw": [146,
  R(210,70,80,24,"as")+R(150,24,140,70,"s")+R(210,48,140,70,"s")+R(180,70,140,60,"s")
  +T(168,44,"1","tm")+T(250,64,"2","tm")+T(250,87,"3","ta")
  +T(20,60,"surfaces","tm","start")+T(20,76,"superposées","tm","start")
  +T(366,60,"pixels calculés","ta","start")+T(366,76,"trois fois","ta","start"),
  `Trois surfaces qui se recouvrent : dans la zone commune, chaque pixel est calculé trois fois pour une seule couleur affichée.`],
"thermal throttling": [152,
  AX(60,130,490,20)
  +P("M60 116 C160 110 200 70 260 64 S400 60 490 60","d","")
  +P("M60 40 H200 C250 40 260 92 320 94 H490","a w3","")
  +T(66,30,"mesure à froid","tm","start")+T(486,52,"température","tm","end")+T(486,112,"performance","ta","end")
  +T(490,148,"temps d'utilisation","tm","end"),
  `L'appareil chauffe, puis réduit sa puissance : la performance mesurée au démarrage ne tient pas dans la durée. Allure illustrative.`],
"texture atlas": [156,
  L(70,37,204,52)+L(70,74,204,74)+L(70,112,204,96)
  +R(40,24,26,26)+C(53,74,13)+PG("40,124 53,100 66,124","n")
  +R(210,20,108,108,"hs")+seq(3,i=>seq(3,j=>R(216+34*i,26+34*j,28,28,"n")))
  +L(346,57,320,57,"a","a")+T(352,54,"marge entre","ta","start")+T(352,70,"les images","ta","start")
  +T(20,148,"objets différents","tm","start")+T(264,148,"une seule texture","tm"),
  `Des objets différents lisent leur image dans la même grande texture, sans changement de texture entre eux. La marge évite que les images voisines bavent l'une sur l'autre au filtrage.`],
"chunk streaming": [158,
  seq(7,i=>seq(5,j=>R(183+22*i,26+22*j,22,22,j===0||j===4?"s lm":i===0?"s d":i===6?"hs":i>0&&i<4||i>3&&i<6?"n":"n")))
  +C(260,81,5,"f")+L(232,14,292,14)+T(224,18,"déplacement","tm","end")
  +T(175,85,"libérés","tm","end")+T(345,85,"en chargement","ta","start")
  +T(260,152,"en mémoire, autour du joueur","tm"),
  `Le monde est découpé en morceaux. Seuls ceux qui entourent le joueur sont en mémoire : ceux qui approchent se chargent en tâche de fond, ceux qui s'éloignent sont libérés.`],
};
