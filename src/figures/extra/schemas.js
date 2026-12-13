import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const band=(x0,ya,x1,yb,w,c)=>{const m=(x0+x1)/2;return `<path class="${c}" d="M${x0} ${ya} C${m} ${ya} ${m} ${yb} ${x1} ${yb} V${yb+w} C${m} ${yb+w} ${m} ${ya+w} ${x0} ${ya+w} Z"/>`;};
const poly=(pts,c="")=>P("M"+pts.map(p=>p.join(" ")).join(" L"),c,"");
const HUB=[0,1,2,3,4,5].map(i=>[260+170*Math.cos(Math.PI*(i+.5)/3),80+58*Math.sin(Math.PI*(i+.5)/3)].map(v=>+v.toFixed(1)));
const MULT=[[[0,60],[25,50],[50,54],[75,40],[90,34]],[[0,40],[25,44],[50,36],[75,42],[90,38]],[[0,30],[25,38],[50,50],[75,58],[90,64]],[[0,62],[25,56],[50,44],[75,36],[90,26]]];
const BARS=[40,64,28,52];
export default {
"swimlane diagram":[150,
  R(20,14,480,120,"n")+L(20,54,500,54,"lm","")+L(20,94,500,94,"lm","")+L(96,14,96,134,"","")
  +T(30,38,"client","","start")+T(30,78,"vente","","start")+T(30,118,"stock","","start")
  +P("M200 34 H275 V60","a","a")+P("M320 74 H385 V100","a","a")+P("M430 114 H462 V48","a","a")
  +box(110,22,90,24,"commande")+box(230,62,90,24,"valide")+box(340,102,90,24,"prépare")+box(404,22,90,24,"reçoit"),
  `Une bande par acteur. Chaque flèche qui change de couloir est un passage de relais.`],
"funnel":[150,
  [[320,"visite"],[140,"panier"],[110,"paiement"],[80,"achat"]].map(([w,t],i)=>R(290-w/2,14+32*i,w,24,"n")+T(110,31+32*i,t,"","end")).join("")
  +R(130,46,90,24,"as")+R(360,46,90,24,"as")+T(175,63,"perte","ta")+T(405,63,"perte","ta"),
  `Chaque barre est une étape, plus étroite que la précédente. Ici la plus grosse perte a lieu entre la visite et le panier. Valeurs illustratives.`],
"sankey diagram":[150,
  band(124,40,400,16,36,"hs")+band(124,76,400,70,24,"n")+band(124,100,400,116,12,"n")
  +R(110,40,14,72,"f")+R(400,16,14,36,"f")+R(400,70,14,24,"f")+R(400,116,14,12,"f")
  +T(100,80,"budget","","end")+T(424,38,"salaires","ta","start")+T(424,86,"loyer","","start")+T(424,126,"divers","","start"),
  `Le flux de gauche se partage en trois ; l'épaisseur de chaque branche est proportionnelle à sa part. Valeurs illustratives.`],
"hub and spoke":[160,
  HUB.map(([x,y])=>L(260,80,x,y,"","")).join("")+HUB.map(([x,y])=>C(x,y,11,"n")).join("")
  +C(260,80,22,"hs")+T(260,84,"hub","ta"),
  `Tout passe par le centre : les éléments de la périphérie ne sont pas reliés entre eux.`],
"timeline / gantt chart":[164,
  T(20,34,"frise","","start")+L(100,30,490,30)+[150,270,400].map(x=>C(x,30,5,"f")).join("")
  +T(150,18,"début","tm")+T(270,18,"jalon","tm")+T(400,18,"livraison","tm")
  +T(20,98,"Gantt","","start")+P("M210 68 H222 V82","a","a")+P("M330 94 H342 V108","a","a")
  +R(100,58,110,20,"n")+R(210,84,120,20,"n")+R(330,110,100,20,"n")
  +T(155,72,"conception")+T(270,98,"développement")+T(380,124,"tests")
  +L(100,142,490,142)+T(490,158,"temps","tm","end"),
  `En haut, des événements posés sur l'axe du temps. En bas, des tâches en barres : la longueur donne la durée, les flèches les dépendances.`],
"decision tree":[160,
  L(226,36,130,66,"","")+L(294,36,366,66,"a","")+L(340,92,290,122,"a","")+L(392,92,438,122,"","")
  +T(160,46,"non","tm")+T(350,46,"oui","ta")+T(296,108,"oui","ta")+T(434,108,"non","tm")
  +box(190,10,140,26,"ça s'allume ?")+box(40,66,180,26,"vérifier la prise")+box(300,66,132,26,"écran noir ?")
  +box(210,122,130,26,"câble vidéo","a")+box(370,122,130,26,"autre piste"),
  `Chaque question a deux réponses, chaque réponse mène à une branche. En orange, un parcours jusqu'à sa conclusion. Exemple illustratif.`],
"layered stack":[146,
  box(130,16,260,34,"interface")+box(130,56,260,34,"API","a")+box(130,96,260,34,"données")
  +L(110,56,110,112)+L(410,90,410,34)+T(100,88,"s'appuie","tm","end")+T(100,104,"dessous","tm","end")+T(420,58,"sert","tm","start")+T(420,74,"dessus","tm","start"),
  `Chaque couche repose sur celle du dessous et sert celle du dessus, sans sauter d'étage.`],
"sequence diagram":[164,
  [90,260,430].map(x=>L(x,40,x,150,"lm d","")).join("")
  +L(90,64,258,64)+L(260,88,428,88)+L(430,112,262,112,"d")+L(260,136,92,136,"d")
  +T(175,58,"requête")+T(345,82,"lecture")+T(345,106,"lignes","tm")+T(175,130,"réponse","tm")
  +box(50,14,80,26,"client")+box(220,14,80,26,"API")+box(390,14,80,26,"base")
  +L(26,56,26,140,"a","a")+T(22,158,"temps","ta","start"),
  `Un acteur par colonne, un message par flèche ; l'ordre se lit de haut en bas.`],
"c4 model":[150,
  [0,1,2].map(i=>L(...[[78,52,152,24],[214,40,280,24],[334,74,408,24]][i],"lm d","")+L(...[[78,84,152,112],[214,62,280,112],[334,98,408,112]][i],"lm d","")).join("")
  +[24,152,280,408].map(x=>R(x,24,88,88,"n")).join("")
  +C(42,68,7,"n")+L(49,68,56,68,"","")+R(56,52,22,32,"hs")+R(88,60,16,16,"n")
  +R(164,40,50,22,"hs")+R(164,78,22,22,"n")+R(196,78,32,22,"n")
  +R(292,36,26,22,"n")+R(330,36,26,22,"n")+R(292,74,42,24,"hs")+R(342,82,14,16,"n")
  +[38,50,62,74,86,98].map((y,i)=>L(420+(i%3?10:0),y,[470,484,476,462,480,468][i],y,"","")).join("")
  +T(68,132,"contexte")+T(196,132,"conteneurs")+T(324,132,"composants")+T(452,132,"code"),
  `Quatre schémas, quatre niveaux de zoom : chacun ouvre un élément (en orange) du niveau précédent.`],
"small multiples":[136,
  MULT.map((pts,i)=>{const x=34+120*i;return AX(x,100,x+96,24)+poly(pts.map(([a,b])=>[x+a,100-b]),i===2?"a":"")+T(x+48,120,["Nord","Sud","Est","Ouest"][i],i===2?"ta":"tm");}).join(""),
  `Le même petit graphique répété, avec les mêmes axes : la seule série qui monte saute aux yeux. Données illustratives.`],
"sparkline":[116,
  [0,1,2].map(i=>(i?L(110,12+34*i,410,12+34*i,"lm",""):"")+T(120,34+34*i,["Lyon","Nantes","Lille"][i],"","start")
    +poly([[[0,6],[20,2],[40,8],[60,-2],[80,-6],[100,-10]],[[0,-6],[20,0],[40,-4],[60,4],[80,2],[100,8]],[[0,2],[20,-4],[40,4],[60,-2],[80,4],[100,0]]][i].map(([a,b])=>[220+a,30+34*i+b]),"a")
    +C(320,30+34*i+[-10,8,0][i],2.5,"af")+T(400,34+34*i,["128","94","101"][i],"","end")).join(""),
  `Une courbe sans axes ni graduations, glissée dans chaque ligne du tableau pour donner la tendance. Valeurs illustratives.`],
"data-ink ratio":[160,
  T(130,16,"avant","tm")+R(40,26,180,104,"n")+[46,66,86,106].map(y=>L(40,y,220,y,"","")).join("")+[85,130,175].map(x=>L(x,26,x,130,"","")).join("")
  +BARS.map((h,i)=>R(60+42*i,130-h,26,h,"n")+R(54+42*i,130-h+6,26,h-6,"f")).join("")
  +T(390,16,"après","ta")+L(300,130,480,130,"","")+BARS.map((h,i)=>R(314+42*i,130-h,26,h,"af")).join("")
  +T(260,150,"mêmes données","tm"),
  `Les mêmes quatre valeurs. À droite, on a retiré le cadre, la grille et le faux relief : il ne reste que l'encre qui porte les données.`],
"slopegraph":[150,
  T(180,16,"avant","tm")+T(340,16,"après","tm")
  +[[44,36,"A",""],[66,104,"B",""],[96,64,"C","a"],[122,126,"D",""]].map(([a,b,n,c])=>L(180,a,340,b,c,"")+C(180,a,3,c?"af":"f")+C(340,b,3,c?"af":"f")+T(168,a+4,n,c?"ta":"","end")+T(352,b+4,n,c?"ta":"","start")).join("")
  +T(380,68,"monte","ta","start")+T(380,108,"descend","tm","start"),
  `Deux colonnes de valeurs reliées par des segments : la pente dit tout de suite qui monte (C) et qui descend (B).`],
"treemap":[150,
  T(190,18,"médias","tm")+T(390,18,"reste","tm")
  +R(90,28,200,74,"hs")+R(90,102,200,36,"n")+R(290,28,120,110,"n")+R(410,28,70,64,"n")+R(410,92,70,46,"n")
  +R(90,28,200,110,"s w3")+R(290,28,190,110,"s w3")
  +T(190,69,"vidéos","ta")+T(190,124,"photos")+T(350,87,"système")+T(445,64,"apps")+T(445,119,"divers"),
  `Chaque surface est proportionnelle à une taille ; les deux cadres épais sont les dossiers qui contiennent les autres. Valeurs illustratives.`],
"euler vs venn diagram":[150,
  C(105,66,45,"n")+C(155,66,45,"s")+`<path class="hs" d="M130 28.6 A45 45 0 0 1 130 103.4 A45 45 0 0 1 130 28.6 Z"/>`
  +T(84,70,"A")+T(176,70,"B")+T(130,70,"vide","ta")
  +C(340,66,40,"n")+C(440,66,40,"n")+T(340,70,"A")+T(440,70,"B")
  +T(130,134,"Venn : intersection dessinée","tm")+T(390,134,"Euler : absente","tm"),
  `Deux ensembles sans élément commun. Venn trace quand même leur intersection, vide ; Euler ne dessine que ce qui existe.`],
"direct labelling":[160,
  AX(30,120,172,26)+poly([[30,100],[70,84],[110,70],[160,44]])+poly([[30,70],[70,78],[110,96],[160,104]],"d")
  +L(186,50,204,50,"","")+T(210,54,"Nord","","start")+L(186,72,204,72,"d","")+T(210,76,"Sud","","start")
  +AX(290,120,432,26)+poly([[290,100],[330,84],[370,70],[420,44]])+poly([[290,70],[330,78],[370,96],[420,104]],"d")
  +T(428,48,"Nord","ta","start")+T(428,108,"Sud","ta","start")
  +T(130,146,"légende à part","tm")+T(380,146,"nom au bout de la courbe","ta"),
  `À gauche, il faut aller lire la légende puis revenir à la courbe. À droite, le nom est posé là où l'œil arrive.`],
};
