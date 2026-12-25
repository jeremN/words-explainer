import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"visual hierarchy":[150,
  R(40,14,220,122,"n",4)+R(56,28,130,14,"f")
  +[56,68,80].map(y=>L(56,y,236,y,"lm","")).join("")+R(56,98,96,24,"hs",4)+L(166,110,236,110,"lm","")
  +L(192,35,282,35,"lm d","")+L(242,68,282,68,"lm d","")+L(158,116,282,116,"lm d","")
  +T(290,39,"1  titre : grand, contrasté","","start")+T(290,72,"3  le reste, en retrait","tm","start")+T(290,120,"2  action principale","ta","start"),
  `La taille, le contraste et la couleur règlent l'ordre de lecture : le titre, puis l'action principale, puis le reste.`],
"recognition over recall":[150,
  R(40,20,170,100,"n",4)+R(44,63,162,19,"as")
  +["Ouvrir","Enregistrer","Exporter","Imprimer"].map((t,i)=>T(56,40+18*i,t,i===2?"ta":"","start")).join("")
  +R(310,20,170,100,"n",4)+T(324,44,"&gt; _","","start")+T(395,84,"?","tm")
  +T(125,140,"reconnaître dans la liste","ta")+T(395,140,"se rappeler la commande","tm"),
  `Le menu affiche les options : il suffit de reconnaître la bonne. La ligne de commande ne montre rien : il faut s'en souvenir.`],
"wayfinding":[156,
  R(60,18,150,30,"s d")+T(135,38,"quartier","tm")
  +L(40,70,480,70,"","")+L(260,14,260,104,"","")+P("M30 118 C150 98 330 140 490 112","w3","")
  +C(260,70,6,"f")+PG("372,54 388,54 380,34","hs")
  +T(135,64,"chemin","tm")+T(272,90,"nœud","","start")+T(396,50,"repère","ta","start")+T(150,142,"limite","tm"),
  `Les cinq repères de Kevin Lynch : chemins, limites (ici une rivière), quartiers, nœuds et points de repère.`],
"minimap / compass":[150,
  R(110,14,300,122,"n",4)+P("M110 96 C180 70 230 92 290 80 C340 70 380 84 410 76","lm","")
  +R(200,22,120,14,"n")+[215,230,245,275,290,305].map(x=>L(x,26,x,32,"","")).join("")+T(260,33,"N","ta")
  +C(152,100,24,"hs")+PG("152,92 158,108 152,104 146,108","af")+L(134,112,170,90,"a","")
  +T(100,104,"minimap","ta","end")+T(420,33,"boussole","ta","start")+T(300,112,"le monde","tm"),
  `Carte réduite et boussole restent affichées par-dessus le monde, au risque d'attirer le regard plus que lui.`],
"waypoints / markers":[140,
  L(20,120,500,120,"","")+R(170,40,150,80,"n")+T(210,32,"décor","tm")
  +C(245,96,10,"s d a")+PG("245,50 254,62 245,74 236,62","af")
  +L(258,62,342,62,"a d","")+L(258,96,342,96,"lm d","")
  +T(350,66,"marqueur","ta","start")+T(350,100,"objectif, derrière","tm","start"),
  `L'objectif est caché par le décor ; le marqueur, lui, s'affiche par-dessus et reste visible.`],
"contextual prompts":[150,
  L(20,120,240,120,"","")+L(280,120,500,120,"","")+R(200,60,26,60,"n")+R(460,60,26,60,"n")
  +C(60,108,12,"n")+C(425,108,12,"n")
  +R(376,22,94,26,"n a",4)+C(392,35,8,"hs")+T(392,39,"X","ta")+T(406,39,"ouvrir","ta","start")
  +T(130,140,"loin : aucune indication","tm")+T(390,140,"devant : l'invite apparaît","ta"),
  `L'invite n'existe que devant la porte, au moment où l'action devient possible.`],
"focus states / controller navigation":[150,
  [0,1,2].map(i=>[0,1].map(j=>R(30+100*i,24+60*j,70,36,i===1&&j===0?"hs":"n",4)).join("")).join("")
  +R(126,20,78,44,"s a",7)+L(208,42,226,42,"a","a")+L(122,42,104,42,"a","a")+L(165,68,165,80,"a","a")
  +PG("398,30 422,30 422,48 440,48 440,72 422,72 422,90 398,90 398,72 380,72 380,48 398,48","n")
  +T(410,112,"croix ou Tab","tm")+T(165,142,"le focus se voit toujours","ta"),
  `Un seul élément porte le focus, bien visible, et chaque direction de la croix mène à un voisin.`],
"localization":[150,
  T(20,41,"anglais","","start")+R(110,24,110,26,"n",4)+C(124,37,5,"f")+T(136,41,"Settings","","start")
  +T(20,81,"allemand","","start")+R(110,64,140,26,"n a",4)+C(124,77,5,"f")+T(136,81,"Einstellungen","","start")
  +L(220,56,220,64,"","")+L(220,90,220,98,"","")+T(262,81,"plus long","ta","start")
  +T(20,121,"arabe","","start")+R(110,104,110,26,"n a",4)+C(206,117,5,"f")+L(194,117,140,117,"w3","")
  +L(310,117,262,117,"a","a")+T(320,121,"droite à gauche","ta","start"),
  `Le même bouton en trois langues : le texte s'allonge en allemand, et toute la mise en page s'inverse en arabe (texte figuré par un trait).`],
"input rebinding / action maps": [146,
  L(120,38,213,72,"d lm","")+L(120,78,213,78,"a","a")+L(120,118,213,86)+L(305,78,398,78)
  +R(30,24,90,28,"s d lm",4)+T(75,42,"Espace","tm")+box(30,64,90,28,"touche K","a")+box(30,104,90,28,"bouton A")
  +box(215,64,90,28,"Sauter")+box(400,64,90,28,"code du jeu")
  +T(130,30,"remplacée","tm","start")+T(260,54,"action","tm")+T(445,54,"inchangé","tm"),
  `Le code du jeu ne connaît que l'action « Sauter ». Changer de touche, c'est remplacer un lien dans la table, sans toucher au code.`],
"text shaping / bidi": [158,
  ["f","i","n"].map((c,i)=>R(100+30*i,20,26,26,"n")+T(113+30*i,38,c)).join("")+L(192,33,228,33)
  +R(236,20,40,26,"hs")+T(256,38,"fi","ta")+R(280,20,26,26,"n")+T(293,38,"n")
  +[1,2,3,4,5].map((n,i)=>R(100+30*i,78,26,26,i>1?"hs":"n")+T(113+30*i,96,String(n),i>1?"ta":"")).join("")
  +[1,2,5,4,3].map((n,i)=>R(100+30*i,114,26,26,i>1?"hs":"n")+T(113+30*i,132,String(n),i>1?"ta":"")).join("")
  +L(244,150,164,150,"a","a")
  +T(20,38,"shaping","","start")+T(20,96,"bidi","","start")+T(320,38,"3 caractères, 2 glyphes","tm","start")
  +T(262,96,"ordre en mémoire","tm","start")+T(262,132,"ordre à l'écran","tm","start"),
  `Le shaping remplace des caractères par les glyphes de la police, ici une ligature. Le bidi réordonne pour l'affichage le passage écrit de droite à gauche (en orange).`],
"sdf fonts (signed distance field)": [156,
  R(50,24,140,100,"n")+PG("50,124 50,104 78,104 78,84 106,84 106,64 134,64 134,44 162,44 162,24 190,24 190,124","f")
  +[0,1,2,3].map(j=>[0,1,2,3].map(i=>R(216+22*i,30+22*j,22,22,i+j===3?"hs":"n")+T(227+22*i,45+22*j,String(3-i-j),i+j===3?"ta":"tm")).join("")).join("")
  +L(308,74,326,74)+R(330,24,140,100,"n")+PG("330,124 330,104 442,24 470,24 470,124","f")+L(330,104,442,24,"a w3","")
  +T(120,144,"bitmap agrandi","tm")+T(260,144,"distances","ta")+T(400,144,"SDF agrandi","tm"),
  `Agrandi, un glyphe stocké en pixels montre ses marches. En SDF, chaque texel stocke sa distance au bord (valeurs d'exemple) : le bord se recalcule net à toute taille.`],
"9-slice scaling": [160,
  R(40,30,90,90,"n")+[[40,30],[110,30],[40,100],[110,100]].map(([x,y])=>R(x,y,20,20,"hs")).join("")
  +L(60,30,60,120,"lm","")+L(110,30,110,120,"lm","")+L(40,50,130,50,"lm","")+L(40,100,130,100,"lm","")
  +L(146,75,214,75)
  +R(230,20,250,110,"n")+[[230,20],[460,20],[230,110],[460,110]].map(([x,y])=>R(x,y,20,20,"hs")).join("")
  +L(250,20,250,130,"lm","")+L(460,20,460,130,"lm","")+L(230,40,480,40,"lm","")+L(230,110,480,110,"lm","")
  +L(290,30,420,30)+L(240,52,240,98)
  +T(85,142,"sprite d'origine","tm")+T(355,150,"coins intacts, bords étirés","ta"),
  `Le sprite est coupé en neuf zones. Agrandi, ses quatre coins (en orange) gardent leur taille ; les bords s'étirent dans un seul sens et le centre dans les deux.`],
};
