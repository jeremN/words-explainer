import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const wave=(ph,amp,y0)=>"M"+Array.from({length:45},(_,i)=>{const x=60+i*9.5;return `${x} ${(y0-amp*Math.sin((x-60)/140*2*Math.PI-ph)).toFixed(1)}`}).join(" L");
const rungs=(x0,x1,ya,yb)=>{let o="";for(let x=x0;x<=x1;x+=14)o+=L(x,ya,x,yb,"lm","");return o};
const spike=x=>` L${x} 110 L${x+5} 40 L${x+11} 118 L${x+18} 110`;
/* Deuxième série. */
const b1=v=>Math.round(v*10)/10;
const cloche=(c,cl)=>{let d="";for(let x=64;x<=476;x+=2)d+=(d?"L":"M")+x+" "+b1(134-86*Math.exp(-Math.pow((x-c)/45,2)));return P(d,cl,"");};
const chrX=(x,y,c)=>L(x-5,y-8,x+5,y+8,c+" w3","")+L(x+5,y-8,x-5,y+8,c+" w3","");
const chrV=(x,y,s,c)=>P(`M${x+5*s} ${y-8} L${x-3*s} ${y} L${x+5*s} ${y+8}`,c+" w3","");
/* Dérive : tirage au sort des copies d'une génération à la suivante (suite pseudo-aléatoire figée). */
const derive=(N,seed,ox)=>{let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;let out="";
  for(let t=0;t<4;t++){let p=0.5,d=`M${ox} 85`,fin=false;
    for(let g=1;g<=24;g++){let k=0;for(let i=0;i<N;i++)if(rnd()<p)k++;p=k/N;d+=` L${b1(ox+170*g/24)} ${b1(130-90*p)}`;if(p===0||p===1)fin=true;}
    out+=P(d,fin?"a":"","");}
  return out;};
const cadreD=ox=>L(ox,130,ox+170,130,"","")+L(ox,130,ox,40,"","")+L(ox,40,ox+170,40,"d lm","");
const enz=x=>PG(`${x},70 ${x+30},70 ${x+45},90 ${x+60},70 ${x+90},70 ${x+90},120 ${x},120`,"n")+T(x+45,110,"enzyme");
const etoile=(cx,cy)=>PG(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:12;return b1(cx+r*Math.cos(a))+","+b1(cy+r*Math.sin(a));}).join(" "),"hs");
const ESP=[[0,0,"c"],[1,0,"m"],[2,0,"t"],[3,0,"s"],[4,0,"c"],[0,1,"t"],[1,1,"s"],[3,1,"m"],[4,1,"t"],[0,2,"m"],[1,2,"c"],[2,2,"s"],[3,2,"c"],[4,2,"m"]];
const esp=(ox,i,j,k)=>{const x=ox+22+34*i,y=46+24*j;
  return k==="m"?`<ellipse class="f" cx="${x}" cy="${y}" rx="8" ry="5"/>`:k==="c"?C(x,y,6,"n"):k==="s"?R(x-6,y-6,12,12,"n"):PG(`${x-7},${y+6} ${x},${y-7} ${x+7},${y+6}`,"n");};
export default {
"homéostasie":[156,
  R(60,50,420,60,"as")+AX(60,134,490,24)+L(60,80,480,80,"d lm","")
  +P("M60 80 H120 C140 80 150 58 170 58 C200 58 210 80 240 80 H290 C310 80 320 102 340 102 C370 102 380 80 410 80 H480","w3","")
  +L(236,54,236,72,"a w3","a")+L(400,108,400,90,"a w3","a")
  +T(70,70,"consigne","tm","start")+T(170,44,"écart","tm")+T(246,68,"correction","ta","start")
  +T(340,126,"écart","tm")+T(412,104,"correction","ta","start")+T(480,42,"plage étroite","tm","end")+T(490,152,"temps","tm","end"),
  `Dès que la grandeur s'écarte de sa consigne, une réponse la ramène en sens inverse : la rétroaction négative la maintient dans une plage étroite.`],
"réplication de l'adn":[150,
  rungs(36,190,70,82)+rungs(276,486,40,52)+rungs(276,486,100,112)
  +P("M30 70 H200 C230 70 235 40 265 40 H490","w3","")+P("M30 82 H200 C230 82 235 112 265 112 H490","w3","")
  +L(272,52,490,52,"a w3","")+L(272,100,490,100,"a w3","")
  +T(110,106,"ADN de départ","tm")+T(380,28,"brin ancien","tm")+T(380,80,"brins nouveaux","ta")+T(380,132,"brin ancien","tm"),
  `La double hélice s'ouvre et chaque brin sert de modèle : chacune des deux molécules obtenues réunit un brin ancien et un brin neuf.`],
"cycles proie-prédateur":[156,
  AX(50,130,490,40)+L(95,58,95,130,"d lm","")+L(130,76,130,130,"a d","")
  +P(wave(0,30,88),"w3","")+P(wave(Math.PI/2,20,96),"a w3","")
  +T(58,34,"effectifs","tm","start")+L(170,26,194,26,"w3","")+T(200,30,"proies","","start")+L(290,26,314,26,"a w3","")+T(320,30,"prédateurs","ta","start")
  +T(112,148,"décalage","ta")+T(490,148,"temps","tm","end"),
  `Courbes schématiques : les prédateurs suivent les proies avec un temps de retard, et les deux effectifs oscillent sans fin.`],
"mémoire immunitaire":[170,
  AX(50,130,490,30)+L(90,152,90,134)+L(270,152,270,134)
  +P("M50 126 H96 C130 126 145 98 165 98 C190 98 200 122 235 122 H270","w3","")
  +P("M270 122 C285 122 293 44 310 44 C333 44 350 100 400 104 H480","a w3","")
  +T(60,44,"réponse","tm","start")+T(165,86,"lente, faible","tm")+T(346,46,"plus rapide,","ta","start")+T(346,62,"plus forte","ta","start")
  +T(90,166,"1er contact")+T(270,166,"2e contact")+T(490,166,"temps","tm","end"),
  `Au second contact avec le même microbe, les cellules mémoire font démarrer la réponse plus tôt et la portent plus haut. Courbe schématique.`],
"potentiel d'action":[166,
  AX(50,140,490,24)+L(50,92,480,92,"d lm","")+L(190,40,420,40,"a d","")
  +P("M50 110 H88 Q98 90 108 110"+spike(196)+spike(320)+spike(350)+spike(380)+" H480","w3","")
  +T(58,36,"tension","tm","start")+T(476,86,"seuil","tm","end")+T(305,30,"même amplitude","ta")
  +T(98,158,"trop faible","tm")+T(205,158,"seuil franchi","tm")+T(380,158,"plus fort : plus fréquent","tm"),
  `Sous le seuil, rien ne part. Au-dessus, chaque impulsion a la même taille : une stimulation plus forte en déclenche simplement davantage.`],
"osmose":[146,
  R(110,30,300,90,"n")+L(260,30,260,120,"d","")+L(212,75,304,75,"a w3","a")
  +[[140,50],[175,100],[200,50]].map(([x,y])=>C(x,y,3,"f")).join("")
  +[[325,45],[350,52],[376,44],[398,54],[335,100],[360,106],[386,98],[398,80],[345,64],[372,84],[330,86],[392,110]].map(([x,y])=>C(x,y,3,"f")).join("")
  +T(232,68,"eau","ta")+T(185,22,"peu concentré","tm")+T(335,22,"très concentré","tm")+T(260,138,"membrane","tm"),
  `La membrane retient les substances dissoutes (points) mais laisse passer l'eau, qui va vers le côté le plus concentré.`],
"sélection naturelle": [160,
  AX(60,134,480,20)+cloche(200,"d")+cloche(300,"a w3")
  +T(68,28,"individus","tm","start")+T(200,36,"avant","tm")+T(336,36,"générations suivantes","ta")+T(480,152,"taille du bec","tm","end"),
  `Exemple des pinsons : quand les graines disponibles changent, les individus dont le bec convient laissent plus de descendants, et la répartition des tailles se déplace au fil des générations. Courbes schématiques.`],
"mitose": [146,
  L(104,70,122,70)+L(204,70,222,70)+L(328,70,346,70)
  +C(64,70,36,"n")+chrX(52,60,"")+chrX(76,82,"a")
  +C(164,70,36,"n")+L(164,34,164,106,"d lm","")+chrX(164,56,"")+chrX(164,84,"a")
  +`<ellipse class="n" cx="276" cy="70" rx="48" ry="34"/>`+chrV(250,56,1,"")+chrV(302,56,-1,"")+chrV(250,84,1,"a")+chrV(302,84,-1,"a")
  +C(380,70,28,"n")+C(440,70,28,"n")+chrV(378,60,1,"")+chrV(378,82,1,"a")+chrV(442,60,-1,"")+chrV(442,82,-1,"a")
  +T(64,130,"copiés")+T(164,130,"alignés")+T(276,130,"séparés")+T(410,130,"deux cellules"),
  `Les chromosomes, déjà copiés, s'alignent au centre, puis chaque copie part vers un pôle : les deux cellules filles reçoivent le même jeu complet. Deux chromosomes seulement sont dessinés.`],
"dérive génétique": [160,
  cadreD(70)+cadreD(320)+derive(16,302,70)+derive(1600,5,320)
  +T(155,24,"petite population","ta")+T(405,24,"grande population")
  +T(62,44,"100 %","tm","end")+T(62,134,"0","tm","end")+T(240,148,"générations","tm","end")+T(490,148,"générations","tm","end"),
  `Fréquence d'une même variante sans effet, suivie dans plusieurs populations (tirage illustratif). Petite population : le hasard suffit à la fixer ou à l'éliminer. Grande population : elle bouge à peine.`],
"photosynthèse": [140,
  L(176,64,214,72)+L(176,102,214,90)+L(322,72,360,62)+L(322,88,360,100)
  +L(238,12,248,52,"a","a")+L(261,12,261,48,"a","a")+L(284,12,274,52,"a","a")
  +`<path class="n" d="M196 80 Q260 24 324 80 Q260 136 196 80 Z"/>`
  +T(260,84,"chlorophylle","tm")
  +T(170,66,"dioxyde de carbone","","end")+T(170,108,"eau","","end")
  +T(366,62,"sucres","","start")+T(366,106,"oxygène rejeté","","start")+T(300,22,"lumière","ta","start"),
  `Dans la feuille, la chlorophylle capte l'énergie de la lumière, qui sert à fabriquer des sucres à partir de dioxyde de carbone et d'eau. L'oxygène est rejeté.`],
"dogme central de la biologie moléculaire": [130,
  L(120,65,218,65)+L(300,65,398,65)
  +P("M250 82 Q170 112 92 84","d","k")+P("M440 48 Q350 14 274 46","a d","a")
  +L(348,24,360,38,"a w3","")+L(360,24,348,38,"a w3","")
  +box(40,50,80,30,"ADN")+box(220,50,80,30,"ARN")+box(400,50,90,30,"protéine")
  +T(354,14,"jamais","ta")+T(170,120,"possible : certains virus","tm"),
  `L'information va de l'ADN à l'ARN, puis de l'ARN à la protéine. Le retour de l'ARN vers l'ADN existe ; ce qui n'arrive jamais, c'est le retour d'une protéine vers un acide nucléique.`],
"enzymes": [150,
  L(140,95,206,95)+L(315,95,371,95)
  +enz(40)+enz(215)+enz(380)
  +PG("70,34 100,34 85,54","hs")+L(85,58,85,80,"a","a")
  +PG("245,70 275,70 260,90","hs")
  +PG("392,34 407,34 407,54","hs")+PG("443,34 458,34 443,54","hs")
  +T(112,46,"molécule cible","ta","start")
  +T(85,142,"1. elle arrive")+T(260,142,"2. elle s'emboîte")+T(425,142,"3. transformée"),
  `Le site de l'enzyme a une forme qui convient à sa molécule cible. Celle-ci s'y loge, est transformée, puis l'enzyme, intacte, peut recommencer.`],
"succession écologique": [160,
  L(20,118,500,118,"w3","")
  +[55,80,104].map(x=>C(x,112,2,"f")).join("")
  +[170,184,198,212,226].map(x=>L(x,117,x-4,105,"a","")+L(x,117,x+3,103,"a","")).join("")
  +[292,322,350].map(x=>L(x,117,x,108,"","")+C(x,100,9,"n")).join("")+[307,336].map(x=>L(x,117,x-3,107,"lm","")+L(x,117,x+3,106,"lm","")).join("")
  +[412,462].map(x=>L(x,117,x,84,"w3","")+C(x,64,22,"n")).join("")+L(438,117,438,108,"","")+C(438,101,8,"n")
  +T(80,136,"sol nu","tm")+T(198,136,"pionnières","ta")+T(321,136,"broussaille","tm")+T(438,136,"forêt","tm")
  +L(20,150,452,150)+T(500,154,"temps","tm","end"),
  `Sur un sol nu s'installent d'abord des espèces pionnières ; elles modifient le milieu, d'autres les remplacent, et la végétation change ainsi de proche en proche. Une perturbation peut relancer le processus.`],
"espèce clé de voûte": [140,
  L(228,70,290,70)
  +R(40,28,180,84,"n")+ESP.map(([i,j,k])=>esp(40,i,j,k)).join("")+etoile(130,70)
  +R(300,28,180,84,"n")+[0,1,2,3,4].map(i=>[0,1,2].map(j=>esp(300,i,j,"m")).join("")).join("")
  +T(130,18,"avec l'étoile de mer","ta")+T(390,18,"sans elle")
  +T(130,130,"espèces variées","tm")+T(390,130,"les moules occupent tout","tm"),
  `L'expérience de Robert Paine sur une côte rocheuse : l'étoile de mer retirée, les moules (en noir) envahissent l'espace et les autres espèces disparaissent. Dessin schématique.`],
};
