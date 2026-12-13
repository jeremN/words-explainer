import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const flipP=i=>20+125*i;
export default {
"interruptible animation": [150,
  AX(50,125,490,20)+L(50,35,490,35,"d lm","")+T(488,28,"cible","tm","end")
  +P("M50 125 C90 125 130 85 190 62","","")
  +P("M190 62 C230 46 250 35 290 35 H330 C370 35 390 125 450 125","d","")+T(330,28,"finit d'abord","tm")
  +P("M190 62 C220 50 240 50 265 70 S330 125 420 125","a w3","")+C(190,62,4,"af")
  +T(235,114,"reprise en vol","ta")+T(190,142,"interruption","ta")
  +T(20,14,"position","tm","start")+T(490,142,"temps →","tm","end"),
  `L'ordre s'inverse en plein vol. L'animation interruptible fait demi-tour depuis sa position et sa vitesse du moment, sans cassure ; l'autre va d'abord au bout.`],
"enter / exit transitions": [140,
  [120,360,430].map(x=>L(x,20,x,108,"d lm","")).join("")
  +T(20,40,"DOM","","start")+R(120,26,240,20,"n")+R(360,26,70,20,"hs")+T(395,16,"gardé pour la sortie","ta")
  +T(20,90,"opacité","","start")+P("M90 100 H120 L190 66 H360 L430 100 H470","w3","")
  +T(150,60,"entrée","tm")+T(395,60,"sortie","tm")
  +T(120,128,"ajouté","tm")+T(364,128,"retrait demandé","tm","end")+T(432,128,"retiré","tm","start"),
  `À l'entrée, l'élément est déjà là quand on l'anime. À la sortie, il faut le garder dans le DOM jusqu'à la fin de son animation.`],
"asymmetric timing": [130,
  T(20,45,"entrée","","start")+R(110,30,220,22,"n")+T(342,45,"on la suit des yeux","tm","start")
  +T(20,85,"sortie","ta","start")+R(110,70,105,22,"hs")+T(227,85,"libère la place vite","ta","start")
  +L(110,106,490,106,"","k")+T(110,123,"durée","tm","start"),
  `La sortie d'un élément dure moins longtemps que son entrée. Longueurs illustratives.`],
"transform origin from trigger": [166,
  box(40,18,70,26,"Menu")+R(40,54,170,90,"n")+R(62.75,54,59.5,31.5,"s a d")+R(52.25,54,110.5,58.5,"s a d")+C(75,54,4,"af")
  +T(125,160,"depuis le déclencheur","ta")
  +box(300,18,70,26,"Menu")+R(300,54,170,90,"n")+R(355.25,83.25,59.5,31.5,"s d")+R(329.75,69.75,110.5,58.5,"s d")+C(385,99,4,"f")
  +T(385,160,"depuis son centre","tm"),
  `Le même menu à trois moments de son ouverture. À gauche, il grandit à partir du bouton qui l'a ouvert ; à droite, à partir de son propre centre.`],
"flip (first, last, invert, play)": [150,
  [0,1,2,3].map(i=>R(flipP(i),30,105,90,"n lm")+T(flipP(i)+52,22,["1 First","2 Last","3 Invert","4 Play"][i],i>1?"ta":"")).join("")
  +R(28,38,36,24,"n")
  +R(flipP(1)+8,38,36,24,"s lm d")+R(flipP(1)+61,88,36,24,"n")
  +R(flipP(2)+61,88,36,24,"s d")+R(flipP(2)+8,38,36,24,"hs")+L(flipP(2)+72,86,flipP(2)+48,65,"a","a")
  +R(flipP(3)+8,38,36,24,"s d")+R(flipP(3)+61,88,36,24,"hs")+L(flipP(3)+46,64,flipP(3)+70,85,"a","a")
  +["position A","position B","ramené en A","transform → 0"].map((t,i)=>T(flipP(i)+52,140,t,"tm")).join(""),
  `On mesure le départ, on applique la mise en page finale, on ramène l'élément à son départ par un transform, puis on relâche ce transform : c'est lui seul qui s'anime.`],
"shared element transition": [160,
  R(120,15,110,130,"n",8)+[0,1,2].map(i=>R(130,28+34*i,24,24,i===1?"hs":"n")+L(162,36+34*i,216,36+34*i,"lm w3","")+L(162,45+34*i,198,45+34*i,"lm w3","")).join("")
  +R(290,15,110,130,"n",8)+R(300,25,90,60,"hs")+[98,109,120].map((y,i)=>L(300,y,i===2?350:390,y,"lm w3","")).join("")
  +P("M156 74 C200 74 240 55 298 55","a","a")
  +T(108,84,"liste","tm","end")+T(412,84,"détail","tm","start"),
  `La vignette ne disparaît pas pour laisser place à une autre image : elle glisse et grandit jusqu'à devenir l'en-tête de l'écran suivant.`],
"compositor-only properties": [140,
  L(98,70,163,70)+L(265,70,283,70)+L(385,70,403,70)+P("M160 120 H452 V88","a","a")
  +box(165,55,100,30,"layout")+box(285,55,100,30,"paint")+box(405,55,95,30,"composite","a")
  +T(20,74,"width, top","","start")+T(20,124,"transform, opacity","ta","start")+T(300,110,"sans layout ni paint","ta"),
  `Changer la largeur ou la position refait toute la chaîne. transform et opacity n'en demandent que la dernière étape.`],
"layout thrashing": [150,
  T(20,50,"alterné","","start")+[0,1,2].map(i=>box(110+112*i,34,44,24,"écr.")+R(158+112*i,34,8,24,"af")+box(170+112*i,34,44,24,"lire")).join("")
  +T(20,100,"groupé","","start")+[0,1,2,3,4,5].map(i=>box(110+50*i,84,44,24,i<3?"lire":"écr.")).join("")+R(410,84,8,24,"af")
  +R(110,126,8,14,"af")+T(126,138,"recalcul de la mise en page","ta","start"),
  `Chaque lecture qui suit une écriture oblige le navigateur à recalculer tout de suite. Regrouper les lectures puis les écritures ramène trois recalculs à un seul.`],
"rolling numbers": [146,
  R(240,22,34,104,"s lm d")+R(160,53,34,40,"n")+R(200,53,34,40,"n")+R(240,53,34,40,"hs")
  +T(177,78,"1")+T(217,78,"2")+T(257,44,"7","tm")+T(257,67,"8")+T(257,90,"9","ta")+T(257,116,"0","tm")
  +L(288,112,288,40,"a","a")+T(300,78,"le chiffre roule","ta","start"),
  `Passage de 128 à 129 : la colonne des unités défile derrière sa fenêtre, comme la roue d'un compteur ; les autres chiffres ne bougent pas.`],
"hover intent": [148,
  L(230,22,230,118,"a d","")+T(230,14,"délai écoulé","ta")
  +T(20,45,"passage","","start")+R(120,30,70,22,"n")+T(155,45,"survol")+T(260,45,"rien ne s'ouvre","tm","start")
  +T(20,95,"arrêt","","start")+R(120,80,110,22,"n")+T(175,95,"survol")+R(230,80,170,22,"hs")+T(315,95,"menu ouvert","ta")
  +L(120,122,480,122,"","k")+T(120,140,"entrée du pointeur","tm","start")+T(480,140,"temps →","tm","end"),
  `Le menu ne s'ouvre que si le pointeur est encore là à la fin du délai ; un simple passage ne déclenche rien.`],
};
