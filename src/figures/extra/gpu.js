import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const SCAT=[3,17,9,22,0,13,6,20];
const mem=(ox,idx)=>Array.from({length:24},(_,j)=>R(ox+8*j,92,8,14,idx.includes(j)?"hs":"n")).join("");
const threads=(ox,idx,c)=>idx.map((j,i)=>L(ox+8+24*i,40,ox+4+8*j,91,c,"")).join("")+idx.map((_,i)=>R(ox+24*i,24,16,16,"n")).join("");
const gantt=(y,name,s)=>T(20,y+13,name,"","start")+R(110+60*s,y,60,18,"f")+R(170+60*s,y,120,18,"s d lm")+R(290+60*s,y,60,18,"f");

export default {
"simt / warp": [118,
  L(260,40,260,54,"a","")+L(43,54,477,54,"a","")+Array.from({length:32},(_,i)=>L(43+14*i,54,43+14*i,68,"a","")+R(37+14*i,70,12,12,"n")).join("")
  +box(190,12,140,28,"une instruction","a")+T(260,104,"32 threads = un warp","tm"),
  `Les 32 threads d'un warp ne sont pas pilotés un par un : ils reçoivent la même instruction et l'exécutent au même moment.`],
"memory coalescing": [152,
  threads(40,[8,9,10,11,12,13,14,15],"")+mem(40,[8,9,10,11,12,13,14,15])+R(101,89,70,20,"s a",3)
  +threads(290,SCAT,"")+mem(290,SCAT)+SCAT.map(j=>R(288+8*j,89,12,20,"s a",2)).join("")
  +T(136,14,"threads","tm")+T(386,14,"threads","tm")
  +T(136,128,"adresses voisines :","tm")+T(136,144,"une seule transaction","ta")
  +T(386,128,"adresses éparpillées :","tm")+T(386,144,"beaucoup de transactions","ta"),
  `Huit threads lisent la mémoire (bande du bas). Si leurs adresses se suivent, le GPU les sert d'un seul bloc ; éparpillées, chaque lecture devient un trajet à part.`],
"shared memory / bank conflicts": [158,
  [0,1,2,3].map(i=>L(58+45*i,38,58+45*i,83)+R(50+45*i,22,16,16,"n")+R(42+45*i,84,32,40,"n")+T(58+45*i,108,"b"+i,"tm")).join("")
  +[0,1,2,3].map(i=>L(318+45*i,38,355+4*i,83,"a","a")+R(310+45*i,22,16,16,"n")+R(302+45*i,84,32,40,i===1?"hs":"n")+T(318+45*i,108,"b"+i,i===1?"ta":"tm")).join("")
  +T(125,14,"4 threads","tm")+T(385,14,"4 threads","tm")
  +T(125,148,"un banc chacun : en parallèle","tm")+T(385,148,"même banc : un par un","ta"),
  `La mémoire partagée est découpée en bancs (b0 à b3). Quatre accès à quatre bancs passent ensemble ; quatre accès au même banc font la queue.`],
"latency hiding": [156,
  gantt(20,"warp A",0)+gantt(48,"warp B",1)+gantt(76,"warp C",2)
  +T(230,33,"attente mémoire","tm")
  +T(20,127,"calcul","ta","start")+R(110,114,360,18,"hs")+[170,230,290,350,410].map(x=>L(x,114,x,132,"a","")).join("")
  +["A","B","C","A","B","C"].map((t,i)=>T(140+60*i,127,t,"ta")).join("")+T(470,150,"temps →","tm","end"),
  `Chaque warp calcule un instant (en noir), puis attend ses données. En décalant assez de warps, l'unité de calcul a toujours quelque chose à faire.`],
"kernel fusion": [134,
  T(130,14,"avant","tm")+T(400,14,"après","tm")
  +L(70,54,70,98,"a","a")+L(190,100,190,56,"a","a")+box(30,24,80,30,"passe 1")+box(150,24,80,30,"passe 2")
  +R(30,100,200,22,"n")+T(130,115,"mémoire globale","tm")+T(130,80,"aller-retour","ta")
  +box(330,24,140,30,"passes 1 + 2")+R(300,100,200,22,"n")+T(400,115,"mémoire globale","tm")
  +T(400,72,"intermédiaire gardé","tm")+T(400,88,"dans les registres","tm"),
  `Avant, le résultat intermédiaire est écrit en mémoire globale puis relu par la passe suivante. Une fois les passes réunies, il ne quitte plus les registres.`],
"compute shader / workgroups": [154,
  [0,1,2,3].map(i=>[0,1,2].map(j=>R(40+44*i,20+34*j,44,34,i===2&&j===1?"hs":"n")).join("")).join("")
  +L(172,54,300,24,"d lm","")+L(172,88,300,124,"d lm","")
  +R(300,24,180,100,"hs")+[0,1,2,3,4,5].map(i=>[0,1].map(j=>R(315+26*i,34+26*j,20,20,"n")).join("")).join("")
  +R(312,92,156,22,"n")+T(390,107,"mémoire partagée")
  +T(128,144,"grille de groupes de travail","tm")+T(390,144,"un groupe : ses threads","ta"),
  `Le calcul est lancé sur une grille de groupes. Dans chaque groupe, les threads disposent d'une mémoire commune et peuvent se synchroniser entre eux.`],
"atomic contention": [142,
  [0,1,2,3,4,5].map(i=>L(52,20+18*i,196,68,"","")+R(40,14+18*i,12,12,"n")).join("")
  +L(200,68,356,68,"a","a")+[220,246,272,298].map(x=>C(x,68,6,"hs")).join("")+box(360,50,110,36,"compteur","a")
  +T(46,136,"threads","tm")+T(262,100,"écritures une par une","ta"),
  `Tous les threads veulent incrémenter le même compteur. Leurs écritures se rangent en file : à cet endroit, le calcul n'est plus parallèle.`],
"cpu-gpu transfer": [104,
  [40,264].map((ox,k)=>R(ox,40,80,26,"hs")+R(ox+80,40,60,26,"n")+R(ox+140,40,80,26,"hs")
    +T(ox+40,57,"copie →","ta")+T(ox+110,57,"calcul")+T(ox+180,57,"← copie","ta")+T(ox+110,26,"image "+(k+1),"tm")).join("")
  +T(480,90,"temps →","tm","end"),
  `Si les données font l'aller-retour entre processeur et carte à chaque image, les copies peuvent prendre plus de temps que le calcul lui-même. Durées illustratives.`],
"pipeline barriers": [134,
  R(120,24,60,60,"as")+R(40,30,140,18,"n")+T(80,43,"A écrit")+R(120,60,110,18,"n")+T(205,73,"B lit")
  +R(290,30,100,18,"n")+T(340,43,"A écrit")+L(396,20,396,88,"w3","")+R(402,60,90,18,"n")+T(447,73,"B lit")
  +T(135,106,"sans barrière : B lit","ta")+T(135,122,"des données incomplètes","ta")
  +T(395,106,"barrière : B attend","tm")+T(395,122,"la fin de l'écriture","tm"),
  `Sans barrière, la passe B peut commencer à lire pendant que A écrit encore (zone orangée). La barrière impose l'ordre ; en mettre partout force tout à passer à la file.`],
};
