import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"input buffering": [124,
  L(230,22,230,40,"a","a")+L(230,80,300,80,"a d","")+L(230,74,230,86,"a","")+L(300,74,300,86,"a","")
  +R(60,40,240,26,"n")+R(300,40,140,26,"hs")
  +T(230,16,"appui","ta")+T(180,57,"action en cours")+T(370,57,"exécutée","ta")+T(265,100,"en attente","ta")
  +L(60,112,450,112)+T(500,116,"temps","tm","end"),
  `La commande tombe pendant que l'action précédente se termine : le jeu la garde en attente et l'exécute dès que possible.`],
"camera damping / smoothing": [150,
  AX(60,120,480,22)+P("M60 100 H160 V40 H470","d","")+P("M60 100 H160 C200 46 280 40 470 40","a w3","")
  +T(210,32,"cible","tm")+T(250,76,"caméra : rejoint peu à peu","ta","start")
  +T(480,138,"temps","tm","end")+T(20,16,"position","tm","start"),
  `La cible saute d'un coup (pointillé) ; la caméra la rejoint progressivement, vite d'abord puis de plus en plus doucement.`],
"deceleration / friction curves": [150,
  L(60,125,300,125)+L(60,125,60,20)+L(90,125,90,30,"d lm","")+P("M60 40 H90 L108 125","","")+P("M60 40 H90 C150 44 220 112 290 125","a","")
  +T(90,142,"relâché","tm")+T(320,50,"friction forte : net","","start")+T(320,80,"friction faible : glace","ta","start")
  +T(300,142,"temps","tm","end")+T(20,16,"vitesse","tm","start"),
  `La même vitesse au moment de relâcher, deux arrêts : avec une friction forte le personnage s'arrête net, avec une friction faible il glisse.`],
"air control": [140,
  L(20,115,500,115,"","")+P("M50 115 Q120 -15 190 115")+P("M300 115 Q370 -15 440 115","d lm","")
  +P("M300 115 C330 30 384 20 386 60 C388 85 372 100 362 115","a","a")
  +T(120,134,"nul : saut engagé","tm")+T(400,134,"fort : corrigé en l'air","ta"),
  `Sans contrôle aérien, la trajectoire est fixée au départ. Avec un contrôle fort, le joueur la corrige en plein saut.`],
"fast fall": [140,
  L(20,115,500,115,"","")+P("M100 115 Q184.5 -2 269 33","","")+P("M269 33 Q314.5 52 360 115","d","")
  +P("M269 33 Q294 60 300 113","a","a")+C(269,33,4,"af")
  +T(280,24,"bas appuyé","ta","start")+T(372,90,"chute normale","tm","start")+T(250,134,"chute accélérée","ta"),
  `En appuyant vers le bas en l'air, le joueur quitte la courbe normale et rejoint le sol plus tôt.`],
"ledge forgiveness": [130,
  L(110,44,214,44)+R(260,60,220,60,"f")+R(222,28,36,40,"s d")+R(264,18,36,40,"hs")+P("M240 24 Q248 6 262 12","a","a")
  +T(110,36,"dash","tm","start")+T(250,86,"bloqué au coin","tm","end")+T(312,42,"hissé","ta","start")+T(420,50,"plateforme","tm"),
  `Le personnage en pointillés accroche le coin à quelques pixels près. Le jeu le hisse sur la plateforme au lieu de l'arrêter.`],
"step-up / step offset": [134,
  L(20,90,500,90,"d lm","")+P("M20 110 H150 V98 H250","","")+P("M290 110 H410 V56 H500","","")
  +R(96,70,26,40,"n")+R(172,58,26,40,"hs")+P("M128 84 Q146 62 168 70","a","a")+R(382,70,26,40,"n")
  +T(20,84,"seuil","tm","start")+T(135,128,"petite marche : montée","ta")+T(395,128,"trop haute : il faut sauter","tm"),
  `Sous le seuil de hauteur, la marche est franchie toute seule. Au-dessus, c'est un mur.`],
"slope handling": [140,
  L(90,115,194,55,"d lm","")+L(330,115,434,55,"d lm","")
  +P("M30 115 H90 L230 75","","")+P("M290 115 H330 L420 25","","")
  +C(157,86,9,"n")+C(378,54,9,"hs")+L(368,66,340,94,"a","a")
  +T(200,48,"limite","tm","start")+T(440,60,"limite","tm","start")
  +T(130,134,"sous la limite : collé au sol","tm")+T(390,134,"trop raide : glisse","ta"),
  `Sous l'angle limite, le personnage reste collé à la pente. Au-delà, il glisse.`],
"animation cancelling": [124,
  L(250,20,250,110,"a d","")
  +R(110,30,140,24,"n")+R(250,30,80,24,"s d")+R(330,30,110,24,"n")
  +R(110,78,140,24,"n")+R(250,78,110,24,"hs")
  +T(250,14,"appui","ta")+T(20,46,"sans","","start")+T(20,94,"avec","ta","start")
  +T(180,46,"attaque")+T(290,46,"fin","tm")+T(385,46,"esquive")
  +T(180,94,"attaque")+T(305,94,"esquive","ta")+T(500,118,"temps →","tm","end"),
  `Sans annulation, l'esquive attend la fin de l'animation d'attaque. Avec, elle la coupe et part dès l'appui.`],
"animation principles (anticipation, follow-through, overshoot)": [160,
  L(60,50,470,50,"d lm","")
  +P("M60 110 H190 C240 110 270 38 320 38 C345 38 350 50 380 50","d","")
  +P("M60 110 H110 C130 110 135 128 155 128 C185 128 200 28 240 28 C262 28 268 50 300 50 H470","a w3","")
  +T(60,102,"départ","tm","start")+T(150,146,"anticipation","ta")+T(240,18,"overshoot","ta")
  +T(476,42,"pose finale","tm","end")+T(340,82,"follow-through","","start")+T(340,98,"(ce qui traîne)","tm","start")+T(500,154,"temps →","tm","end"),
  `Le geste recule avant de partir (anticipation), dépasse la pose finale puis y revient (overshoot). Ce qui traîne, en pointillé, arrive après l'arrêt (follow-through).`],
"inverse kinematics (ik) / foot planting": [150,
  P("M20 120 H220 V100 H330 V120 H500","","")
  +L(250,40,250,14,"w3","")+L(250,40,245.7,85.8,"w3","")+L(245.7,85.8,215,120,"w3","")+L(250,40,293.8,54.4,"w3","")+L(293.8,54.4,300,100,"w3","")
  +C(250,40,4,"n")+C(245.7,85.8,4,"n")+C(293.8,54.4,4,"n")+C(215,120,5,"af")+C(300,100,5,"af")
  +T(238,36,"hanche","tm","end")+T(215,140,"cible","ta")+T(342,98,"cible","ta","start")+T(312,50,"angles calculés","","start"),
  `On donne le point où poser chaque pied ; le calcul en déduit les angles de la hanche et du genou. Les pieds suivent ainsi un sol irrégulier.`],
"feedback layering (sound + visual + haptic)": [150,
  [34,60,86,112].map(y=>L(110,y,500,y,"lm","")).join("")
  +R(200,26,24,16,"hs")+R(200,52,90,16,"hs")+R(200,78,56,16,"hs")+R(200,104,120,16,"hs")+L(200,14,200,128,"a","")
  +T(20,38,"flash","","start")+T(20,64,"son","","start")+T(20,90,"caméra","","start")+T(20,116,"vibration","","start")
  +T(200,144,"même image","ta")+T(500,144,"temps →","tm","end"),
  `Un tir réussi : flash, son d'impact, recul de caméra et vibration partent à la même image. Durées illustratives.`],
"readability / telegraphing": [112,
  R(170,40,190,26,"s d")+R(80,40,90,26,"hs")+R(360,40,70,26,"n")
  +T(125,30,"pose, son, éclat","ta")+T(125,57,"annonce","ta")+T(265,57,"temps de réagir")+T(395,57,"coup")
  +L(80,88,440,88)+T(500,92,"temps","tm","end"),
  `L'attaque s'annonce assez tôt : entre le signal et le coup, le joueur a le temps de réagir.`],
"momentum preservation": [150,
  AX(60,125,480,22)+L(200,125,200,30,"d lm","")+L(340,125,340,30,"d lm","")
  +P("M60 125 C100 64 150 60 200 60 V100 C240 72 300 64 340 62 V100 C380 74 430 66 470 64","d","")
  +P("M60 125 C100 64 150 60 200 60 H470","a w3","")
  +T(130,142,"course","tm")+T(270,142,"saut","tm")+T(405,142,"glissade","tm")
  +T(476,50,"conservée","ta","end")+T(270,118,"sinon : perdue","tm")+T(20,16,"vitesse","tm","start"),
  `En orange, la vitesse acquise traverse les transitions. En pointillé, un jeu qui la casse à chaque changement d'action. Allures illustratives.`],
"invincibility frames (i-frames)": [124,
  R(120,50,220,26,"n")+R(170,50,100,26,"hs")+L(220,20,220,48)+L(310,20,310,48)
  +T(112,67,"esquive","tm","end")+T(220,67,"invincible","ta")+T(220,14,"attaque")+T(310,14,"attaque")
  +T(220,96,"aucun dégât","ta")+T(310,96,"touché","tm")+T(500,116,"temps →","tm","end"),
  `Pendant une partie de l'esquive, le personnage ne peut pas être touché : l'attaque qui tombe dans cette fenêtre le traverse.`],
"bullet magnetism": [130,
  L(58,70,480,70,"d","")+C(400,48,34,"s d a")+C(400,48,16,"n")+P("M58 70 H250 Q330 70 383 54","a","a")+C(50,70,7,"f")
  +T(150,90,"ligne de visée","tm")+T(300,44,"balle déviée","ta","end")+T(444,30,"cible","tm","start")+T(410,104,"marge élargie","ta"),
  `Le viseur passe à côté de la cible et ne bouge pas ; c'est la balle qui est légèrement déviée vers elle.`],
"silhouette readability": [132,
  C(60,64,24,"f")+C(125,64,24,"f")+C(190,64,24,"f")
  +R(310,24,18,76,"f")+PG("350,100 380,34 410,100","f")+C(450,74,26,"f")
  +T(125,122,"même contour : confondus","tm")+T(393,122,"contours distincts : reconnus","ta"),
  `Réduits à leur seule silhouette, trois personnages de même contour ne se distinguent plus ; trois contours différents se reconnaissent d'un coup d'œil.`],
"weight transfer": [150,
  L(20,106,500,106,"","")
  +[50,300].map(x=>R(x,50,150,30,"n",6)+C(x+30,92,14)+C(x+120,92,14)).join("")
  +L(170,12,170,46,"a w3","a")+L(80,32,80,46)+L(330,12,330,46,"a w3","a")+L(420,32,420,46)
  +T(250,20,"sens de marche →","tm")+T(125,128,"freinage : avant chargé","ta")+T(375,128,"accélération : arrière chargé","ta"),
  `Au freinage, le poids se reporte sur les roues avant ; à l'accélération, sur les roues arrière. Les roues chargées gagnent de l'adhérence.`],
"camera collision / spring arm": [156,
  L(30,120,230,120,"","")+L(76,102,196,52,"","")+C(70,110,10,"f")+R(196,40,20,14,"n")
  +L(280,120,500,120,"","")+L(410,64,446,50,"d lm","")+R(446,40,20,14,"s d lm")+R(400,18,10,102,"f")
  +L(326,102,384,78,"a w3","")+C(320,110,10,"f")+R(376,64,20,14,"hs")
  +T(130,146,"voie libre","tm")+T(456,30,"prévue","tm")+T(340,56,"bras raccourci","ta")+T(390,146,"mur derrière le personnage","tm"),
  `À gauche, le bras a toute sa longueur. À droite, un mur coupe la ligne entre le personnage et la caméra : le bras se raccourcit pour garder la caméra devant le mur.`],
"virtual camera rigs": [156,
  L(110,57,255,116,"lm","")+L(410,57,265,116,"lm","")+L(260,38,260,112,"a","a")
  +P("M124 46 Q260 16 394 46","a d","a")+R(99,43,22,14,"s d")+R(399,43,22,14,"s d")+R(249,24,22,14,"hs")+C(260,122,8,"f")
  +T(110,32,"exploration","tm")+T(410,32,"visée","tm")+T(260,14,"caméra réelle","ta")
  +T(120,84,"priorité 10","tm","end")+T(400,84,"priorité 20","tm","start")+T(260,148,"sujet","tm"),
  `Deux caméras virtuelles décrivent chacune un cadrage. Quand la plus prioritaire s'active, la caméra réelle glisse d'un cadrage à l'autre en fondu. Priorités d'exemple.`],
"group framing": [154,
  R(82,50,96,54,"s a")+R(102,68,56,18,"s d lm")+C(102,68,5,"f")+C(158,86,5,"f")
  +R(290,18,192,108,"s a")+R(330,54,112,36,"s d lm")+C(330,54,5,"f")+C(442,90,5,"f")
  +T(130,146,"cibles proches","tm")+T(386,146,"éloignées : cadre élargi","ta"),
  `Vue de dessus. Le cadre de la caméra (en orange) s'ajuste à la boîte qui englobe les cibles : le groupe occupe toujours la même part de l'image.`],
"secondary motion (spring bones / jiggle)": [148,
  [[90,[[90,54],[90,74],[90,94],[90,114]],""],[260,[[260,54],[250,72],[236,88],[218,100]],"a"],[430,[[430,54],[436,73],[446,90],[460,104]],"a"]]
    .map(([x,p,c])=>P("M"+p.map(q=>q.join(" ")).join(" L"),c+" w3","")+p.slice(1).map(q=>C(q[0],q[1],3,"f")).join("")+C(x,40,14,"n")).join("")
  +L(232,14,288,14)+T(90,138,"immobile","tm")+T(260,138,"en mouvement","ta")+T(430,138,"arrêt : dépasse","ta"),
  `La chaîne d'os suit la tête avec retard : elle traîne pendant le mouvement, dépasse à l'arrêt, puis le ressort la ramène vers sa pose.`],
};
