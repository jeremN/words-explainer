import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const OP=(x,y,w,h,o)=>`<rect class="f" fill-opacity="${o}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const parts=()=>{let o="";for(let i=0;i<36;i++){const d=24+9.6*i,a=0.42*Math.sin(i*2.4),k=1-i/40;
    o+=`<circle class="af" fill-opacity="${(0.12+0.88*k*k).toFixed(2)}" cx="${(118+d*Math.cos(a)).toFixed(1)}" cy="${(70+d*Math.sin(a)*0.3).toFixed(1)}" r="${(1.5+4*k).toFixed(1)}"/>`}return o};
const wave=(ys,y0)=>{const st=370/(ys.length-1);let d=`M120 ${y0+ys[0]}`;
  for(let i=1;i<ys.length;i++){const x0=120+st*(i-1),x1=120+st*i;d+=` C${(x0+st/2).toFixed(1)} ${y0+ys[i-1]} ${(x1-st/2).toFixed(1)} ${y0+ys[i]} ${x1.toFixed(1)} ${y0+ys[i]}`}return d};
const WA=[0,-12,6,-4,10,-10,2,12,-6,4,-12],WB=[6,10,-8,-12,4,12,-2,-10,8,-4,10];
const ecs=[[1,1,1],[1,0,1],[1,1,0],[0,0,1]];
const field=()=>{let o="";for(let c=0;c<10;c++)for(let r=0;r<4;r++){const x=105+30*c,y=25+30*r;if(c===8&&r===1)continue;
  const dx=8-c,dy=1-r,n=Math.hypot(dx,dy),ux=dx/n*9,uy=dy/n*9;o+=L((x-ux).toFixed(1),(y-uy).toFixed(1),(x+ux).toFixed(1),(y+uy).toFixed(1))}return o};
const wfc=()=>{let o="";for(let c=0;c<5;c++)for(let r=0;r<3;r++){const x=60+44*c,y=12+40*r,d=Math.abs(c-2)+Math.abs(r-1);
  if(d===0){o+=R(x,y,44,40,"hs")+R(x+12,y+10,20,20,"af");continue}
  o+=R(x,y,44,40,"n")+[[9,7],[25,7],[9,23],[25,23]].filter((_,i)=>d>1||i===(c+r)%4||i===(c+r+1)%4).map(([a,b])=>R(x+a,y+b,10,10,"s")).join("")}return o};
const SRC=[[1,0,0,1],[0,1,1,0],[0,1,1,0],[1,0,0,1]];
const near=(ox,oy)=>SRC.map((row,r)=>row.map((v,c)=>v?R(ox+24*c,oy+24*r,24,24,"f"):"").join("")).join("");
const bil=(ox,oy)=>{let o="";const g=(r,c)=>SRC[Math.max(0,Math.min(3,r))][Math.max(0,Math.min(3,c))];
  for(let i=0;i<12;i++)for(let j=0;j<12;j++){const u=(j+.5)/3-.5,v=(i+.5)/3-.5,c0=Math.floor(u),r0=Math.floor(v),fu=u-c0,fv=v-r0;
    const val=g(r0,c0)*(1-fu)*(1-fv)+g(r0,c0+1)*fu*(1-fv)+g(r0+1,c0)*(1-fu)*fv+g(r0+1,c0+1)*fu*fv;
    if(val>0.02)o+=OP(ox+8*j,oy+8*i,8,8,val.toFixed(2))}return o};
export default {
"finite state machine (fsm)": [140,
  L(170,64,122,64)+L(120,78,168,78)+L(270,62,348,34)+L(400,46,400,94)+L(350,108,272,82)
  +box(20,56,100,30,"attaque")+box(170,56,100,30,"au sol")+box(350,16,100,30,"saut","a")+box(350,96,100,30,"chute")
  +T(458,35,"actif","ta","start")+T(145,122,"transitions permises","tm"),
  `Quatre états exclusifs et les seules transitions permises entre eux. Un seul est actif à la fois : on ne peut pas attaquer en plein saut.`],
"particle system": [144,
  parts()+box(20,55,90,30,"émetteur")
  +T(150,134,"naissance","tm")+T(440,134,"fin de vie","tm")+L(195,130,385,130,"lm"),
  `Chaque particule sort de l'émetteur avec une position, une vitesse et une durée de vie ; elle s'éloigne, s'estompe puis disparaît.`],
"steering behaviors": [146,
  L(219,67,239,117,"d lm","")+L(140,130,239,117,"d lm","")
  +L(120,80,219,67)+L(120,80,140,130)+L(120,80,238,116.6,"a w3","a")
  +C(120,80,8,"f")+C(420,40,6,"n")+C(260,46,16,"n")
  +T(170,58,"aller vers")+T(118,122,"éviter","","end")+T(252,128,"somme : déplacement","ta","start")
  +T(420,24,"cible","tm")+T(260,20,"obstacle","tm"),
  `Chaque règle produit une force. Leur somme donne la direction du déplacement, sans chemin calculé à l'avance.`],
"seeded noise": [140,
  P(wave(WA,34),"a","")+P(wave(WA,76),"a","")+P(wave(WB,118),"","")
  +T(20,38,"graine 42","ta","start")+T(20,80,"graine 42","ta","start")+T(20,122,"graine 7","","start"),
  `La même graine redonne exactement le même relief ; une autre graine en donne un différent. Graines d'exemple.`],
"game loop": [134,
  L(170,65,198,65)+L(330,65,358,65)+P("M410 80 V106 H100 V82","a","a")
  +box(30,50,140,30,"lire les entrées")+box(200,50,130,30,"mettre à jour")+box(360,50,100,30,"dessiner")
  +T(255,124,"recommencer, tant que le jeu est ouvert","ta")+T(255,36,"un tour = une image","tm"),
  `Les trois temps de la boucle de jeu, répétés sans fin : entrées, mise à jour du monde, dessin.`],
"entity component system (ecs)": [150,
  R(24,32,400,20,"as")+R(24,76,400,20,"as")
  +["position","vitesse","sprite"].map((t,i)=>T(190+90*i,22,t,"tm")).join("")
  +ecs.map((row,r)=>T(40,46+22*r,"entité "+(r+1),"","start")+row.map((v,c)=>v?C(190+90*c,42+22*r,5,(r===0||r===2)&&c<2?"af":"f"):"").join("")).join("")
  +T(260,140,"système mouvement : celles qui ont position et vitesse","ta"),
  `Les entités sont des lignes, les composants des colonnes de données. Un système parcourt toutes les entités qui ont les composants qu'il lui faut.`],
"behavior tree": [146,
  L(248,32,162,62,"","")+L(272,32,370,60,"","")+L(140,84,90,108,"","")+L(160,84,210,108,"","")
  +ND(260,24,"?",true)+ND(150,72,"→")+box(320,60,120,28,"patrouiller")+box(30,108,110,28,"ennemi vu ?")+box(160,108,100,28,"attaquer")
  +T(284,20,"sélecteur","ta","start")+T(126,76,"séquence","tm","end")+T(190,42,"d'abord","tm","end")+T(336,40,"sinon","tm","start"),
  `Le sélecteur essaie ses branches dans l'ordre : d'abord la séquence « ennemi vu, puis attaquer » ; si elle échoue, patrouiller.`],
"hierarchical state machine": [150,
  L(330,75,408,75,"a","a")+R(30,20,300,110,"n",8)
  +box(42,60,84,28,"marcher")+box(134,60,84,28,"courir")+box(226,60,96,28,"s'accroupir")+box(410,60,90,30,"en l'air")
  +T(46,42,"au sol","","start")+T(369,66,"saut","ta")+T(180,114,"une transition pour les trois","ta"),
  `L'état « au sol » contient trois sous-états. La transition vers « en l'air » est tracée une fois, sur l'état parent, et vaut pour tous.`],
"utility ai": [136,
  R(110,18,300,22,"hs")+R(110,52,140,22,"n")+R(110,86,90,22,"n")
  +T(20,34,"manger","ta","start")+T(20,68,"dormir","","start")+T(20,102,"fuir","","start")
  +T(420,34,"choisie","ta","start")+T(500,128,"score selon la situation →","tm","end"),
  `Chaque action reçoit un score recalculé selon la situation ; l'IA prend la mieux notée. Scores illustratifs.`],
"navigation mesh (navmesh)": [150,
  PG("40,34 150,16 220,50 220,124 60,118","n")+PG("150,16 330,16 300,50 220,50","n")+PG("330,16 480,40 480,112 300,124 300,50","n")
  +R(232,62,56,62,"f")+P("M90 96 L215 40 L305 40 L420 90","a w3","a")+C(90,96,5,"f")
  +T(260,142,"polygones : les zones où l'on peut marcher","tm"),
  `Trois polygones décrivent le sol praticable autour d'un obstacle. Le chemin se planifie de polygone en polygone.`],
"flow field pathfinding": [156,
  Array.from({length:40},(_,i)=>R(90+30*(i%10),10+30*Math.floor(i/10),30,30,"s lm")).join("")+R(330,40,30,30,"hs")+field()
  +T(400,60,"destination","ta","start")+T(240,148,"une direction par case, calculée une fois","tm"),
  `Chaque case indique où aller pour rejoindre la destination. Toutes les unités lisent la flèche de leur case, sans calcul individuel.`],
"wave function collapse": [144,
  wfc()+T(300,40,"orange : fixée","ta","start")+T(300,68,"voisines : options","","start")+T(300,84,"réduites","","start")+T(300,112,"ailleurs : toutes","tm","start"),
  `Une case vient d'être fixée. La contrainte se propage : ses voisines perdent les tuiles incompatibles, les autres gardent toutes leurs possibilités.`],
"event bus (signals)": [140,
  L(260,42,260,66,"a","a")+L(110,72,110,98)+L(260,72,260,98)+L(410,72,410,98)+L(60,70,460,70,"w3","")
  +box(205,14,110,28,"combat")+box(60,100,100,28,"score")+box(210,100,100,28,"son")+box(360,100,100,28,"interface")
  +T(270,58,"« ennemi mort »","ta","start")+T(64,60,"bus","tm","start"),
  `L'émetteur publie un message sans savoir qui l'écoute ; chaque système abonné le reçoit et réagit de son côté.`],
"collision layers / masks": [144,
  R(200,40,44,60,"n")+R(400,40,44,60,"hs")+L(50,70,396,70,"a","a")+C(50,70,5,"af")
  +T(222,30,"joueur")+T(422,30,"ennemi","ta")+T(222,118,"traversé","tm")+T(422,118,"collision","ta")
  +T(56,56,"balle du joueur","tm","start")+T(260,138,"masque de la balle : ennemis, pas joueur","tm"),
  `La balle ne teste que les couches inscrites dans son masque : elle traverse le joueur et s'arrête sur l'ennemi.`],
"nearest-neighbour filtering": [148,
  SRC.map((row,r)=>row.map((v,c)=>v?R(40+8*c,54+8*r,8,8,"f"):"").join("")).join("")+R(40,54,32,32,"s")+L(80,70,140,70)
  +near(150,22)+R(150,22,96,96,"s a")+bil(340,22)+R(340,22,96,96,"s")
  +T(56,104,"source","tm")+T(198,138,"plus proche : net","ta")+T(388,138,"mélange : flou","tm"),
  `La même texture agrandie trois fois. En recopiant le pixel le plus proche, les bords restent nets ; en mélangeant les voisins, ils bavent.`],
"integer scaling": [124,
  Array.from({length:8},(_,i)=>R(110+30*i,24,30,30,i%2?"n":"f")).join("")
  +[15,30,15,30,15,30,15,30].reduce((a,w,i)=>({x:a.x+w,o:a.o+R(a.x,74,w,30,i%2?"n":"f")}),{x:110,o:""}).o
  +T(20,44,"× 2","","start")+T(20,94,"× 1,5","ta","start")+T(362,44,"pixels égaux","tm","start")+T(302,94,"largeurs inégales","ta","start"),
  `Huit pixels agrandis. Avec un facteur entier, tous gardent la même largeur ; à 1,5, un sur deux est plus large que l'autre.`],
"sub-pixel positions": [150,
  AX(60,120,480,20)+[100,80,60,40].map(y=>L(56,y,64,y,"","")).join("")
  +L(60,120,460,40,"d","")+P("M60 120 H140 V100 H220 V80 H340 V60 H420 V40 H460","a w3","")+L(60,120,460,120,"w3","")
  +T(74,36,"en mémoire : décimales","tm","start")+T(476,78,"affiché :","ta","end")+T(476,94,"arrondi","ta","end")
  +T(470,112,"entiers seuls : immobile","","end")+T(480,138,"images","tm","end")+T(20,14,"position (pixels)","tm","start"),
  `Un mouvement de 0,4 pixel par image (valeur d'exemple). Gardée en décimales et arrondie à l'affichage, la position avance ; stockée en entiers, elle ne bouge jamais.`],
};
