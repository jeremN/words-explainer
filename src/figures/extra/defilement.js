import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Trois états d'un élément sticky : x de la fenêtre, haut du conteneur (null = sorti par le haut), y de l'élément collant. */
const sticky=(x,top,hy)=>(top===null?P(`M${x+10} 12 V44 H${x+100} V12`,"lm","")
  :R(x+10,top,90,70,"s lm")+[30,42,54].map(d=>L(x+20,top+d,x+90,top+d,"lm","")).join(""))
  +R(x+10,hy,90,14,"hs")+R(x,34,110,80,"s w3");
const SQ=x=>`M${x} 90 C${x+20} 20 ${x+40} 20 ${x+50} 60 S${x+80} 110 ${x+100} 40`;
const page=(x,extra)=>R(x+10,34,130,24,"n")+R(x+10,62,130,24,"hs")+T(x+75,78,"ce qu'on lit","ta")+R(x+10,90,130,24,"n")+extra+R(x,50,150,70,"s w3");
export default {
"sticky positioning": [168,
  sticky(40,74,74)+sticky(205,14,34)+sticky(370,null,30)
  +T(95,26,"fenêtre","tm")+T(95,160,"1 défile","tm")+T(260,160,"2 reste collé","ta")+T(425,160,"3 repart","tm"),
  `L'élément (en couleur) monte avec son conteneur, s'arrête au bord de la fenêtre tant que le conteneur est là, puis s'en va avec lui.`],
"pin and scrub": [156,
  L(160,52,160,120,"d lm","")+L(380,52,380,120,"d lm","")
  +R(60,30,100,22,"n")+T(110,45,"arrive","tm")+R(160,30,220,22,"hs")+T(270,45,"épinglée à l'écran","ta")+R(380,30,100,22,"n")+T(430,45,"repart","tm")
  +L(60,120,480,120,"lm","")+P("M60 120 H160 L380 70 H480","a w3","")
  +T(152,112,"0 %","tm","end")+T(388,88,"100 %","tm","start")+T(250,80,"animation","ta","end")
  +T(480,144,"défilement →","tm","end"),
  `Tant que la section est épinglée, le défilement ne la déplace plus : il fait avancer son animation, de 0 à 100 %. Ensuite la page reprend.`],
"scrollytelling": [162,
  R(60,20,400,120,"n")+L(212,81,248,81,"a","a")
  +R(80,28,130,30,"s lm")+T(145,47,"étape 1","tm")+R(80,66,130,30,"hs")+T(145,85,"étape 2","ta")+R(80,104,130,30,"s lm")+T(145,123,"étape 3","tm")
  +R(250,32,190,96,"n")+L(270,118,420,118,"","")+R(285,88,30,30,"n")+R(330,63,30,55,"hs")+R(375,78,30,40,"s lm d")
  +T(145,156,"texte qui défile","tm")+T(345,156,"visuel fixe, mis à jour","tm"),
  `Le texte défile à gauche ; à chaque étape qui passe, le visuel resté en place à droite change d'état.`],
"scroll snap": [150,
  T(20,49,"lâché","tm","start")+[110,242,374].map(x=>R(x,26,120,40,"n")).join("")+R(188,20,144,52,"s w3")
  +L(260,74,260,90,"a","a")
  +T(20,119,"calé","ta","start")+R(68,96,120,40,"n")+R(200,96,120,40,"hs")+R(332,96,120,40,"n")+R(188,90,144,52,"s w3"),
  `Le doigt lâche la bande à cheval sur deux cartes (cadre épais : la fenêtre). Le défilement finit seul sa course jusqu'à la position prévue la plus proche.`],
"stacking cards": [166,
  R(185,25,150,60,"n")+R(185,43,150,60,"n")+R(185,61,150,60,"hs")+R(185,130,150,30,"s d")+R(170,15,180,130,"s w3")
  +T(197,38,"1")+T(197,56,"2")+T(197,76,"3","ta")+T(197,158,"4","tm")
  +L(365,152,365,112,"a","a")+T(377,136,"défilement","tm","start")
  +T(377,40,"collées en haut,","tm","start")+T(377,56,"décalées","tm","start"),
  `Chaque carte monte, se colle un peu plus bas que la précédente et se fait recouvrir par la suivante.`],
"horizontal scroll section": [146,
  [0,1,2,3].map(i=>R(110+96*i,40,90,60,i===1?"hs":"n")+T(155+96*i,74,String(i+1),i===1?"ta":"tm")).join("")
  +R(196,28,110,84,"s w3")+T(251,20,"fenêtre épinglée","tm")
  +L(60,44,60,104,"","k")+T(60,124,"défilement","tm")
  +L(484,124,394,124,"a","a")+T(382,128,"la bande glisse","ta","end"),
  `On défile vers le bas, mais la section reste en place et c'est sa bande de contenu qui avance de côté.`],
"hide-on-scroll header": [168,
  R(110,34,120,110,"n",6)+R(110,12,120,18,"s d")+[52,68,84,100,116].map(y=>L(122,y,218,y,"lm w3","")).join("")
  +L(88,60,88,118,"","k")+T(170,162,"on descend : caché","tm")
  +R(290,34,120,110,"n",6)+R(290,34,120,20,"hs")+[70,86,102,118].map(y=>L(302,y,398,y,"lm w3","")).join("")
  +L(432,118,432,60,"a","a")+T(350,162,"on remonte : revenu","ta"),
  `Le sens du défilement décide : vers le bas, l'en-tête sort par le haut de l'écran ; au premier mouvement vers le haut, il revient.`],
"scrollspy": [150,
  [0,1,2,3].map(i=>T(46,40+24*i,"Section "+(i+1),i===2?"ta":"tm","start")).join("")+R(34,76,3,16,"af")
  +L(238,88,128,84,"a d","a")
  +R(260,8,130,24,"s lm")+R(260,34,130,24,"s lm")+R(260,66,130,44,"hs")+R(260,118,130,24,"s lm")
  +T(325,24,"1","tm")+T(325,50,"2","tm")+T(325,92,"Section 3","ta")+T(325,134,"4","tm")
  +R(246,61,158,54,"s w3")+T(414,92,"fenêtre","tm","start"),
  `Le sommaire suit la lecture : la section qui occupe la fenêtre est celle qu'il met en évidence.`],
"image sequence scrubbing": [146,
  [0,1,2,3,4,5,6,7,8,9].map(i=>{const x=77+40*i,a=(i*18-90)*Math.PI/180;
    return R(60+40*i,30,34,34,i===6?"hs":"n")+L(x,47,(x+12*Math.cos(a)).toFixed(1),(47+12*Math.sin(a)).toFixed(1),i===6?"a":"","");}).join("")
  +L(317,66,317,102,"a d","")+L(60,110,454,110,"w lm","")+C(317,110,7,"af")
  +T(257,20,"images extraites de la vidéo","tm")
  +T(60,136,"haut","tm","start")+T(300,136,"position de défilement","ta")+T(454,136,"bas","tm","end"),
  `La position dans la page désigne l'image à afficher : avancer ou reculer d'un cran de défilement change d'image.`],
"svg line drawing": [146,
  [40,210,380].map((x,i)=>P(SQ(x),"lm d","")+(i?`<path class="s a w3" pathLength="1" style="stroke-dasharray:${i===1?.5:1} 1" d="${SQ(x)}"/>`:"")).join("")
  +T(90,136,"décalage = longueur","tm")+T(260,136,"à mi-chemin","tm")+T(430,136,"décalage = 0","ta"),
  `Le trait est un seul tiret aussi long que le tracé. En réduisant son décalage (stroke-dashoffset), on le fait entrer peu à peu.`],
"split-text reveal": [140,
  R(160,48,200,36,"s")+["T","I","T","R","E"].map((c,i)=>R(165+40*i,52,30,28,"s lm d")+T(180+40*i,[71,71,78,102,110][i],c,i<2?"":i===2?"ta":"tm")).join("")
  +T(148,70,"masque","tm","end")+L(380,112,380,66,"a","a")+T(392,94,"en cascade","ta","start"),
  `Chaque lettre a son propre élément et monte à son tour dans le masque. En gris, celles qui attendent encore dessous, donc invisibles.`],
"clip-path reveal": [146,
  [40,200,360].map((x,i)=>R(x,24,[30,60,120][i],80,"as")+R(x,24,120,80,"s d")+L(x+[30,60,120][i],18,x+[30,60,120][i],110,"a w3","")
    +[0,1,2,3].map(c=>[50,80].map(y=>C(x+15+30*c,y,7,c<[1,2,4][i]?"f":"s lm d")).join("")).join("")
    +T(x+60,134,["75 % masqué","50 % masqué","tout visible"][i],i===2?"ta":"tm")).join(""),
  `Le contenu ne bouge pas et ne change pas d'opacité : c'est le bord de sa zone visible qui avance. Pourcentages illustratifs.`],
"scroll progress indicator": [160,
  R(60,10,90,130,"n")+R(60,10,90,45,"as")+R(60,10,90,130,"s")+R(52,55,106,40,"s w3")+T(170,36,"déjà lu","tm","start")+T(170,79,"fenêtre","tm","start")
  +R(270,40,210,80,"n")+R(270,40,105,8,"af")+R(270,40,210,8,"s")+[66,80,94,108].map(y=>L(284,y,466,y,"lm w3","")).join("")
  +T(105,156,"page entière","tm")+T(375,156,"barre remplie à moitié","ta"),
  `La barre traduit la position dans la page : ici la fenêtre est à mi-course, la barre est à moitié pleine.`],
"list virtualization (windowing)": [160,
  [0,1,2,3,4,5,6,7,8,9,10,11].map(i=>R(150,8+12*i,150,9,i>3&&i<9?"hs":"s lm d")).join("")+R(140,52,170,64,"s w3")
  +T(128,88,"fenêtre","tm","end")+T(322,88,"dans le DOM","ta","start")
  +T(322,30,"pas dans le DOM","tm","start")+T(322,144,"pas dans le DOM","tm","start"),
  `La liste est bien plus longue que la fenêtre, mais seules les lignes visibles existent vraiment ; les autres ne sont créées qu'à leur arrivée.`],
"scroll anchoring": [156,
  page(60,"")+page(310,R(320,6,130,24,"s d")+T(385,22,"chargé","tm"))
  +L(216,74,304,74,"a d","a")+T(260,66,"même place","ta")
  +T(135,146,"avant","tm")+T(385,146,"après : rien n'a sauté","tm"),
  `Du contenu s'insère au-dessus de la fenêtre (cadre épais). Le navigateur décale le défilement d'autant : le bloc en cours de lecture ne bouge pas à l'écran.`],
"smooth scrolling (scroll smoothing)": [150,
  AX(50,125,480,20)+P("M50 110 H150 V70 H280 V35 H470","d","")
  +P("M50 110 H150 C165 82 200 71 280 71 C295 46 330 36 470 35","a w3","")
  +T(100,102,"molette","tm")+T(400,62,"position affichée","ta")
  +T(20,14,"position","tm","start")+T(480,142,"temps →","tm","end"),
  `Chaque cran de molette fixe d'un coup une nouvelle cible (pointillé) ; la position affichée la rejoint en douceur, donc avec un léger retard.`],
};
