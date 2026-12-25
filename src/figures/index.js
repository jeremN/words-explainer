import { T, L, P, C, box, FIG } from "./base.js";
/* Deuxième série de planches. Mêmes aides que figs-base.js : T (texte), L (ligne), P (chemin), C (cercle), box. */
const R=(x,y,w,h,c="n",rx=0)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:""}/>`;
const PG=(pts,c="hs")=>`<polygon class="${c}" points="${pts}"/>`;
const ngon=(cx,cy,r,n,c="n")=>PG(Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n-Math.PI/2;return (cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1)}).join(" "),c);
const ticks=(xs,y,c="")=>xs.map(x=>L(x,y-10,x,y+10,c,"")).join("");
const fan=(x,y,r,degs,c="a",m="a")=>degs.map(d=>L(x,y,(x+r*Math.cos(d*Math.PI/180)).toFixed(1),(y-r*Math.sin(d*Math.PI/180)).toFixed(1),c,m)).join("");

Object.assign(FIG,{
"jump buffering":[120,
  R(180,24,80,66,"as")+L(20,90,500,90,"","")+P("M60 20 Q200 20 260 90","d","")+P("M260 90 Q330 0 400 90","a","a")
  +C(215,60,5,"af")+T(215,44,"appui","ta")+T(90,14,"chute","tm")+T(220,112,"tampon : 8 frames","ta")+T(410,60,"saut déclenché","","start"),
  `L'appui arrive avant le sol ; le jeu le garde en mémoire et saute à l'atterrissage.`],
"screen shake / trauma":[140,
  L(50,115,490,115)+L(50,115,50,15)+L(70,115,70,30,"d","")+L(70,30,430,115,"","")+P("M70 30 Q200 105 430 115","a","")
  +T(70,132,"choc","tm")+T(480,30,"trauma (droite)","","end")+T(480,48,"secousse = trauma² (courbe)","ta","end")+T(490,132,"temps","tm","end"),
  `La jauge de trauma retombe régulièrement ; la secousse, élevée au carré, s'éteint plus vite et reste discrète pour les petits chocs.`],
"camera lead / look-ahead":[130,
  R(60,20,400,90)+L(260,20,260,110,"d","")+C(180,80,8,"f")+L(192,80,250,80,"a","a")
  +T(260,14,"centre de l'écran","tm")+T(180,62,"joueur")+T(360,62,"espace devant","ta")+T(360,78,"le joueur","ta"),
  `Le joueur n'est pas centré : la caméra lui laisse plus de place dans le sens où il va.`],
"acceleration curves":[150,
  L(60,125,300,125)+L(60,125,60,20)+L(60,40,300,40,"lm","")+P("M60 125 V40 H290","","")+P("M60 125 C110 60 180 40 290 40","a","")
  +T(320,50,"instantanée : nerveux","","start")+T(320,80,"progressive : lourd","ta","start")+T(300,142,"temps","tm","end")+T(20,16,"vitesse","tm","start")+T(52,44,"max","tm","end"),
  `Deux personnages qui atteignent la même vitesse maximale ne se ressemblent pas : tout tient au temps mis pour y arriver.`],
"apex hang / gravity modulation":[130,
  R(200,10,120,30,"as")+L(20,110,500,110,"","")+P("M100 110 C140 10 200 20 260 20 C320 20 380 10 420 110","","")
  +T(260,58,"gravité réduite au sommet","ta")+T(96,70,"montée","tm","end")+T(424,70,"chute rapide","tm","start"),
  `Le sommet du saut est étiré dans le temps pour laisser viser, puis la descente est accélérée.`],
"corner correction":[130,
  R(220,20,200,40,"f")+R(190,70,36,40,"s d")+R(150,70,36,40,"hs")+L(168,68,168,14,"a","a")
  +T(320,78,"plafond","tm")+T(168,126,"décalé de 6 px","ta")+T(232,126,"bloqué","tm","start"),
  `Le personnage en pointillés heurte le coin. Le jeu le pousse de quelques pixels et le saut continue.`],
"squash and stretch":[130,
  L(20,110,500,110,"","")+`<ellipse class="n" cx="120" cy="62" rx="18" ry="34"/>`+L(160,40,160,84,"","k")+C(260,62,26)
  +`<ellipse class="hs" cx="400" cy="94" rx="38" ry="16"/>`+T(120,18,"étiré : vitesse")+T(260,18,"repos")+T(400,66,"écrasé : impact","ta"),
  `Le volume reste le même : ce qui est gagné en hauteur est perdu en largeur.`],
"input dead zones / response curves":[150,
  C(110,75,55)+C(110,75,14,"hs")+T(110,146,"zone morte : ignorée","ta")
  +L(260,125,480,125)+L(260,125,260,20)+L(290,125,470,30,"d","")+P("M290 125 Q420 120 470 30","a","")+L(260,125,290,125,"a w3","")
  +T(480,142,"inclinaison","tm","end")+T(250,14,"vitesse","tm","start"),
  `À gauche, le centre du stick ne compte pas. À droite, la courbe donne de la finesse aux petits gestes et garde toute la vitesse au bord.`],
"aim assist / magnetism":[130,
  C(380,65,44,"hs")+C(380,65,16)+L(40,65,326,65,"","k")+T(170,54,"viseur : vitesse normale")+T(380,14,"cible","tm")+T(380,126,"zone de friction : ralenti","ta"),
  `Près de la cible, le viseur ralentit tout seul : il reste plus longtemps dessus sans que le joueur le remarque.`],
"flow":[170,
  PG("90,145 330,40 330,15 300,15 60,120 60,145")+L(60,145,330,145)+L(60,145,60,15)
  +T(130,50,"anxiété","tm")+T(262,126,"ennui","tm")+T(215,76,"flow","ta")+T(330,162,"compétence","tm","end")+T(20,12,"défi","tm","start")
  +T(350,60,"trop dur : décrochage","","start")+T(350,90,"trop facile : ennui","","start"),
  `Le flow tient dans une bande étroite où le défi grandit au même rythme que l'habileté.`],
"core loop":[150,
  P("M150 30 A45 45 0 1 1 149 30","a","a")+T(150,72,"boucle")+T(150,88,"de base")+T(150,142,"chaque minute","ta")
  +P("M370 20 A55 55 0 1 1 369 20","","k")+T(370,72,"boucle")+T(370,88,"longue")+T(370,146,"d'une session à l'autre","tm")
  +L(197,75,313,75,"d","k")+T(255,66,"alimente","tm"),
  `La petite boucle se joue en continu ; ce qu'elle produit nourrit la grande, qui donne une raison de revenir.`],
"difficulty curve / pacing":[150,
  L(50,125,490,125)+L(50,125,50,20)+P("M50 115 L120 80 L150 100 L230 55 L260 80 L340 35 L370 62 L450 20","a","")
  +T(150,118,"respiration","tm")+T(340,26,"pic","tm")+T(490,142,"temps","tm","end")+T(20,14,"intensité","tm","start"),
  `L'intensité monte en dents de scie : chaque pic est suivi d'un creux qui laisse souffler.`],
"debounce / throttle":[152,
  L(110,40,500,40,"lm","")+L(110,80,500,80,"lm","")+L(110,120,500,120,"lm","")
  +ticks([120,135,150,165,180,195,210,300,315,330,345,430,445],40)+ticks([240,375,475],80,"a w3")+ticks([120,180,300,430],120,"a w3")
  +T(20,44,"événements","","start")+T(20,84,"debounce","ta","start")+T(20,124,"throttle","ta","start")+T(500,148,"temps →","tm","end"),
  `Debounce attend le silence après chaque rafale. Throttle réagit pendant la rafale, mais à intervalle minimal.`],
"skeleton screens / placeholders":[134,
  R(40,20,200,90)+R(52,32,40,40,"as")+R(104,34,120,10,"as")+R(104,52,90,10,"as")+R(52,84,172,10,"as")
  +R(280,20,200,90)+R(292,32,40,40,"hs")+L(344,39,464,39,"","")+L(344,57,434,57,"","")+L(292,89,464,89,"","")
  +T(140,128,"pendant le chargement","tm")+T(380,128,"contenu arrivé, rien ne saute","tm"),
  `Le squelette occupe exactement la place du contenu final.`],
"fitts's law":[130,
  C(60,65,5,"f")+T(60,92,"curseur","tm")+R(440,20,20,14)+L(68,60,436,28,"d","k")+T(430,58,"petite, loin : lent","tm","end")
  +R(150,80,110,40,"hs")+L(68,70,148,92,"a","a")+T(205,97,"grande, proche","ta")+T(205,112,"rapide","ta"),
  `Le temps pour atteindre une cible dépend de sa distance et de sa taille.`],
"gestalt principles":[120,
  [60,80,100,160,180,200].map(x=>[40,60,80].map(y=>C(x,y,5,"f")).join("")).join("")+T(130,108,"proximité : deux groupes","tm")
  +[300,330,360,390,420,450].map(x=>C(x,45,7,"f")+C(x,70,7)).join("")+T(375,108,"similarité : deux rangées","tm"),
  `Personne n'a tracé de cadre, et pourtant l'œil voit des groupes.`],
"safe area / overscan":[144,
  R(110,15,300,110)+R(128,24,264,92,"s a d")+R(140,34,60,14,"hs")+R(330,90,50,16,"hs")+T(260,74,"zone sûre","ta")+T(260,140,"bord rogné sur certains écrans","tm"),
  `Tout ce qui compte reste à l'intérieur du cadre en pointillés.`],
"client-side prediction":[150,
  T(20,44,"Client","","start")+T(20,114,"Serveur","","start")+L(110,40,500,40,"lm","")+L(110,110,500,110,"lm","")
  +L(140,40,330,40,"a w","")+L(330,40,500,40,"w3","")+C(140,40,5,"f")+T(150,24,"appliquée tout de suite","ta","start")
  +L(140,46,222,104)+T(160,90,"entrée n° 12","tm","end")+C(230,110,5,"f")+L(238,104,326,48)+T(300,90,"état officiel","tm","start")
  +C(330,40,6,"af")+T(340,24,"réconciliation","ta","start"),
  `Le client n'attend pas le serveur pour bouger. Quand l'état officiel arrive, il s'y recale et rejoue ce qui n'a pas encore été confirmé.`],
"entity interpolation":[140,
  L(40,90,490,90)+ticks([100,220,340,460],90)+[100,220,340,460].map((x,i)=>T(x,118,"snap "+(i+1),"tm")).join("")
  +L(460,50,460,80,"d","")+T(460,40,"maintenant","tm")+L(300,50,300,90,"a","")+C(300,90,5,"af")+T(300,40,"affichage","ta")
  +L(300,68,460,68,"d","")+T(380,62,"retard voulu","ta"),
  `Les autres joueurs sont affichés un peu dans le passé, entre deux positions connues, plutôt que devinés.`],
"lag compensation / rewind":[140,
  C(60,70,8,"f")+T(60,100,"tireur")+L(70,70,328,70,"","k")+C(345,70,14,"hs")+T(345,40,"cible vue par le tireur","ta")
  +C(450,70,14)+T(450,104,"cible réelle","tm")+L(362,70,434,70,"d","k")+T(260,132,"le serveur rembobine pour juger le tir","tm"),
  `Le tireur voit le passé. Le serveur replace la cible là où elle était à cet instant avant de décider.`],
"rollback netcode":[140,
  [0,1,2,3,4,5,6,7].map(i=>R(40+50*i,60,44,30,i>2&&i<7?"hs":"n")).join("")+P("M362 56 V30 H212 V56","a","a")
  +T(287,22,"retour en arrière","ta")+T(112,108,"confirmées","tm")+T(287,108,"resimulées","ta")+T(412,108,"présent","tm")
  +L(212,118,212,94,"","k")+T(212,134,"vraie entrée adverse reçue ici","tm"),
  `Une entrée adverse arrive en retard : le jeu revient à cette image et recalcule jusqu'au présent, en une seule frame.`],
"interest management / relevancy":[160,
  R(180,14,120,120,"as")+[140,180,220,260,300,340,380].map(x=>L(x,14,x,134,"lm","")).join("")+[14,54,94,134].map(y=>L(140,y,380,y,"lm","")).join("")
  +C(240,74,6,"af")+C(200,40,4,"f")+C(280,100,4,"f")+C(350,50,4)+C(160,110,4)+T(240,152,"répliqué au joueur","ta")+T(396,78,"ignoré","tm","start"),
  `Le serveur n'envoie au joueur que ce qui se trouve dans les cases voisines de la sienne.`],
"race conditions":[146,
  T(20,44,"Thread A","","start")+T(20,114,"Thread B","","start")+L(110,40,500,40,"lm","")+L(110,110,500,110,"lm","")
  +C(150,40,5,"f")+T(150,26,"lit 5")+C(330,40,5,"f")+T(330,26,"écrit 6")+C(210,110,5,"f")+T(210,134,"lit 5")+C(400,110,5,"af")+T(400,134,"écrit 6","ta")
  +T(300,80,"deux incréments, un seul compté","ta"),
  `Les deux threads lisent la même valeur avant que l'autre ait écrit : une des deux mises à jour est perdue.`],
"fixed timestep":[136,
  L(110,40,500,40,"lm","")+L(110,90,500,90,"lm","")+ticks([110,150,210,235,300,380,405,470],40)+ticks([110,155,200,245,290,335,380,425,470],90,"a w3")
  +T(20,44,"rendu","","start")+T(20,94,"simulation","ta","start")+T(300,126,"pas constants, quel que soit le framerate","tm"),
  `Le rendu suit le rythme de la machine ; la simulation avance toujours du même pas.`],
"idempotency":[130,
  T(20,58,"client","","start")+L(90,40,230,40)+T(160,32,"payer #42")+L(90,70,230,70,"d","k")+T(160,90,"payer #42 (renvoi)","tm")
  +box(232,30,110,50,"serveur")+L(342,55,400,55,"a","a")+T(410,50,"un seul","ta","start")+T(410,66,"débit","ta","start"),
  `La même demande envoyée deux fois ne produit qu'un effet.`],
"frame budget":[110,
  R(40,36,110,30)+R(150,36,200,30,"hs")+R(350,36,40,30)+R(390,36,60,30)+R(450,36,30,30,"s d")
  +T(95,56,"simulation")+T(250,56,"rendu","ta")+T(370,28,"audio","tm")+T(420,56,"divers")+T(465,28,"marge","tm")
  +T(40,96,"0 ms","tm","start")+T(480,96,"16,7 ms","tm","end"),
  `À 60 images par seconde, tout doit tenir dans 16,7 ms. Chaque système reçoit sa part.`],
"lod (level of detail)":[134,
  L(140,20,470,20,"","k")+T(300,14,"distance","tm")+ngon(90,68,38,14)+ngon(260,68,28,6)+ngon(420,68,16,4)
  +T(90,128,"près : détaillé")+T(260,128,"moyen")+T(420,128,"loin : simplifié","tm"),
  `Plus l'objet est loin, moins il occupe de pixels, et moins il a besoin de triangles.`],
"culling (frustum, occlusion, distance, small-object)":[160,
  L(50,80,460,20,"","")+L(50,80,460,140,"","")+C(50,80,5,"f")+T(50,104,"caméra","tm")
  +R(230,66,26,26,"hs")+T(222,84,"visible","ta","end")+R(300,50,14,60,"f")+R(360,70,24,24,"s d")+T(372,112,"caché","tm")
  +R(200,130,24,22,"s d")+T(232,146,"hors champ","tm","start"),
  `Seul le carré plein est dessiné : l'un est hors du champ, l'autre derrière un mur.`],
"mip mapping":[130,
  R(60,30,64,64,"hs")+R(150,62,32,32)+R(205,78,16,16)+R(240,86,8,8)+R(262,90,4,4)
  +T(92,112,"mip 0")+T(166,112,"mip 1")+T(205,112,"mip 2, 3, 4","tm","start")+T(330,50,"près : la grande","","start")+T(330,80,"loin : la petite","ta","start"),
  `Chaque niveau fait la moitié du précédent. Le GPU choisit celui dont un texel couvre à peu près un pixel.`],
"path tracing":[162,
  R(230,14,80,10,"hs")+T(322,24,"lumière","","start")+L(100,140,480,140,"","")+L(470,20,470,140,"","")
  +C(40,120,5,"f")+T(40,146,"caméra","tm")+L(46,118,198,138,"a","")+L(200,140,468,82,"a","")+L(470,80,284,26,"a","a")
  +T(200,158,"rebond 1","tm")+T(462,112,"rebond 2","tm","end"),
  `Un chemin parmi des milliers : parti de la caméra, il rebondit jusqu'à trouver une lumière.`],
"bvh / blas / tlas":[140,
  R(40,20,440,110)+R(55,36,190,80,"s d")+R(275,36,190,80,"s d")+PG("80,96 110,56 140,96","n")+PG("160,100 185,70 210,100","n")
  +PG("300,90 330,50 360,90")+PG("390,100 420,66 450,100","n")+L(262,2,324,66,"a","a")
  +T(150,14,"boîte gauche : ignorée","tm")+T(410,14,"boîte droite : testée","ta"),
  `Le rayon ne teste que les triangles de la boîte qu'il traverse. Tout le reste est écarté d'un coup.`],
"global illumination (gi)":[162,
  C(60,34,8,"hs")+T(60,16,"lumière")+R(440,30,12,110,"f")+T(446,22,"mur","tm")+L(40,140,452,140,"","")
  +L(68,40,250,138,"","k")+T(110,112,"direct","","end")+L(68,34,438,70,"a","")+L(438,72,330,138,"a","a")
  +T(290,26,"rebond sur le mur","ta")+T(330,158,"sol teinté par le mur","ta"),
  `La lumière indirecte arrive après un rebond et prend au passage la couleur de ce qu'elle a touché.`],
"light clustering / tiled lighting":[156,
  C(160,60,45,"hs")+C(350,90,35,"hs")+[60,110,160,210,260,310,360,410,460].map(x=>L(x,14,x,134,"lm","")).join("")+[14,54,94,134].map(y=>L(60,y,460,y,"lm","")).join("")
  +C(160,60,3,"f")+C(350,90,3,"f")+T(260,152,"chaque tuile ne garde que les lumières qui la touchent","tm"),
  `Deux lumières, vingt-quatre tuiles : la plupart des pixels n'en calculent qu'une, ou aucune.`],
"shadow maps":[164,
  C(120,16,8,"hs")+T(136,20,"lumière","","start")+R(200,70,80,12,"f")+T(288,80,"obstacle","tm","start")+L(40,140,500,140,"","")
  +L(125,22,238,68,"","k")+L(244,82,393,138,"d","")+C(395,140,5,"af")+L(122,24,169,134,"","k")+C(170,140,5)
  +T(150,158,"éclairé","tm")+T(395,158,"plus loin que l'obstacle : ombre","ta"),
  `La lumière note la distance du premier obstacle sur chaque rayon. Un point plus éloigné que cette distance est dans l'ombre.`],
"pcf / pcss soft shadows":[160,
  C(40,30,10,"hs")+T(60,22,"lumière étendue","tm","start")+L(20,130,500,130,"lm","")+PG("110,126 110,134 420,152 420,108")+L(110,130,420,130,"w3","")
  +R(100,40,10,90,"f")+T(150,112,"net au contact","","start")+T(420,98,"flou au loin","ta","end"),
  `La pénombre s'élargit à mesure que l'ombre s'éloigne de l'objet qui la projette.`],
"ambient occlusion (ssao / gtao / rtao)":[150,
  L(60,120,460,120,"","")+L(260,120,260,20,"","")+fan(120,120,50,[30,60,90,120,150])+fan(240,120,50,[90,120,150])
  +L(240,120,260,108.5,"d","")+L(240,120,260,85.4,"d","")+T(120,140,"dégagé : clair","tm")+T(255,140,"coin : sombre","ta")
  +T(300,60,"moins de ciel visible,","","start")+T(300,76,"moins de lumière","","start"),
  `Au pied du mur, une partie des directions est bouchée : il arrive moins de lumière ambiante.`],
"brdf":[140,
  L(40,110,230,110,"","")+L(70,40,133,106,"","k")+L(135,108,200,40,"a","a")+T(135,134,"lisse : reflet net","tm")
  +P("M290 110 l10 -4 l10 5 l10 -5 l10 4 l10 -4 l10 5 l10 -5 l10 4 l10 -4 l10 5 l10 -5 l10 4 l10 -4 l10 5 l10 -5 l10 4 l10 -4 l10 4","","")
  +L(320,40,383,102,"","k")+[[450,40],[428,34],[466,62],[410,36],[472,84]].map(([x,y])=>L(385,104,x,y,"a","a")).join("")+T(385,134,"rugueux : reflet étalé","ta"),
  `La même lumière arrive sur deux matériaux. La BRDF décrit comment chacun la redistribue.`],
"fresnel":[150,
  L(40,100,480,100,"","")+C(60,30,5,"f")+T(60,18,"œil","tm")+L(64,36,110,98,"","k")+L(110,100,130,140,"d","k")+T(140,136,"à pic : on voit le fond","tm","start")
  +L(66,32,400,98,"a","")+L(400,98,480,82,"a","a")+T(400,122,"rasant : miroir","ta"),
  `Regardée de haut, l'eau est transparente. Regardée de biais, elle reflète le ciel.`],
"normal mapping":[120,
  L(40,60,240,60,"","")+[[60,52,30],[100,108,30],[140,140,28],[180,172,30],[220,228,30]].map(([x,tx,ty])=>L(x,60,tx,ty,"a","a")).join("")
  +T(140,100,"surface plate, normales inclinées","ta")+P("M290 60 q20 -24 40 0 q20 24 40 0 q20 -24 40 0 q20 24 40 0 q20 -24 40 0","","")+T(390,100,"le relief qu'on simule","tm"),
  `La géométrie reste plate. Seules les directions utilisées pour l'éclairage changent, et l'œil croit voir des bosses.`],
"subsurface scattering (sss)":[130,
  R(40,50,440,70,"as")+L(40,50,480,50,"","")+L(150,10,198,47,"","k")+P("M200 50 L230 80 L270 70 L300 95 L340 70 L360 50","a","")+L(360,50,400,12,"a","a")
  +T(130,20,"entrée","tm","end")+T(500,20,"sortie ailleurs","ta","end")+T(260,112,"diffusion dans la matière","tm"),
  `La lumière ne rebondit pas à la surface : elle entre, erre, et ressort plus loin, teintée par la matière.`],
"screen-space reflections (ssr)":[150,
  R(120,20,280,110)+T(260,14,"ce que l'écran contient","tm")+L(120,90,400,90,"lm","")+R(180,50,40,30,"hs")+R(180,96,40,24,"s a d")
  +R(440,50,40,30)+T(460,40,"hors écran","tm")+T(460,112,"pas de","tm")+T(460,126,"reflet","tm")+T(200,146,"reflété","ta"),
  `Le reflet est cherché dans l'image elle-même. Ce qui n'y figure pas ne peut pas apparaître.`],
"hybrid reflections (screen-space + ray traced + probe fallback)":[100,
  box(20,30,130,36,"dans l'image ?")+box(195,30,130,36,"rayon tracé ?")+box(370,30,130,36,"sonde","a")+L(150,48,195,48)+L(325,48,370,48)
  +T(172,40,"non","tm")+T(347,40,"non","tm")+T(85,88,"oui : reflet SSR","tm")+T(260,88,"oui : reflet exact","tm")+T(435,88,"dernier recours","ta"),
  `Trois techniques essayées dans l'ordre, de la moins chère à la plus grossière.`],
"physically based sky / atmospheric scattering":[174,
  P("M40 150 Q260 110 480 150","","")+P("M20 120 Q260 20 500 120","d","")+C(260,130,5,"f")+L(260,10,260,124,"","k")+L(24,112,254,129,"a","a")
  +T(270,40,"midi : trajet court, ciel bleu","","start")+T(24,168,"soir : trajet long, le bleu se perd en route, reste le rouge","ta","start"),
  `La couleur du ciel dépend de l'épaisseur d'air que la lumière du soleil doit traverser.`],
"volumetric fog / froxels":[150,
  PG("220,66.4 300,62.6 300,87.4 220,83.6")+L(40,75,460,15,"","")+L(40,75,460,135,"","")+L(40,75,460,55,"lm","")+L(40,75,460,95,"lm","")
  +[140,220,300,380,460].map(x=>{const h=(x-40)*60/420;return L(x,(75-h).toFixed(1),x,(75+h).toFixed(1),"","")}).join("")
  +C(40,75,5,"f")+T(40,100,"caméra","tm")+T(260,146,"un froxel : une case du champ de vision","ta"),
  `Le volume vu par la caméra est découpé en cases. Chacune stocke la densité du brouillard et la lumière qu'il reçoit.`],
"refraction":[150,
  R(40,70,440,70,"as")+L(40,70,480,70,"","")+T(470,60,"air","tm","end")+T(470,90,"eau","tm","end")+L(260,20,260,130,"d","")
  +L(140,10,258,68,"","k")+L(260,70,380,129,"lm","")+L(260,70,300,134,"a","a")+T(390,124,"sans déviation","tm","start")+T(240,124,"rayon dévié","ta","end"),
  `En entrant dans l'eau, le rayon se rapproche de la verticale. C'est pourquoi le fond paraît décalé.`],
"tone mapping (aces / agx)":[160,
  L(60,135,330,135)+L(60,135,60,20)+L(60,40,330,40,"lm","")+P("M60 135 L150 40 H320","d","")+P("M60 135 C120 60 180 44 320 41","a","")
  +T(52,44,"blanc","tm","end")+T(330,152,"luminosité de la scène","tm","end")+T(20,14,"écran","tm","start")
  +T(350,60,"coupe nette : brûlé","tm","start")+T(350,90,"courbe : transition","ta","start")+T(350,106,"douce vers le blanc","ta","start"),
  `Sans courbe, tout ce qui dépasse le blanc de l'écran est écrasé. La courbe garde du détail dans les hautes lumières.`],
"depth of field / bokeh":[130,
  C(100,60,30,"s d")+C(260,60,6,"f")+C(420,60,22,"s d")+T(100,116,"trop près : flou","tm")+T(260,116,"au point : net","ta")+T(420,116,"trop loin : flou","tm"),
  `Le même point lumineux à trois distances. Hors mise au point, il s'étale en disque : c'est le cercle de confusion.`],
"taa (temporal anti-aliasing)":[144,
  [0,1,2,3].map(i=>{const x=50+110*i,d=[[15,15],[45,45],[42,12],[12,48]][i];return R(x,30,60,60)+L(x,90,x+60,30,"lm","")+C(x+d[0],30+d[1],4,"af")+T(x+30,108,"image "+(i+1),"tm")}).join("")
  +T(260,136,"même pixel, quatre positions : la moyenne lisse le bord","tm"),
  `À chaque image, le point de mesure se décale un peu dans le pixel. Accumulées, ces mesures valent un suréchantillonnage.`],
"disocclusion":[140,
  R(150,40,80,60,"hs")+R(150,40,60,60,"s d")+R(230,40,60,60)+T(260,74,"objet")+L(215,26,285,26,"","k")+T(250,18,"déplacement","tm")
  +T(190,120,"zone révélée :","ta")+T(190,134,"aucun historique","ta"),
  `L'objet a bougé. La bande qu'il cachait vient d'apparaître, et l'image précédente n'en sait rien.`],
"tree growth models (space colonization, l-systems)":[150,
  L(80,130,80,70,"","")+L(220,130,220,80,"","")+L(220,80,195,50,"","")+L(220,80,245,50,"","")
  +L(380,130,380,85,"","")+L(380,85,350,58,"","")+L(380,85,410,58,"","")+L(350,58,335,36,"","")+L(350,58,362,34,"","")+L(410,58,398,34,"","")+L(410,58,425,36,"","")
  +L(120,100,170,100,"a","a")+L(270,100,320,100,"a","a")+T(145,92,"règle","ta")+T(295,92,"règle","ta")
  +T(80,146,"étape 1","tm")+T(220,146,"étape 2","tm")+T(380,146,"étape 3","tm"),
  `Un L-système : la même règle, « chaque bout se divise en deux », appliquée à répétition.`],
"occlusion / obstruction":[120,
  C(70,70,8,"hs")+T(70,100,"source")+R(250,20,14,100,"f")+C(450,70,8)+T(450,100,"auditeur")+L(80,70,248,70,"","k")+L(266,70,438,70,"d","k")
  +T(160,60,"son direct","tm")+T(352,60,"étouffé","ta"),
  `Le mur ne coupe pas le son : il en retire les aigus et le volume.`],
"adaptive / dynamic music":[156,
  R(120,96,360,18,"hs")+R(220,66,260,18,"hs")+R(340,36,140,18,"hs")+T(20,110,"nappe","","start")+T(20,80,"basse","","start")+T(20,50,"percussions","","start")
  +L(120,134,480,134,"","k")+T(300,152,"intensité du combat","tm"),
  `Les couches entrent une à une à mesure que la tension monte, sans jamais couper la musique.`],
"bisecting regressions":[126,
  L(60,50,460,50,"lm","")+[0,1,2,3,4,5,6,7,8].map(i=>C(60+50*i,50,10,i===8?"f":"n")).join("")+C(260,50,15,"s a")+C(360,50,15,"s a")
  +T(60,84,"bon","tm")+T(460,84,"cassé","tm")+T(260,84,"test 1","ta")+T(360,84,"test 2","ta")+T(260,116,"chaque test élimine la moitié des commits","tm"),
  `Neuf commits entre le bon et le cassé : trois ou quatre tests suffisent pour trouver le coupable.`],
"eventual consistency":[150,
  T(20,34,"copie A","","start")+T(20,74,"copie B","","start")+T(20,114,"copie C","","start")
  +L(100,30,140,30,"w3","")+L(140,30,490,30,"a w3","")+L(100,70,240,70,"w3","")+L(240,70,490,70,"a w3","")+L(100,110,340,110,"w3","")+L(340,110,490,110,"a w3","")
  +L(144,34,238,66,"d","k")+L(144,34,338,106,"d","k")+C(140,30,5,"af")+T(140,16,"écriture","ta")+T(190,146,"lectures différentes","tm")+T(420,146,"toutes à jour","ta"),
  `La nouvelle valeur atteint les copies l'une après l'autre. Entre-temps, la réponse dépend de la copie interrogée.`],
"local-first":[130,
  box(30,40,150,50,"base locale")+box(340,40,150,50,"serveur")+L(180,56,340,56,"d","k")+L(340,76,180,76,"d","k")
  +T(260,48,"synchro en fond","tm")+T(105,24,"appareil","tm")+T(30,114,"lit et écrit ici, même hors ligne","ta","start"),
  `L'application ne parle qu'à sa base locale. Le réseau sert à synchroniser, pas à fonctionner.`],
"feature flag":[130,
  box(30,45,110,40,"requête")+box(190,45,120,40,"flag actif ?","a")+L(140,65,190,65)+L(310,58,380,36)+L(310,72,380,96)
  +box(382,16,118,36,"nouveau code")+box(382,80,118,36,"ancien code")+T(340,36,"5 %","ta")+T(340,102,"95 %","tm"),
  `Le nouveau code est déjà en production, mais seule une fraction des requêtes y passe.`],
"workflow orchestration":[124,
  box(20,40,100,36,"étape 1")+box(160,40,100,36,"étape 2","a")+box(300,40,100,36,"étape 3")+L(120,58,160,58)+L(260,58,300,58)+L(400,58,440,58)+T(466,62,"fin")
  +P("M240 40 V20 H180 V40","a","a")+T(210,14,"échec : on relance","ta")+T(140,100,"état","tm")+T(140,114,"sauvé","tm")+T(280,100,"état","tm")+T(280,114,"sauvé","tm"),
  `Entre chaque étape, le moteur enregistre où il en est. Un échec ne fait rejouer que l'étape concernée.`],
"durable objects":[140,
  C(50,30,8)+C(50,70,8)+C(50,110,8)+L(60,32,228,64)+L(60,70,228,70)+L(60,108,228,76)+box(230,45,130,50,"objet #salon-42","a")
  +L(360,70,410,70)+box(412,50,90,40,"stockage")+T(50,136,"clients","tm")+T(295,118,"un seul exemplaire actif","ta"),
  `Tous les clients d'un même salon arrivent sur le même objet, qui possède son propre stockage.`],
"hick's law":[150,
  L(60,125,330,125)+L(60,125,60,20)+P("M60 120 C90 60 180 40 320 34","a","")+T(330,142,"nombre de choix","tm","end")+T(20,14,"temps de décision","tm","start")
  +T(350,60,"chaque option ajoutée","","start")+T(350,76,"coûte un peu moins,","","start")+T(350,92,"mais coûte toujours","","start"),
  `Le temps de décision croît vite au début, puis de plus en plus lentement.`],
"progressive disclosure":[146,
  R(40,20,180,80)+L(56,40,160,40,"","")+L(56,58,140,58,"","")+R(56,70,112,20,"hs")+T(112,84,"Plus d'options","ta")+L(225,70,295,70,"","k")
  +R(300,20,180,116)+L(316,40,420,40,"","")+L(316,58,400,58,"","")+[84,98,112,126].map(y=>L(316,y,440,y,"a","")).join("")+T(130,120,"d'abord l'essentiel","tm"),
  `Les réglages avancés existent, mais n'apparaissent que sur demande.`],
"jitter buffer":[134,
  L(90,30,490,30,"lm","")+L(90,110,490,110,"lm","")+ticks([100,118,190,260,272,350,440,452],30)+ticks([140,185,230,275,320,365,410,455],110,"a w3")
  +T(20,34,"arrivée","","start")+T(20,114,"lecture","ta","start")+T(290,74,"tampon : on attend un peu, on ressort régulier","ta"),
  `Les paquets arrivent par à-coups. Le tampon les retient un instant pour les rejouer à cadence fixe.`],
"data-oriented design / cache locality":[150,
  [0,1,2,3,4,5,6,7,8].map(i=>R(130+38*i,28,36,26,i%3===0?"hs":"n")+T(148+38*i,45,"xvh"[i%3],i%3===0?"ta":"tm")).join("")
  +[0,1,2,3,4,5,6,7,8].map(i=>R(130+38*i,88,36,26,i<3?"hs":"n")+T(148+38*i,105,"xvh"[Math.floor(i/3)],i<3?"ta":"tm")).join("")
  +T(20,46,"par objet","","start")+T(20,106,"par champ","ta","start")+T(300,142,"les données parcourues se suivent en mémoire","tm"),
  `Pour mettre à jour toutes les positions x, la seconde disposition lit trois cases voisines au lieu d'en sauter six.`],
"weenies / landmarks (navigation magnets)":[150,
  L(20,130,500,130,"","")+P("M20 130 Q100 90 180 130","","")+P("M300 130 Q360 100 420 130","","")+PG("440,130 455,30 470,130")
  +C(60,122,5,"f")+L(66,118,450,38,"a d","a")+T(455,22,"repère","ta")+T(60,142,"joueur","tm")+T(250,58,"visible de partout","ta"),
  `Un repère dépasse de tout le reste. Le joueur sait où aller sans qu'on le lui dise.`]
});

/* Troisième série : bases de la 3D et systèmes de jeu. */
const cell=(c,r,cls)=>R(100+40*c,15+30*r,40,30,cls);
Object.assign(FIG,{
"raycasting":[134,
  L(340,20,400,120,"w","")+L(60,90,374,90,"a","a")+L(382,90,480,90,"d lm","")+C(60,90,5,"f")+C(382,90,5,"af")+L(382,90,341,115)
  +T(60,112,"origine","tm")+T(210,80,"rayon","ta")+T(398,74,"point d'impact","","start")+T(330,130,"normale","tm","end")+T(480,108,"portée max","tm","end")+T(352,14,"mur","tm","end"),
  `Le rayon part d'un point, s'arrête au premier obstacle et renvoie le point d'impact et la normale.`],
"normals":[136,
  P("M40 110 H200 L300 60 H480","w","")+L(120,104,120,66,"a","a")+L(250,82,230,48,"a","a")+L(390,54,390,18,"a","a")
  +T(120,128,"sol : praticable","tm")+T(268,104,"pente","tm","start")+T(404,34,"normale","ta","start")+T(40,22,"toujours perpendiculaire","tm","start")+T(40,38,"à la surface","tm","start"),
  `Chaque face a sa flèche. Verticale : c'est un sol. Trop penchée : c'est un mur.`],
"hitbox and hurtbox":[140,
  R(120,40,50,84,"n")+R(112,32,66,100,"s d")+L(170,66,222,60,"w3","")+R(200,44,70,34,"hs")+R(258,44,44,80,"n")+R(250,36,60,96,"s d")
  +T(145,22,"hurtbox","tm")+T(226,36,"hitbox","ta")+T(280,22,"hurtbox","tm")+T(330,66,"recouvrement = touché","ta","start")+T(330,108,"pointillé : vulnérable","tm","start"),
  `La zone orangée frappe, les zones pointillées encaissent. Le coup porte quand elles se recouvrent.`],
"a* pathfinding":[150,
  [[1,0],[2,0],[1,2],[1,3],[4,0],[5,0],[5,2],[5,3]].map(([c,r])=>cell(c,r,"as")).join("")
  +Array.from({length:32},(_,i)=>cell(i%8,Math.floor(i/8),"s lm")).join("")+[[3,0],[3,1],[3,2]].map(([c,r])=>cell(c,r,"f")).join("")
  +P("M120 60 H200 V120 H280 V60 H352","a w3","a")+C(120,60,6,"f")+C(360,60,6,"af")
  +T(88,64,"départ","tm","end")+T(432,64,"arrivée","ta","start")+T(88,34,"mur","tm","end")+L(92,30,214,30,"lm","")+T(260,146,"cases orangées : explorées puis abandonnées","tm"),
  `La recherche part du départ, contourne le mur et garde le chemin le plus court vers l'arrivée.`],
"tunneling":[124,
  L(260,16,260,92,"w","")+C(190,54,9,"n")+C(330,54,9,"n")+L(202,54,316,54,"d a","a")
  +T(190,84,"image n","tm")+T(330,84,"image n+1","tm")+T(260,112,"mur jamais chevauché : aucune collision","ta"),
  `Entre deux images, la balle saute par-dessus le mur. Aucun test ne la voit dedans.`],
"spatial partitioning":[140,
  R(260,50,100,36,"as")+Array.from({length:12},(_,i)=>R(60+100*(i%4),14+36*Math.floor(i/4),100,36,"s lm")).join("")
  +[[90,30],[130,104],[200,64],[240,26],[410,34],[440,100],[392,70],[180,110],[84,74],[330,104]].map(([x,y])=>C(x,y,4,"f")).join("")
  +C(300,66,5,"af")+C(336,58,4,"f")+C(282,78,4,"f")+T(260,136,"seuls les voisins de case sont testés","ta"),
  `Les objets sont rangés par case. Pour le point orange, on ne regarde que sa case, pas toute la scène.`],
"camera deadzone":[132,
  R(110,12,300,96,"n")+R(200,36,120,48,"s d")+C(246,62,6,"f")+L(256,62,312,62,"a","a")
  +T(260,30,"zone morte","tm")+T(420,64,"écran","tm","start")+T(260,126,"la caméra ne bouge que si le joueur sort de la zone","tm"),
  `Dans le rectangle pointillé, le joueur se déplace sans entraîner la caméra.`],
"object pooling":[132,
  R(40,30,180,70,"n")+R(300,30,180,70,"n")+[0,1,2,3,4,5].map(i=>C(75+38*(i%4)+(i>3?19:0),52+26*Math.floor(i/4),8,"n")).join("")+[0,1,2].map(i=>C(350+40*i,65,8,"af")).join("")
  +P("M130 26 Q260 -8 388 26","a","a")+P("M390 104 Q260 138 132 104","","k")
  +T(130,118,"réserve","tm")+T(390,118,"en jeu","ta")+T(260,20,"emprunter","ta")+T(260,112,"rendre","tm"),
  `Les objets font l'aller-retour entre la réserve et la scène. Rien n'est créé ni détruit en cours de partie.`],
"headroom / lead room":[140,
  R(140,14,240,100,"n")+C(220,68,16,"f")+L(240,68,330,68,"a","a")+L(220,18,220,48,"d","")
  +T(288,58,"lead room","ta")+T(230,36,"headroom","tm","start")+T(260,132,"de l'air devant le regard, un peu au-dessus de la tête","tm"),
  `Le sujet est décalé du côté opposé à son regard, avec un peu d'espace au-dessus de la tête.`],
"aspect ratio":[150,
  R(30,30,107,80,"n")+R(165,30,142,80,"n")+R(335,30,160,67,"hs")
  +T(83,74,"4:3")+T(236,74,"16:9")+T(415,68,"2,39:1","ta")+T(83,130,"télévision d'avant","tm")+T(236,130,"écrans actuels","tm")+T(415,130,"cinéma large","tm"),
  `Trois formats courants : plus le cadre s'élargit, plus il se prête au paysage.`],
"pity timer":[140,
  L(50,115,490,115)+L(50,115,50,15)+P("M60 105 H330 L430 25","a","")+L(430,115,430,25,"d","")+C(430,25,5,"af")
  +T(195,96,"chance de base","tm")+T(350,56,"la chance monte","ta","end")+T(444,30,"100 %","ta","start")+T(60,132,"tirages sans récompense rare →","tm","start")+T(430,132,"plafond","tm"),
  `La chance reste basse, puis grimpe jusqu'à la certitude. La malchance a une limite connue.`],
"ai director":[140,
  L(50,115,490,115)+L(50,115,50,15)+P("M60 100 C90 100 100 40 130 40 S170 100 200 100 H260 C290 100 300 25 330 25 S370 100 400 100 H470","a","")
  +T(130,30,"pic","ta")+T(230,92,"répit","tm")+T(330,16,"pic","ta")+T(435,92,"répit","tm")+T(62,22,"stress","tm","start")+T(490,132,"temps","tm","end"),
  `Le directeur alterne montées et répits. Après chaque pic, il laisse souffler avant de relancer.`],
"delta time":[134,
  L(110,40,500,40,"lm","")+L(110,90,500,90,"lm","")+ticks([110,240,370,500],40)+ticks([110,175,240,305,370,435,500],90)
  +C(500,40,6,"af")+C(500,90,6,"af")+T(20,44,"30 i/s","","start")+T(20,94,"60 i/s","","start")+T(305,126,"pas × delta : même distance par seconde","ta"),
  `Deux fois moins d'images, mais des pas deux fois plus grands : les deux arrivent au même endroit.`]
});

/* Troisième série : interface, défilement, cadre, GPU, agents. */
const AX=(x0,y0,x1,y1)=>L(x0,y0,x1,y0,"","")+L(x0,y0,x0,y1,"","");

Object.assign(FIG,{
"spring animation (stiffness, damping, mass)":[150,
  AX(40,125,500,15)+L(40,45,500,45,"d lm","")+T(498,38,"cible","tm","end")
  +P("M40 125 C140 45 220 45 480 45","d","")+T(330,66,"easing : sans dépasser","tm","start")
  +P("M40 125 C80 10 120 15 160 52 S220 38 260 47 S330 43 480 45","a","")+T(140,24,"ressort : dépasse puis se pose","ta","start")
  +T(498,142,"temps →","tm","end"),
  `Une courbe d'easing a une durée fixe ; un ressort trouve sa durée tout seul et peut dépasser la cible avant de s'y poser.`],
"stagger":[150,
  [0,1,2,3,4].map(i=>R(110+i*34,12+i*22,190,16,"hs")+T(100,24+i*22,"élément "+(i+1),"tm","end")).join("")
  +L(110,128,470,128,"","")+L(110,122,110,134,"","")+L(144,122,144,134,"a","")+T(127,146,"décalage","ta")+T(470,146,"temps →","tm","end"),
  `Chaque élément démarre un peu après le précédent : l'œil lit la liste dans l'ordre.`],
"parallax scrolling":[140,
  R(30,20,140,100,"n")+T(100,14,"fenêtre","tm")
  +L(220,36,290,36,"","k")+T(300,40,"fond : 0,2","tm","start")
  +L(220,70,400,70,"a","a")+T(410,74,"milieu : 0,5","ta","start")
  +L(220,104,500,104,"","k")+T(500,124,"premier plan : 1","tm","end"),
  `Pour un même défilement, chaque couche parcourt une distance différente : le fond bouge le moins.`],
"scroll-linked animation (scrub)":[150,
  AX(40,120,230,20)+P("M40 120 H110 V30 H230","d","")+L(110,20,110,128,"lm","")+T(135,140,"déclenchée","tm")
  +AX(290,120,480,20)+L(290,120,480,30,"a","")+T(385,140,"liée","ta")
  +T(46,16,"avancement","tm","start")+T(230,112,"défilement →","tm","end")+T(480,112,"défilement →","tm","end"),
  `L'animation déclenchée se lance au seuil et se joue à sa vitesse ; l'animation liée avance et recule avec la page.`],
"concentric border radius":[150,
  R(40,20,200,110,"n",28)+R(52,32,176,86,"hs",16)+T(140,80,"16 = 28 − 12","ta")+T(140,146,"concentrique","tm")
  +R(280,20,200,110,"n",28)+R(292,32,176,86,"n",28)+T(380,80,"28 dans 28","tm")+T(380,146,"coins qui se pincent","tm"),
  `À gauche, le rayon intérieur vaut le rayon extérieur moins la marge ; à droite, le même rayon partout fait paraître la marge irrégulière dans les coins.`],
"safe triangle (submenu aim)":[160,
  R(30,20,170,120,"n")+[0,1,2,3].map(i=>T(46,46+i*28,["Ouvrir","Partager ▸","Copier","Supprimer"][i],i===1?"":"tm","start")).join("")
  +R(300,48,180,100,"n")+T(316,74,"E-mail","","start")+T(316,102,"Lien","","start")+T(316,130,"Message","","start")
  +PG("150,66 300,48 300,148")+C(150,66,4,"af")+P("M150 66 L290 120","a d","a")
  +T(212,40,"zone de sécurité","ta","start"),
  `Tant que le curseur reste dans le triangle qui mène au sous-menu, celui-ci reste ouvert, même au-dessus de « Copier ».`],
"momentum (velocity hand-off)":[150,
  AX(40,120,500,15)+P("M40 120 L200 40","","")+C(200,40,4,"f")+T(196,28,"relâché","","end")
  +P("M200 40 Q320 60 480 120","a","")+T(240,28,"garde la vitesse du doigt","ta","start")
  +P("M200 120 Q260 60 300 70 Q380 90 480 120","d","")+T(250,138,"repart de zéro : à-coup","tm")
  +T(46,16,"vitesse","tm","start")+T(498,138,"temps →","tm","end"),
  `Au relâché, l'animation hérite de la vitesse du geste. Repartir de zéro crée une cassure visible.`],
"rule of thirds / leading lines":[170,
  R(60,15,400,145,"n")+L(193,15,193,160,"lm d","")+L(327,15,327,160,"lm d","")+L(60,63,460,63,"lm d","")+L(60,112,460,112,"lm d","")
  +P("M60 160 L327 63","a","")+P("M180 160 L327 63","a","")+C(327,63,9,"af")+T(345,55,"sujet","ta","start"),
  `Le sujet sur un croisement des tiers, et les lignes de la scène qui y conduisent l'œil.`],
"dolly zoom (vertigo effect)":[150,
  R(30,20,210,110,"n")+P("M40 120 L80 92 L110 104 L150 86 L190 100 L230 90","","")+C(135,72,10,"f")+L(135,82,135,120,"","")
  +T(135,144,"caméra proche, grand angle","tm")
  +R(280,20,210,110,"n")+P("M285 120 L330 40 L380 90 L430 30 L485 110","a","")+C(385,72,10,"f")+L(385,82,385,120,"","")
  +T(385,144,"caméra loin, téléobjectif","tm"),
  `Le personnage garde la même taille ; c'est le décor qui s'étire derrière lui.`],
"j-cut / l-cut":[160,
  T(20,34,"image","tm","start")+R(80,20,180,22,"n")+R(260,20,220,22,"hs")+T(170,35,"plan A","")+T(370,35,"plan B","ta")
  +T(20,66,"son","tm","start")+R(80,52,130,22,"n")+R(210,52,270,22,"hs")+T(145,67,"son A","")+T(345,67,"son B","ta")
  +L(210,86,260,86,"a","")+T(235,100,"en J : on entend B avant de le voir","ta")
  +T(20,130,"en L : l'inverse, le son de A déborde sur l'image de B","tm","start"),
  `La coupe du son et celle de l'image ne tombent pas au même moment.`],
"warp divergence":[170,
  [0,1,2,3,4,5,6,7].map(i=>T(30,30+i*16,"t"+i,"tm","end")
    +(i<4?R(40,20+i*16,160,12,"hs"):R(40,20+i*16,160,12,"n"))
    +(i<4?R(210,20+i*16,160,12,"n"):R(210,20+i*16,160,12,"hs"))).join("")
  +T(120,160,"branche if : t0 à t3","ta")+T(290,160,"branche else : t4 à t7","ta")+T(440,90,"deux passes","tm"),
  `Les huit threads d'un même paquet prennent deux branches : le GPU joue l'une, puis l'autre, avec la moitié des threads au repos à chaque fois.`],
"roofline model":[160,
  AX(50,135,490,15)+P("M50 135 L250 40 L490 40","a","")+L(250,30,250,140,"lm d","")
  +C(120,112,5,"f")+T(130,124,"addition de vecteurs","tm","start")+C(400,52,5,"f")+T(400,70,"produit de matrices","tm")
  +T(52,50,"limité par la mémoire","ta","start")+T(380,30,"limité par le calcul","ta")
  +T(490,152,"intensité arithmétique →","tm","end")+T(56,22,"perf.","tm","start"),
  `Sous la pente, le calcul attend la mémoire ; sous le plafond, il utilise toute la puissance disponible.`],
"2x2 matrix":[170,
  L(260,15,260,155,"","")+L(60,85,460,85,"","")+R(60,15,200,70,"hs")
  +T(160,54,"à faire d'abord","ta")+T(360,54,"projets de fond","tm")+T(160,124,"petits gains","tm")+T(360,124,"à oublier","tm")
  +T(260,164,"effort faible ← → effort fort","tm")+T(470,20,"impact fort","tm","end"),
  `Deux critères, quatre cases : la case surlignée regroupe ce qui rapporte le plus pour le moins d'effort.`],
"peak-end rule":[150,
  AX(40,125,500,15)+P("M40 90 C90 80 120 100 160 95 S220 30 240 30 S300 90 340 88 S420 70 470 55","","")
  +C(240,30,6,"af")+T(240,20,"pic","ta")+C(470,55,6,"af")+T(470,45,"fin","ta")
  +T(46,16,"ressenti","tm","start")+T(498,142,"durée de l'expérience →","tm","end"),
  `Le souvenir retient surtout le moment le plus fort et la fin ; le reste pèse peu.`]
});

/* Quatrième série : code et IA. */
const ND=(x,y,t,hi)=>C(x,y,14,hi?"hs":"n")+T(x,y+4,t,hi?"ta":"");
const E=(a,b,c="")=>L(a[0],a[1],b[0],b[1],c,"");
const tree=(ox,nums,hi)=>{const p=[[ox,30],[ox-60,74],[ox+60,74],[ox-90,118],[ox-30,118],[ox+30,118],[ox+90,118]];
  return [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].map(([a,b])=>E(p[a],p[b])).join("")+p.map((q,i)=>ND(q[0],q[1],nums[i],hi)).join("")};
const noise=(ox,n,seed)=>{let r=seed,o="";for(let i=0;i<n;i++){r=(r*73+17)%1009;const x=ox+5+r%60;r=(r*73+17)%1009;const y=35+r%60;o+=C(x,y,1.5,"f")}return o};
const DJ={A:[60,80],B:[180,30],C:[180,130],D:[320,30],E:[320,130],F:[450,80]};

Object.assign(FIG,{
"big o notation":[162,
  AX(60,140,480,16)+L(60,128,440,128,"d","")+P("M60 136 C100 108 240 100 440 92","","")+L(60,140,440,56,"","")+P("M60 140 Q230 138 300 20","a","")
  +T(448,132,"O(1)","tm","start")+T(448,96,"O(log n)","","start")+T(448,60,"O(n)","","start")+T(308,24,"O(n²)","ta","start")
  +T(480,156,"taille des données →","tm","end")+T(66,14,"temps","tm","start"),
  `Quatre façons de grandir avec la taille des données. La courbe orange finit toujours par dépasser les autres.`],
"stack / queue":[150,
  box(30,96,90,28,"A")+box(30,66,90,28,"B")+box(30,36,90,28,"C","a")+L(160,50,126,50,"a","a")+T(130,26,"push / pop","ta","start")+T(75,142,"pile (LIFO)","tm")
  +box(290,60,50,30,"A","a")+box(342,60,50,30,"B")+box(394,60,50,30,"C")+L(486,75,450,75)+T(486,58,"entrée","tm","end")+L(286,75,256,75,"a","a")+T(262,58,"sortie","ta")
  +T(367,142,"file (FIFO)","tm")+T(367,116,"premier entré, premier sorti","tm"),
  `La pile rend le dernier élément posé ; la file rend le plus ancien.`],
"hash table":[140,
  T(20,74,"« chat »","","start")+L(84,70,118,70)+box(120,52,110,36,"hachage")+L(230,70,296,70,"a","a")+T(262,60,"2","ta")
  +[0,1,2,3,4].map(i=>R(300,14+22*i,60,22,i===2?"hs":"n")+T(372,29+22*i,i,i===2?"ta":"tm","start")).join("")
  +T(400,73,"« miaou »","ta","start")+T(175,112,"même clé, même case","tm"),
  `La clé passe par une fonction de hachage qui donne directement le numéro de la case : pas besoin de parcourir le tableau.`],
"binary search tree":[160,
  E([260,24],[360,66])+E([360,66],[420,112])+E([160,66],[100,112])+E([260,24],[160,66],"a w3")+E([160,66],[220,112],"a w3")
  +ND(260,24,"8")+ND(160,66,"3")+ND(360,66,"10")+ND(100,112,"1")+ND(220,112,"6",1)+ND(420,112,"14")
  +T(40,24,"on cherche 6","ta","start")+T(196,40,"6 &lt; 8","tm","end")+T(206,86,"6 &gt; 3","tm","start")
  +T(440,150,"à chaque nœud, on écarte tout un côté","tm","end"),
  `Plus petit à gauche, plus grand à droite : chaque comparaison élimine une moitié de l'arbre.`],
"bfs / dfs":[158,
  tree(130,[1,2,3,4,5,6,7])+tree(390,[1,2,5,3,4,6,7],1)+T(130,152,"BFS : niveau par niveau","tm")+T(390,152,"DFS : au fond d'abord","ta"),
  `Les numéros donnent l'ordre de visite. Le parcours en largeur avance par niveaux, le parcours en profondeur suit une branche jusqu'au bout.`],
"bloom filter":[120,
  T(260,20,"« chat »")+[150,246,374].map(x=>L(260,26,x,56,"a","a")).join("")
  +Array.from({length:12},(_,i)=>R(70+32*i,60,32,26,[2,5,9].includes(i)?"hs":"n")+T(86+32*i,78,[2,5,9].includes(i)?"1":"0",[2,5,9].includes(i)?"ta":"tm")).join("")
  +T(260,110,"trois fonctions de hachage, trois bits à 1","tm"),
  `Pour tester un élément, on regarde ses trois bits. Un seul à 0 : il est absent à coup sûr. Tous à 1 : il est probablement présent.`],
"two pointers / sliding window":[112,
  [3,1,4,1,5,9,2,6,5,3].map((v,i)=>R(60+40*i,40,40,32,i>2&&i<7?"hs":"n")+T(80+40*i,61,v,i>2&&i<7?"ta":"")).join("")
  +L(200,90,200,78,"a","a")+T(200,104,"gauche","ta")+L(320,90,320,78,"a","a")+T(320,104,"droite","ta")
  +T(260,24,"fenêtre : somme = 17","ta")+L(346,20,400,20),
  `Deux indices délimitent une fenêtre qui glisse sur le tableau : on met la somme à jour au lieu de tout recalculer.`],
"dijkstra's algorithm":[160,
  E(DJ.A,DJ.B)+E(DJ.C,DJ.E)+E(DJ.E,DJ.D)+E(DJ.E,DJ.F)+E(DJ.A,DJ.C,"a w3")+E(DJ.C,DJ.B,"a w3")+E(DJ.B,DJ.D,"a w3")+E(DJ.D,DJ.F,"a w3")
  +Object.entries(DJ).map(([k,[x,y]])=>ND(x,y,k,k==="A"||k==="F")).join("")
  +T(112,46,"4","tm")+T(112,122,"2","ta")+T(192,84,"1","ta","start")+T(250,22,"5","ta")+T(250,148,"8","tm")+T(332,84,"2","tm","start")+T(394,46,"3","ta")+T(394,122,"6","tm")
  +T(450,150,"total : 11","ta"),
  `Le plus court chemin de A à F n'est pas le plus direct : passer par C puis B coûte 11, contre 12 par B seul.`],
"observer":[142,
  [29,70,111].map(y=>L(160,70,358,y,"a","a")).join("")+box(40,50,120,40,"sujet","a")
  +box(360,14,130,30,"observateur A")+box(360,55,130,30,"observateur B")+box(360,96,130,30,"observateur C")
  +T(100,36,"état modifié","tm")+T(100,112,"notifie la liste","ta"),
  `Quand le sujet change, il prévient tous les inscrits, sans savoir ce que chacun fera de l'information.`],
"adapter":[104,
  box(20,36,110,38,"client")+L(130,55,188,55)+box(190,30,130,50,"adaptateur","a")+L(320,55,378,55,"a","a")+box(380,36,120,38,"service")
  +T(159,46,"lire()","tm")+T(349,46,"read()","ta")+T(260,98,"traduit un appel en un autre","tm"),
  `Le client garde l'interface qu'il attend ; l'adaptateur la traduit pour un service qui en parle une autre.`],
"decorator":[138,
  R(60,14,400,110,"s d")+R(110,34,300,76,"s")+box(180,56,160,34,"lecture fichier","a")
  +T(70,30,"+ compression","tm","start")+T(120,50,"+ tampon","tm","start")+T(8,58,"lire()","ta","start")+L(8,73,56,73,"a","a"),
  `Chaque enveloppe ajoute un comportement et passe l'appel à celle qu'elle contient. De l'extérieur, l'interface ne change pas.`],
"middleware":[112,
  T(20,42,"requête","","start")+T(20,74,"réponse","ta","start")
  +box(90,36,90,32,"journal")+box(200,36,110,32,"auth")+box(330,36,80,32,"cache")+box(430,30,76,44,"handler","a")
  +[[72,88],[180,198],[310,328],[410,428]].map(([a,b])=>L(a,46,b,46)+L(b,60,a,60,"a","a")).join("")
  +L(255,68,255,82,"","")+T(255,98,"peut couper la chaîne (401)","tm"),
  `La requête traverse chaque maillon à l'aller, la réponse au retour. Un maillon peut répondre lui-même et arrêter la chaîne.`],
"publish / subscribe":[140,
  L(130,39,198,60)+L(130,99,198,80)+L(320,60,388,29,"a","a")+L(320,69,388,69,"a","a")+L(320,80,388,109,"a","a")
  +box(20,24,110,30,"éditeur A")+box(20,84,110,30,"éditeur B")+box(200,44,120,50,"broker","a")
  +box(390,14,110,30,"abonné 1")+box(390,54,110,30,"abonné 2")+box(390,94,110,30,"abonné 3")
  +T(260,116,"sujet : « commandes »","tm")+T(260,132,"personne ne se connaît","tm"),
  `Éditeurs et abonnés ne se parlent jamais directement : tout passe par un intermédiaire, rangé par sujet.`],
"mvc":[146,
  L(210,48,130,98)+L(160,117,358,117,"a","a")+L(400,98,312,50)
  +box(200,14,120,34,"contrôleur")+box(40,100,120,34,"modèle")+box(360,100,120,34,"vue","a")
  +T(150,66,"modifie","tm","end")+T(260,108,"données à afficher","ta")+T(376,66,"action utilisateur","tm","start"),
  `L'action part de la vue, le contrôleur modifie le modèle, et la vue se redessine à partir des données.`],
"strategy":[136,
  L(398,28,352,56,"d lm","")+L(398,112,352,84,"d lm","")+L(398,70,352,70,"a","a")+L(180,70,238,70)
  +box(30,50,150,40,"tri des résultats")+R(240,44,110,52,"s d")+T(295,74,"stratégie","ta")
  +box(400,14,100,28,"par prix")+box(400,56,100,28,"par date","a")+box(400,98,100,28,"par note")
  +T(190,122,"même appel, algorithme interchangeable","tm"),
  `Le code appelant ne change pas : on branche l'algorithme voulu dans l'emplacement prévu.`],
"coupling / cohesion":[160,
  R(30,34,90,90,"n")+R(150,34,90,90,"n")+R(290,34,90,90,"n")+R(410,34,90,90,"n")
  +[[60,56,180,104],[90,80,180,56],[60,104,210,80],[90,80,180,104],[60,56,210,80]].map(a=>L(...a,"a","")).join("")
  +[[320,56,350,80],[350,80,320,104],[320,56,320,104],[440,56,470,80],[470,80,440,104],[440,56,440,104]].map(a=>L(...a,"","")).join("")+L(350,80,410,80,"a w3","")
  +[[60,56],[90,80],[60,104],[180,56],[210,80],[180,104],[320,56],[350,80],[320,104],[440,56],[470,80],[440,104]].map(([x,y])=>C(x,y,4,"f")).join("")
  +T(135,22,"couplage fort","tm")+T(395,22,"couplage faible","tm")+T(135,150,"tout dépend de tout","ta")+T(395,150,"un seul point de contact","tm"),
  `À gauche, toucher un module casse l'autre. À droite, chaque module se tient tout seul et ne s'ouvre que par une porte.`],
"tdd (test-driven development)":[140,
  P("M320 31 Q400 40 414 94")+L(338,113,182,113)+P("M105 94 Q120 40 198 31")
  +box(200,14,120,34,"test rouge","a")+box(340,96,150,34,"code minimal")+box(30,96,150,34,"refactoring")
  +T(416,56,"faire passer","tm","start")+T(260,106,"tests verts","tm")+T(90,56,"test suivant","tm","end"),
  `Un test qui échoue, le minimum de code pour le faire passer, puis un nettoyage sous la protection des tests.`],
"ci/cd":[118,
  box(20,40,80,34,"commit")+box(130,40,80,34,"build")+box(240,40,80,34,"tests")+box(350,40,150,34,"déploiement","a")
  +L(100,57,128,57)+L(210,57,238,57)+L(320,57,348,57,"a","a")+L(280,74,280,92,"","")+T(280,108,"échec : on s'arrête","tm")
  +T(170,26,"intégration continue (CI)","tm")+T(425,26,"livraison (CD)","ta"),
  `Chaque commit déclenche la même chaîne automatique. Un test en échec bloque tout ce qui suit.`],
"unit test / integration test":[150,
  PG("160,16 196,56 124,56","n")+PG("124,56 196,56 232,96 88,96","n")+PG("88,96 232,96 268,136 52,136","hs")
  +T(290,40,"bout en bout : peu, lents","tm","start")+T(290,80,"intégration","","start")+T(290,120,"unitaires : beaucoup, rapides","ta","start"),
  `La pyramide des tests : une large base de tests unitaires rapides, peu de tests de bout en bout.`],
"technical debt":[160,
  AX(50,135,490,15)+P("M50 120 C200 115 330 90 450 24","a","")+P("M50 120 C200 118 330 112 450 100","","")
  +T(330,60,"dette qui s'accumule","ta","end")+T(450,128,"dette remboursée","tm","end")
  +T(490,152,"temps →","tm","end")+T(56,14,"coût de chaque changement","tm","start"),
  `Les raccourcis non repris rendent chaque modification un peu plus chère que la précédente : ce sont les intérêts.`],
"semantic versioning (semver)":[120,
  box(120,30,80,40,"2")+box(220,30,80,40,"4")+box(320,30,80,40,"1","a")+T(210,58,".")+T(310,58,".")
  +T(160,92,"majeur")+T(160,108,"casse la compat.","tm")+T(260,92,"mineur")+T(260,108,"ajout","tm")+T(360,92,"correctif","ta")+T(360,108,"bug corrigé","tm"),
  `Trois nombres, trois promesses : le premier change quand la compatibilité casse, le deuxième pour un ajout, le troisième pour une correction.`],
"gradient descent":[162,
  P("M70 24 Q270 250 470 24","","")+[[110,65,150,96],[150,96,190,119],[190,119,230,132],[230,132,266,137]].map(a=>L(...a,"a","a")).join("")
  +[[110,65],[150,96],[190,119],[230,132]].map(([x,y])=>C(x,y,4,"f")).join("")+C(270,137,5,"af")
  +T(124,60,"départ au hasard","tm","start")+T(270,40,"pas = pente × learning rate","ta")+T(270,156,"minimum","ta")+T(480,150,"paramètre →","tm","end")+T(62,20,"perte","tm","end"),
  `À chaque pas, on descend dans le sens de la pente. Les pas raccourcissent à mesure que le fond approche.`],
"overfitting / underfitting":[160,
  AX(50,135,490,15)+L(270,26,270,135,"d lm","")+P("M50 30 C150 100 300 118 480 126","","")+P("M50 40 C130 100 220 104 280 96 S420 62 480 40","a","")
  +T(470,112,"entraînement","tm","end")+T(476,32,"validation","ta","end")+T(270,19,"arrêter ici","ta")
  +T(150,152,"sous-apprentissage","tm")+T(390,152,"surapprentissage","tm")+T(56,24,"erreur","tm","start"),
  `L'erreur d'entraînement baisse toujours. Quand l'erreur de validation remonte, le modèle apprend par cœur au lieu de généraliser.`],
"train / validation / test split":[112,
  R(40,36,300,34,"n")+T(190,57,"entraînement : 70 %")+R(340,36,70,34,"hs")+T(375,57,"15 %","ta")+R(410,36,70,34,"n")+T(445,57,"15 %")
  +T(375,26,"validation","ta")+T(445,26,"test","tm")+T(190,90,"le modèle apprend ici","tm")+T(375,90,"on règle","ta")+T(445,90,"on juge","tm"),
  `Trois parts qui ne se mélangent pas : apprendre, régler, puis juger sur des données jamais vues. Les proportions sont un exemple.`],
"precision / recall":[158,
  C(280,75,56,"hs")+C(220,75,56,"s")+T(250,79,"justes")
  +T(20,40,"ce qu'il fallait","tm","start")+T(20,56,"trouver","tm","start")+T(500,40,"ce que le modèle","ta","end")+T(500,56,"a signalé","ta","end")
  +T(130,150,"rappel = justes / à trouver","tm")+T(390,150,"précision = justes / signalés","ta"),
  `La même zone commune, rapportée à deux ensembles différents : tout ce qu'il fallait trouver, ou tout ce qui a été signalé.`],
"classification vs regression":[160,
  L(60,130,220,30,"d","")+[[60,40],[90,60],[70,90],[110,40],[50,70]].map(([x,y])=>C(x,y,4,"f")).join("")+[[170,100],[200,120],[180,70],[210,90],[150,125]].map(([x,y])=>C(x,y,4,"af")).join("")
  +AX(300,130,500,24)+L(310,120,490,34,"a","")+[[320,112],[350,104],[375,84],[405,80],[430,58],[460,50],[480,36]].map(([x,y])=>C(x,y,4,"f")).join("")
  +T(135,152,"classification : quelle catégorie ?","tm")+T(400,152,"régression : quel nombre ?","ta"),
  `À gauche, une frontière sépare deux catégories. À droite, une droite prédit une valeur.`],
"embedding":[150,
  R(50,30,130,70,"s d",20)+R(340,22,140,70,"s d",20)+L(182,62,338,58,"d lm","")
  +[[90,50,"chat"],[120,74,"chien"],[70,84,"lion"],[380,40,"Paris"],[420,66,"Rome"],[360,76,"Tokyo"]].map(([x,y,w])=>C(x,y,4,"af")+T(x+8,y+4,w,"","start")).join("")
  +T(115,118,"animaux","tm")+T(410,110,"villes","tm")+T(260,50,"loin = autre sens","tm")+T(260,142,"proches dans l'espace = proches par le sens","ta"),
  `Chaque mot devient un point. Les mots de sens voisin se retrouvent côte à côte, ce qui permet de chercher par le sens.`],
"token / tokenization":[112,
  T(260,22,"« Les tokens ne sont pas des mots »","tm")
  +["Les","tok","ens","ne","sont","pas","des","mots"].map((w,i)=>box(36+56*i,40,52,30,w,i===1||i===2?"a":"")).join("")
  +T(260,98,"8 tokens pour 7 mots","ta"),
  `Le modèle ne lit pas des mots mais des morceaux. Un mot rare est coupé en plusieurs tokens. Découpage illustratif.`],
"attention":[140,
  P("M330 96 Q225 10 120 96","a w3","a")+P("M330 96 Q265 50 200 96","lm","")+P("M330 96 Q398 56 465 96","lm","")
  +[[50,"Le"],[120,"chat"],[200,"dort"],[270,"car"],[330,"il"],[390,"est"],[465,"fatigué"]].map(([x,w])=>T(x,112,w,w==="il"||w==="chat"?"ta":"")).join("")
  +T(225,42,"poids fort","ta")+T(425,58,"poids faibles","tm")+T(330,132,"« il » = le chat","ta"),
  `Pour interpréter « il », le modèle pondère tous les autres mots de la phrase et donne le plus de poids à « chat ».`],
"temperature / sampling":[152,
  [90,12,6,4].map((h,i)=>R(50+40*i,110-h,30,h,i?"n":"hs")).join("")+[40,30,24,20].map((h,i)=>R(310+40*i,110-h,30,h,i?"n":"hs")).join("")
  +["chat","chien","lit","sol"].map((w,i)=>T(65+40*i,124,w,"tm")+T(325+40*i,124,w,"tm")).join("")
  +T(125,146,"température basse","tm")+T(385,146,"température haute","ta"),
  `Les mêmes candidats, deux réglages. Basse, le plus probable gagne presque toujours. Haute, les chances s'égalisent et la sortie varie.`],
"rag (retrieval-augmented generation)":[150,
  box(20,20,100,32,"question")+L(120,36,158,36)+box(160,20,120,32,"recherche")+L(280,36,318,36)+box(320,14,180,44,"passages trouvés","a")
  +L(410,58,410,84,"a","a")+box(320,86,180,34,"prompt + passages")+L(318,103,282,103)+box(160,86,120,34,"LLM")+L(158,103,122,103)+box(20,86,100,34,"réponse")
  +T(220,70,"index de documents","tm")+T(260,140,"réponse appuyée sur les passages, avec leurs sources","tm"),
  `On cherche d'abord les passages utiles, puis on les glisse dans le prompt : le modèle répond à partir de textes fournis.`],
"lora (low-rank adaptation)":[154,
  R(40,20,110,110,"n")+T(95,79,"W gelé")+T(175,80,"+")+R(200,20,24,110,"hs")+T(238,80,"×")+R(252,63,110,24,"hs")
  +T(212,146,"A","ta")+T(307,104,"B","ta")+T(95,146,"poids d'origine","tm")
  +T(380,50,"seules A et B","ta","start")+T(380,66,"sont entraînées","ta","start")+T(380,100,"bien moins de","tm","start")+T(380,116,"paramètres","tm","start"),
  `La grande matrice du modèle reste figée. On n'entraîne que deux petites matrices dont le produit vient s'y ajouter.`],
"quantization":[152,
  P("M30 80 C70 10 110 10 130 80 S190 150 230 80","","")+L(240,80,270,80)
  +P("M280 80 H296 V50 H316 V30 H364 V50 H376 V80 H392 V110 H408 V130 H452 V110 H468 V80 H480","a","")
  +T(130,146,"32 bits : valeurs fines","tm")+T(380,146,"peu de bits : quelques niveaux","ta"),
  `Les poids sont arrondis sur une grille plus grossière. Le modèle pèse beaucoup moins lourd, au prix d'une petite perte de précision.`],
"diffusion model":[126,
  [0,1,2,3,4].map(i=>R(30+98*i,30,70,70,"n")+noise(30+98*i,[44,28,14,5,0][i],7+i*13)+(i>1?C(65+98*i,65,18,i===4?"hs":i===3?"s":"s d"):"")+(i<4?L(102+98*i,65,126+98*i,65,"a","a"):"")).join("")
  +T(260,20,"débruitage, étape par étape","ta")+T(65,118,"bruit pur","tm")+T(457,118,"image","tm"),
  `Le modèle part d'un bruit aléatoire et le retire peu à peu, jusqu'à faire apparaître une image.`],
"large language model (llm)":[126,
  T(20,50,"Le chat dort sur le","","start")+L(164,46,198,46)+box(200,28,90,36,"LLM","a")+L(290,46,318,46,"a","a")
  +[["canapé",78,"52 %"],["lit",50,"29 %"],["toit",20,"12 %"],["…",8,""]].map(([w,l,pc],i)=>T(326,28+24*i,w,i?"":"ta","start")+R(390,18+24*i,l,14,i?"n":"hs")+T(396+l,28+24*i,pc,"tm","start")).join("")
  +T(110,96,"prédit un token,","tm")+T(110,112,"l'ajoute, recommence","tm"),
  `Le modèle donne une probabilité à chaque suite possible, en choisit une, puis recommence avec le texte allongé. Chiffres illustratifs.`]
});

/* Cinquième série : un fichier par domaine dans extra/ */
import x0 from "./extra/abstraite.js";
import x1 from "./extra/algorithmes.js";
import x2 from "./extra/apprentissage.js";
import x3 from "./extra/architecture.js";
import x4 from "./extra/arts.js";
import x5 from "./extra/astronomie.js";
import x6 from "./extra/audio.js";
import x7 from "./extra/automates.js";
import x8 from "./extra/bases-3d.js";
import x9 from "./extra/biologie.js";
import x10 from "./extra/camera.js";
import x11 from "./extra/chimie.js";
import x12 from "./extra/ciel.js";
import x13 from "./extra/cinema.js";
import x14 from "./extra/compilateurs.js";
import x15 from "./extra/composants.js";
import x16 from "./extra/concurrence.js";
import x17 from "./extra/correction.js";
import x18 from "./extra/defilement.js";
import x19 from "./extra/droit.js";
import x20 from "./extra/economie.js";
import x21 from "./extra/execution.js";
import x22 from "./extra/exploitation.js";
import x23 from "./extra/finitions.js";
import x24 from "./extra/formal.js";
import x25 from "./extra/game-feel.js";
import x26 from "./extra/gameplay.js";
import x27 from "./extra/geometrie.js";
import x28 from "./extra/gestes.js";
import x29 from "./extra/gpu.js";
import x30 from "./extra/histoire.js";
import x31 from "./extra/informatique.js";
import x32 from "./extra/ingenierie.js";
import x33 from "./extra/interface.js";
import x34 from "./extra/langages.js";
import x35 from "./extra/linguistique.js";
import x36 from "./extra/logique.js";
import x37 from "./extra/lois-ux.js";
import x38 from "./extra/lumiere.js";
import x39 from "./extra/materiaux.js";
import x40 from "./extra/mathematiques.js";
import x41 from "./extra/medecine.js";
import x42 from "./extra/modeles.js";
import x43 from "./extra/moteur.js";
import x44 from "./extra/motion.js";
import x45 from "./extra/multijoueur.js";
import x46 from "./extra/nature.js";
import x47 from "./extra/ombres.js";
import x48 from "./extra/patterns.js";
import x49 from "./extra/performance.js";
import x50 from "./extra/philosophie.js";
import x51 from "./extra/physique.js";
import x52 from "./extra/physique-jeu.js";
import x53 from "./extra/pilotage.js";
import x54 from "./extra/plaisir.js";
import x55 from "./extra/pratiques.js";
import x56 from "./extra/probabilites.js";
import x57 from "./extra/procgen.js";
import x58 from "./extra/production.js";
import x59 from "./extra/psychologie.js";
import x60 from "./extra/reactivite.js";
import x61 from "./extra/reflets.js";
import x62 from "./extra/schemas.js";
import x63 from "./extra/securite.js";
import x64 from "./extra/sociologie.js";
import x65 from "./extra/stabilite.js";
import x66 from "./extra/systemes-jeu.js";
import x67 from "./extra/terre.js";
import x68 from "./extra/verif-agent.js";
for (const m of [x0,x1,x2,x3,x4,x5,x6,x7,x8,x9,x10,x11,x12,x13,x14,x15,x16,x17,x18,x19,x20,x21,x22,x23,x24,x25,x26,x27,x28,x29,x30,x31,x32,x33,x34,x35,x36,x37,x38,x39,x40,x41,x42,x43,x44,x45,x46,x47,x48,x49,x50,x51,x52,x53,x54,x55,x56,x57,x58,x59,x60,x61,x62,x63,x64,x65,x66,x67,x68]) {
  for (const k in m) { if (FIG[k]) throw new Error("planche en double : " + k); FIG[k] = m[k]; }
}

export { FIG };
