import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Caméra vue en plan, objectif vers la droite quand a=0 (a en degrés, sens horaire). */
const cam=(x,y,a=0,c="n")=>`<g transform="rotate(${a} ${x} ${y})">`+R(x-9,y-6,14,12,c,2)+PG(`${x+5},${y} ${x+12},${y-6} ${x+12},${y+6}`,c)+`</g>`;
/* Projecteur, faisceau vers la droite quand a=0. */
const lamp=(x,y,a=0,c="n")=>`<g transform="rotate(${a} ${x} ${y})">`+PG(`${x-8},${y-5} ${x+5},${y-9} ${x+5},${y+9} ${x-8},${y+5}`,c)+`</g>`;
/* Personnage en pied (pieds en x,y ; hauteur h). lc : classe des traits, hc : classe de la tête. */
const fig=(x,y,h,lc="",hc="n")=>L(x,y-.76*h,x,y-.38*h,lc,"")+L(x,y-.38*h,x-.14*h,y,lc,"")+L(x,y-.38*h,x+.14*h,y,lc,"")
  +L(x-.17*h,y-.52*h,x,y-.68*h,lc,"")+L(x+.17*h,y-.52*h,x,y-.68*h,lc,"")+C(x,y-.88*h,.12*h,hc);
/* Buste : tête en (x,y) de rayon r, épaules jusqu'à yb. */
const bust=(x,y,r,yb,lc="",hc="n")=>P(`M${x-2*r} ${yb} Q${x-2*r} ${y+r+5} ${x} ${y+r+5} Q${x+2*r} ${y+r+5} ${x+2*r} ${yb}`,lc,"")+C(x,y,r,hc);
export default {
"shot sizes": [116,
  [0,1,2,3,4].map(i=>R(20+98*i,20,88,60,"n")).join("")
  +L(20,66,108,66,"lm","")+P("M20 58 L44 42 L60 52 L82 36 L108 54","lm","")+fig(64,70,14,"a","hs")
  +fig(162,78,54,"a","hs")
  +bust(260,44,10,80,"a","hs")
  +C(358,50,24,"hs")+C(349,46,2,"af")+C(367,46,2,"af")+P("M351 61 Q358 65 365 61","a","")
  +P("M420 50 Q456 22 492 50 Q456 78 420 50Z","a","")+C(456,50,11,"hs")+C(456,50,4,"af")
  +["ensemble","moyen","rapproché","gros plan","très gros plan"].map((t,i)=>T(64+98*i,100,t,"tm")).join(""),
  `Le même sujet, du plan d'ensemble au très gros plan : plus le cadre se resserre, plus on passe du lieu au détail.`],
"low angle / high angle": [150,
  L(30,120,220,120,"","")+fig(160,120,70)+cam(55,110,-28,"hs")+L(68,103,146,62,"a d","a")
  +T(125,142,"contre-plongée : grandit","ta")
  +L(300,120,490,120,"","")+fig(430,120,70)+cam(325,32,31)+L(338,40,416,86,"d","k")
  +T(395,142,"plongée : rapetisse","tm"),
  `Vue de côté. Placée sous le regard, la caméra rend le sujet imposant ; placée au-dessus, elle l'écrase.`],
"dutch angle": [146,
  R(30,16,200,100,"n")+L(30,80,230,80,"","")+fig(130,80,44)
  +R(290,16,200,100,"n")+L(290,86,490,54,"a","")+`<g transform="rotate(-9.1 390 70)">`+fig(390,70,44)+`</g>`
  +T(130,136,"horizon droit","tm")+T(390,136,"horizon penché","ta"),
  `La caméra est inclinée sur le côté : dans le cadre, l'horizon et les verticales basculent.`],
"pan / tilt": [150,
  T(120,14,"vue de dessus","tm")+L(120,95,62,36,"d lm","")+L(120,95,178,36,"d lm","")+P("M72 46 Q120 16 168 46","a","a")
  +cam(120,95,-90)+C(120,97,2.5,"f")+T(120,138,"pan : de gauche à droite")
  +T(390,14,"vue de côté","tm")+L(340,80,440,36,"d lm","")+L(340,80,440,124,"d lm","")+P("M446 112 Q468 80 446 48","a","a")
  +L(340,86,340,112,"","")+L(340,112,326,124,"","")+L(340,112,354,124,"","")+cam(340,80,0)+C(338,80,2.5,"f")
  +T(390,144,"tilt : de bas en haut"),
  `La caméra pivote sur son pied sans changer de place : à l'horizontale pour le pan, à la verticale pour le tilt.`],
"dolly in / out": [130,
  L(50,62,340,62,"lm","")+L(50,78,340,78,"lm","")+[0,1,2,3,4,5,6,7,8,9].map(i=>L(60+30*i,58,60+30*i,82,"lm","")).join("")
  +cam(90,70,0,"n d")+cam(290,70,0,"hs")+L(112,38,268,38,"a","a")+T(190,30,"dolly in","ta")
  +L(268,102,112,102,"","k")+T(190,120,"dolly out","tm")
  +C(430,70,11,"f")+T(430,100,"sujet")+T(50,100,"rails","tm","start"),
  `Vue de dessus. C'est la caméra elle-même qui avance ou recule sur ses rails, pas l'objectif qui zoome : la perspective change.`],
"tracking shot": [130,
  L(120,40,470,40,"lm d","")+L(120,96,470,96,"lm d","")
  +L(150,52,150,82,"d","")+L(400,52,400,82,"d","")
  +C(150,40,9,"f")+C(400,40,9,"n d")+L(166,40,384,40,"","k")
  +cam(150,96,-90,"hs")+cam(400,96,-90,"n d")+L(168,96,382,96,"a","a")
  +T(100,44,"sujet","","end")+T(100,100,"caméra","ta","end")+T(275,72,"même vitesse","tm"),
  `Vue de dessus. La caméra se déplace avec le sujet et le garde dans le cadre tout au long du trajet.`],
"orbit / arc shot": [150,
  P("M208 75 A52 52 0 1 1 260 127","a d","a")+C(260,75,10,"f")
  +cam(208,75,0,"hs")+cam(260,23,90)+cam(312,75,180)
  +T(190,79,"caméra","ta","end")+T(336,79,"sujet au centre","tm","start"),
  `Vue de dessus. La caméra décrit un arc autour du sujet et reste braquée sur lui.`],
"crane / jib shot": [160,
  L(30,138,490,138,"","")+L(204,44,380,128,"d lm","")+L(204,44,470,112,"d lm","")
  +L(110,138,110,96,"w3","")+L(110,96,198,120,"d","")+L(110,96,186,40,"","")
  +cam(206,122,8,"n d")+cam(194,36,28,"hs")+P("M226 112 Q240 74 216 46","a","a")
  +fig(400,138,34)+fig(430,138,34)+T(236,24,"la caméra s'élève","ta","start")+T(110,154,"grue","tm"),
  `Vue de côté. Le bras porte la caméra vers le haut ; en montant, elle découvre toute la scène.`],
"rack focus": [146,
  R(30,16,200,100,"n")+bust(90,60,18,116,"a","hs")+fig(180,98,50,"lm d","s lm d")
  +L(238,66,282,66,"","k")
  +R(290,16,200,100,"n")+bust(350,60,18,116,"lm d","s lm d")+fig(440,98,50,"a","hs")
  +T(130,136,"net devant","tm")+T(390,136,"net derrière","tm"),
  `Le cadre ne change pas, la netteté oui : la mise au point glisse du premier plan vers le fond, et l'attention suit.`],
"speed ramp": [150,
  AX(60,125,480,20)+L(60,75,480,75,"d lm","")
  +P("M60 75 H150 C180 75 190 110 220 110 H290 C330 110 340 40 380 40 H470","a w3","")
  +T(105,67,"normale","tm")+T(255,102,"ralenti","ta")+T(425,32,"accéléré","ta")
  +T(20,14,"vitesse de lecture","tm","start")+T(480,142,"temps du plan →","tm","end"),
  `Dans un seul et même plan, la lecture ralentit au moment clé puis accélère.`],
"jump cut": [144,
  T(20,45,"prise","tm","start")+R(80,30,140,22,"n")+R(220,30,120,22,"hs")+R(340,30,140,22,"n")+T(280,45,"retiré","ta")
  +L(340,52,220,90,"d lm","")+L(480,52,360,90,"d lm","")
  +T(20,105,"montage","tm","start")+R(80,90,140,22,"n")+R(220,90,140,22,"n")
  +L(220,82,220,120,"a w3","")+T(220,136,"coupe : le temps saute","ta"),
  `On retire un morceau au milieu d'un même plan et on recolle les deux bouts : même cadre, mais un saut dans le temps.`],
"cross dissolve / wipe": [156,
  AX(40,112,240,30)+P("M40 42 H100 L180 112","","")+P("M100 112 L180 42 H240","a","")
  +T(60,34,"A")+T(222,34,"B","ta")+T(40,20,"opacité","tm","start")+T(140,140,"fondu : A et B superposés")
  +R(300,30,180,82,"n")+R(300,30,80,82,"hs")+L(380,22,380,120,"a w3","")+L(390,71,432,71,"a","a")
  +T(340,75,"B","ta")+T(456,75,"A")+T(390,140,"volet : B balaie l'écran"),
  `Deux façons de passer du plan A au plan B : en les mélangeant le temps du fondu, ou en poussant une frontière à travers l'image.`],
"three-point lighting": [170,
  L(160,124,247,78,"a w3","a")+L(360,124,273,78,"d","k")+L(333,29,271,62,"","k")
  +C(260,70,12,"f")+cam(260,150,-90)+lamp(152,128,-28,"hs")+lamp(368,128,-152)+lamp(340,25,152)
  +T(136,136,"principale","ta","end")+T(384,136,"appoint","","start")+T(356,24,"contre-jour","","start")
  +T(282,158,"caméra","tm","start")+T(238,62,"sujet","tm","end"),
  `Vue de dessus. La lumière principale sculpte le sujet, l'appoint débouche les ombres de l'autre côté, le contre-jour le détache du fond.`],
"golden hour": [150,
  L(30,115,220,115,"","")+L(125,18,97,115,"d lm","")+C(125,18,9,"hs")+fig(110,115,44)+L(110,115,97,115,"w","")
  +T(125,138,"midi : ombre courte","tm")
  +L(250,115,500,115,"","")+L(488,40,272,115,"a d","")+C(488,40,9,"hs")+fig(400,115,44)+L(400,115,272,115,"a w","")
  +T(375,138,"golden hour : ombres longues","ta"),
  `Quand le soleil est bas sur l'horizon, sa lumière arrive presque à l'horizontale et étire les ombres.`],
"180-degree rule": [166,
  `<path class="as" d="M100 70 A160 86 0 0 0 420 70Z"/>`+L(40,70,480,70,"d","")
  +C(180,70,11)+T(180,74,"A")+C(340,70,11)+T(340,74,"B")
  +cam(205,138,-27,"hs")+cam(315,138,-153,"hs")+cam(260,24,90)
  +T(260,106,"côté autorisé","ta")+T(284,28,"interdit : A et B s'inversent","tm","start")+T(480,62,"ligne","tm","end"),
  `Vue de dessus. Toutes les caméras restent du même côté de la ligne qui relie A et B ; la franchir échangerait leurs places à l'écran.`],
"hard light / soft light": [150,
  L(40,70,210,43.6,"d lm","")+L(40,70,210,96.4,"d lm","")+L(210,14,210,126,"","")+L(214,44,214,96,"w","")
  +C(40,70,4,"af")+C(130,70,14,"n")+T(125,144,"petite source : ombre nette","tm")
  +L(290,45,460,118.7,"d lm","")+L(290,95,460,21.3,"d lm","")+L(290,95,460,74.2,"d lm","")+L(290,45,460,65.8,"d lm","")
  +L(460,14,460,126,"","")+L(464,21,464,119,"w lm","")+L(464,66,464,74,"w","")
  +R(286,45,8,50,"hs")+C(380,70,14,"n")+T(385,144,"source large : ombre fondue","ta"),
  `Une source ponctuelle projette une ombre au bord franc. Une source étendue éclaire aussi par ses bords : l'ombre se dissout dans une large pénombre.`],
"lighting ratio": [150,
  L(60,110,220,110,"","")+R(90,30,40,80,"hs")+R(150,70,40,40,"n")+T(110,22,"principale","ta")+T(170,62,"appoint")
  +T(140,132,"2 pour 1 : doux","tm")
  +L(300,110,460,110,"","")+R(330,30,40,80,"hs")+R(390,100,40,10,"n")
  +T(380,132,"8 pour 1 : dramatique","tm"),
  `Hauteur des barres = intensité. À lumière principale égale, moins il y a d'appoint, plus le côté ombré du visage s'enfonce.`],
"backlight / silhouette": [146,
  R(30,16,200,100,"n")+`<path class="f a w3" d="M94 116 Q94 82 130 82 Q166 82 166 116"/>`+C(130,58,18,"f a w3")
  +R(290,16,200,100,"as")+R(290,16,200,100,"s")+`<path class="f" d="M354 116 Q354 82 390 82 Q426 82 426 116Z"/>`+C(390,58,18,"f")
  +T(130,136,"dosée : liseré lumineux","ta")+T(390,136,"seule et forte : silhouette","tm"),
  `La source est derrière le sujet. Elle ourle son contour d'un trait de lumière ou, sans rien pour éclairer la face, n'en laisse que la forme.`],
"rembrandt lighting": [150,
  L(54,36,148,64,"a","a")+lamp(42,32,17,"hs")+T(60,22,"source de côté, en hauteur","tm","start")
  +C(200,82,44,"n")+`<path class="f" d="M200 38 A44 44 0 0 1 200 126Z"/>`+C(182,72,3,"f")
  +PG("210,80 234,82 218,102","hs")+L(238,90,292,84,"a","")
  +T(298,88,"triangle de lumière","ta","start")+T(298,112,"côté sombre","tm","start"),
  `Visage de face. La source latérale laisse la moitié du visage dans l'ombre, sauf un petit triangle éclairé sur la joue.`],
"frame within a frame": [146,
  R(140,14,240,112,"f")+R(222,34,76,92,"n")+fig(260,126,58,"a","hs")
  +T(128,30,"image","tm","end")+T(392,60,"porte","ta","start"),
  `Un élément du décor, ici une porte, redessine un cadre plus petit autour du sujet.`],
"symmetry / central framing": [160,
  R(150,15,220,130,"n")+L(150,15,232,62,"","")+L(370,15,288,62,"","")+L(150,145,232,98,"","")+L(370,145,288,98,"","")
  +R(232,62,56,36,"s")+L(260,6,260,154,"a d","")+C(260,80,3,"af")+fig(260,126,34,"a","hs")
  +T(382,30,"axe de symétrie","ta","start")+T(138,84,"point de fuite","tm","end"),
  `Sujet au centre, moitié gauche et moitié droite en miroir, lignes qui convergent vers un seul point au milieu.`],
"depth staging": [154,
  R(110,15,300,110,"n")+P("M110 72 L170 44 L220 64 L290 34 L350 60 L410 46","","")
  +fig(260,112,48,"a","hs")+PG("110,125 110,58 136,50 164,70 178,125","f")
  +T(150,146,"premier plan","tm")+T(260,146,"plan moyen","ta")+T(360,146,"arrière-plan","tm"),
  `Trois niveaux de profondeur dans le même cadre : une amorce sombre tout près, le sujet au milieu, le décor au loin.`],
"deep focus / shallow focus": [150,
  R(125,16,250,50,"as")+cam(50,44,0)+fig(150,62,36)+fig(250,62,36)+fig(350,62,36)
  +T(392,38,"deep focus","","start")+T(392,54,"tout est net","ta","start")
  +R(225,86,50,50,"as")+cam(50,114,0)+fig(150,132,36,"lm d","s lm d")+fig(250,132,36)+fig(350,132,36,"lm d","s lm d")
  +T(392,108,"shallow focus","","start")+T(392,124,"tranche nette","ta","start"),
  `Vue de côté, la zone de netteté en couleur. Elle couvre toute la profondeur de la scène, ou seulement une mince tranche autour du sujet.`],
"shot / reverse shot": [146,
  R(30,16,200,100,"n")+bust(96,58,18,116)+T(96,62,"A")+L(122,58,196,58,"a","a")
  +R(290,16,200,100,"n")+bust(424,58,18,116)+T(424,62,"B")+L(398,58,324,58,"a","a")
  +T(130,136,"champ : A regarde à droite","tm")+T(390,136,"contrechamp : B, à gauche","tm"),
  `Deux plans alternés. Chacun garde son côté de l'écran et regarde vers l'autre : les regards semblent se croiser.`],
"over-the-shoulder / pov": [160,
  PG("40,80 218,29 218,131","as")+cam(40,80,0)+C(85,93,11)+T(85,97,"A")+C(190,76,11)+T(190,80,"B")
  +T(125,152,"par-dessus l'épaule de A","tm")
  +PG("310,80 488,29 488,131","as")+cam(310,80,0,"hs")+C(460,76,11)+T(460,80,"B")
  +T(390,152,"subjectif : à la place de A","ta"),
  `Vue de dessus, le champ de la caméra en couleur. Derrière A, elle garde un bout de lui au bord du cadre ; à sa place, elle voit par ses yeux.`],
"match cut": [142,
  R(30,16,200,100,"n")+L(30,82,230,82,"","")+C(130,60,22,"hs")
  +R(290,16,200,100,"n")+L(290,82,490,82,"","")+L(390,60,460,36,"","")+L(460,36,490,36,"","")
  +C(390,60,22,"hs")+[0,45,90,135].map(a=>{const c=Math.cos(a*Math.PI/180)*22,s=Math.sin(a*Math.PI/180)*22;return L((390-c).toFixed(1),(60-s).toFixed(1),(390+c).toFixed(1),(60+s).toFixed(1),"a","");}).join("")+C(390,60,3,"af")
  +L(260,10,260,118,"d","")+T(130,136,"plan A","tm")+T(260,136,"coupe")+T(390,136,"plan B","tm"),
  `De part et d'autre de la coupe, une forme occupe la même place à la même taille : ici un disque, astre dans un plan et roue dans le suivant.`],
"high-key / low-key lighting": [146,
  R(30,16,200,100,"n")+bust(130,58,18,116)
  +R(290,16,200,100,"f")+`<path class="n" d="M390 40 A18 18 0 0 0 390 76Z"/><path class="n" d="M354 116 Q354 84 384 82 L384 116Z"/>`
  +T(130,136,"high-key : peu d'ombres","tm")+T(390,136,"low-key : l'ombre domine","tm"),
  `Le même buste, deux éclairages : à gauche tout est lisible et clair ; à droite seules quelques zones sortent du noir.`],
"motivated lighting": [156,
  R(200,30,230,96,"n")+L(84,78,326,78,"a","a")+L(200,54,200,102,"a w","")+lamp(70,78,0)+C(340,78,10,"f")
  +T(200,20,"fenêtre","ta")+T(82,108,"projecteur réel","tm")+T(82,124,"hors champ","tm")+T(340,106,"sujet")
  +T(315,146,"ce que voit la caméra","tm"),
  `Le projecteur est hors du décor, mais sa lumière entre par la fenêtre : à l'image, c'est elle qui semble éclairer la scène.`],
"long take / oner": [132,
  T(20,45,"découpage","","start")+[110,170,215,290,330,410].map((x,i,a)=>R(x,30,(a[i+1]||490)-x,22,"n")).join("")
  +T(20,85,"oner","ta","start")+R(110,70,380,22,"hs")
  +L(110,108,490,108,"","k")+T(300,22,"une coupe entre chaque plan","tm")+T(110,125,"temps de la scène","tm","start"),
  `La même scène, montée en six plans ou couverte d'une seule prise continue.`],
};
