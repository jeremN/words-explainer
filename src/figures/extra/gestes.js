import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Zoom ×1,5 d'un contenu autour d'un point (fx,fy). */
const zr=(x0,y0,x1,y1,fx,fy,c)=>R(fx+1.5*(x0-fx),fy+1.5*(y0-fy),1.5*(x1-x0),1.5*(y1-y0),c);
const pinch=x=>R(x+40,36,70,48,"s d")+C(x+37,58,7,"s")+C(x+63,34,7,"s");
export default {
"projection": [160,
  R(90,10,260,140,"n")+[[118,34],[322,34],[118,126],[322,126]].map(([x,y],i)=>C(x,y,12,i===1?"hs":"s d")).join("")
  +L(195,98,236,79,"","k")+L(236,79,284,57,"d","")+L(294,51,311,41,"a","a")
  +C(190,100,4,"f")+C(290,54,4,"af")
  +T(182,96,"relâché","","end")+T(250,42,"arrêt projeté","ta","end")+T(362,38,"cible choisie","ta","start")
  +T(138,130,"la plus proche","tm","start")+T(138,144,"du doigt","tm","start"),
  `Quatre coins possibles. Le doigt lâche l'objet près du coin bas gauche, mais son élan l'emmènerait en haut à droite : c'est ce coin qui est retenu.`],
"snap points": [160,
  R(180,10,160,140,"n",8)+L(180,40,348,40,"d lm","")+L(180,125,348,125,"d lm","")
  +R(180,85,160,65,"hs")+L(170,68,340,68,"d","")+L(260,69,260,83,"a","a")
  +R(180,10,160,140,"s",8)
  +T(162,72,"lâché ici","","end")+T(352,44,"palier haut","tm","start")+T(352,89,"palier moyen","ta","start")+T(352,129,"palier bas","tm","start"),
  `Un panneau inférieur à trois paliers : lâché entre deux positions, il vient se poser sur l'une d'elles.`],
"rubber-band overscroll": [150,
  AX(60,125,480,20)+L(210,20,210,65,"d lm","")+L(210,65,290,35,"d lm","")
  +L(60,125,210,65,"w3","")+P("M210 65 C260 46 340 34 470 30","a w3","")
  +T(210,14,"bord de la liste","tm")+T(150,116,"suit le doigt","","start")+T(350,64,"résiste de plus en plus","ta")
  +T(20,14,"contenu","tm","start")+T(480,142,"doigt →","tm","end"),
  `Jusqu'au bord, le contenu avance autant que le doigt. Au-delà, il suit de moins en moins ; relâché, il revient au bord.`],
"drag threshold": [146,
  C(130,70,34,"s a d")+P("M130 70 q7 -9 11 2 t-14 8 t5 -16 t6 9","","")+C(130,70,3.5,"f")+T(130,24,"seuil","ta")
  +T(130,134,"reste dedans : clic","tm")
  +C(330,70,34,"s a d")+L(330,70,363,62,"","")+P("M363 62 Q410 48 460 52","a w3","a")+C(330,70,3.5,"f")+C(363,62,3.5,"af")
  +T(370,134,"sort du cercle : glisser","ta"),
  `Le point noir est l'appui. Tant que le pointeur reste dans le petit cercle, le tremblement est ignoré ; le glisser ne commence qu'une fois le cercle franchi.`],
"touch target size": [134,
  R(80,30,64,64,"as")+R(80,30,64,64,"s a d")+L(105,55,119,69,"w3","")+L(119,55,105,69,"w3","")
  +T(160,50,"zone réactive","ta","start")+T(160,68,"plus grande","tm","start")+T(160,84,"que le dessin","tm","start")
  +C(395,66,24,"as")+[380,410].map(x=>R(x-9,53,18,18,"s d")+L(x-6,56,x+6,68,"w3","")+L(x+6,56,x-6,68,"w3","")).join("")
  +T(112,120,"44 pt chez Apple","tm")+T(395,120,"zones trop petites","tm"),
  `À gauche, la surface sensible déborde largement de l'icône. À droite, elle s'arrête au dessin : le doigt (disque) couvre les deux boutons à la fois.`],
"drag to reorder": [162,
  box(180,12,160,22,"1")+box(180,42,160,22,"3")+box(180,72,160,22,"4")+R(180,102,160,22,"s a d",4)+box(180,132,160,22,"5")
  +L(164,60,164,46,"","k")+L(164,90,164,76,"","k")+T(152,72,"s'écartent","tm","end")
  +box(206,94,160,22,"2","a")+T(378,122,"atterrira ici","ta","start"),
  `L'élément 2 est tenu sous le doigt. Les lignes 3 et 4 ont déjà remonté ; le vide en pointillé montre où il se posera si on le lâche.`],
"swipe actions": [150,
  T(20,41,"court","","start")+R(120,20,200,34,"n")+T(220,41,"message")+R(320,20,80,34,"hs")+T(360,41,"Archiver","ta")
  +L(310,66,250,66,"","k")+T(412,41,"révèle","tm","start")
  +T(20,111,"long","","start")+R(120,90,60,34,"n")+R(180,90,220,34,"hs")+T(290,111,"Archiver","ta")
  +L(380,136,200,136,"a","a")+T(412,111,"déclenche","ta","start"),
  `Un petit balayage vers la gauche découvre le bouton ; un balayage qui traverse la ligne lance l'action sans autre appui.`],
"pull to refresh": [160,
  R(170,10,180,140,"n",8)+C(260,32,9,"s a")+L(170,50,362,50,"a d","")
  +[0,1,2].map(i=>R(182,62+26*i,156,20,"s lm")).join("")
  +L(120,40,120,100,"","k")+T(120,120,"tirer","tm")
  +T(368,54,"seuil","ta","start")+T(368,76,"haut de la liste","tm","start"),
  `La liste est tirée vers le bas. Tant que son haut n'a pas dépassé le seuil, rien ne se passe ; au-delà, relâcher lance le rechargement.`],
"edge swipe back": [160,
  R(184,14,66,132,"as")+[40,58,76,94].map(y=>L(266,y,326,y,"lm w3","")).join("")+L(250,10,250,150,"w3","")
  +R(180,10,160,140,"s",8)+L(184,112,252,112,"a","a")+C(262,112,6,"af")
  +T(168,44,"page précédente","tm","end")+T(168,116,"depuis le bord","ta","end")
  +T(352,60,"page en cours","","start")+T(352,76,"suit le doigt","tm","start"),
  `Le doigt part du bord gauche et pousse la page en cours vers la droite ; la page précédente se découvre dessous au fil du geste.`],
"marquee selection": [150,
  R(150,12,170,88,"as")
  +[0,1].map(r=>[0,1,2,3].map(c=>R(70+100*c,24+60*r,64,36,c===1||c===2?"hs":"n")).join("")).join("")
  +R(150,12,170,88,"s a d")+C(150,12,3.5,"f")+C(320,100,3.5,"af")
  +T(142,16,"appui sur le fond","tm","end")+T(260,142,"4 éléments touchés : sélectionnés","ta"),
  `Le glisser trace un rectangle entre le point d'appui et le pointeur ; tout ce qu'il touche est sélectionné.`],
"range selection (shift-click)": [152,
  [0,1,2,3,4,5].map(i=>R(180,12+22*i,160,18,i>0&&i<5?"hs":"n")).join("")
  +L(140,43,176,43,"","k")+T(132,47,"clic","","end")+L(140,109,176,109,"","k")+T(132,113,"Maj + clic","","end")
  +P("M348 34 H358 V118 H348","a","")+T(368,80,"tout l'intervalle","ta","start"),
  `Deux clics suffisent : le premier pose une borne, le second avec Maj sélectionne toutes les lignes entre les deux.`],
};
