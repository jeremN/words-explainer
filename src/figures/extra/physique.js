import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Trace y=f(x) de x0 à x1 par petits segments. */
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
const K=2*Math.PI/50;
/* Deuxième série. */
const dotsAt=(pts,c="f",r=4)=>pts.map(([x,y])=>C(x,y,r,c)).join("");
const ENT_G=[[52,36],[70,48],[95,34],[108,52],[60,64],[84,62],[104,76],[50,86],[72,92],[94,94],[110,96],[78,78]];
const ENT_D=[[334,38],[372,34],[420,44],[466,36],[350,62],[396,66],[440,70],[470,88],[336,92],[378,94],[412,90],[452,56]];
const corde=(y,n)=>F(60,300,x=>y-16*Math.sin(n*Math.PI*(x-60)/240),"w3",1)+F(60,300,x=>y+16*Math.sin(n*Math.PI*(x-60)/240),"d lm",1)
  +C(60,y,3,"f")+C(300,y,3,"f")+L(316,y,344,y);
/* Impacts sur l'écran : tirage pseudo-aléatoire figé, densité en franges. */
const YOUNG=(()=>{let s=42;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const o=[];
  while(o.length<210){const x=334+152*rnd(),y=28+88*rnd(),u=y-72;
    if(rnd()<Math.pow(Math.cos(Math.PI*u/22),4)*Math.exp(-u*u/2600))o.push([r1(x),r1(y)]);}
  return o;})();
const fente=(ox,g,sp)=>L(ox,80,ox+58,80)+L(ox+70,22,ox+70,80-g,"w3","")+L(ox+70,80+g,ox+70,138,"w3","")
  +PG(`${ox+70},${80-g+1} ${ox+200},${80-sp} ${ox+200},${80+sp} ${ox+70},${80+g-1}`,"hs");
const bobine=(ox,bouge)=>R(ox,40,56,24,"n")+T(ox+14,56,"N")+T(ox+42,56,"S")
  +P(`M${ox+100} 72 V108 H${ox+118}`,"","")+P(`M${ox+160} 72 V108 H${ox+142}`,"","")
  +[0,1,2,3,4,5].map(i=>`<ellipse class="s" cx="${ox+100+12*i}" cy="52" rx="5" ry="20"/>`).join("")
  +C(ox+130,108,12,"n")+(bouge?L(ox+130,116,ox+138,100,"a w3",""):L(ox+130,116,ox+130,99,"",""))
  +(bouge?L(ox+4,26,ox+60,26,"a w3","a"):"");
export default {
"demi-vie": [166,
  AX(60,140,480,14)
  +[[1,80,"1/2"],[2,110,"1/4"],[3,125,"1/8"]].map(([t,y,w],i)=>L(60,y,60+100*t,y,i?"d lm":"d a","")+L(60+100*t,y,60+100*t,140,i?"d lm":"d a","")
    +T(52,y+4,w,i?"tm":"ta","end")+T(60+100*t,156,String(t),i?"tm":"ta")).join("")
  +F(60,470,x=>140-120*Math.pow(0.5,(x-60)/100),"w3")
  +C(160,80,4,"af")+C(260,110,3,"f")+C(360,125,3,"f")
  +T(52,24,"tout","tm","end")+T(84,24,"noyaux restants","tm","start")+T(480,156,"demi-vies","tm","end"),
  `À chaque demi-vie écoulée, la moitié des noyaux encore présents s'est désintégrée : il en reste la moitié, puis un quart, puis un huitième.`],
"effet tunnel": [150,
  R(230,24,40,100,"n")
  +L(30,74,490,74,"d lm","")
  +F(30,230,x=>74-22*Math.cos(K*(x-230)))
  +F(230,270,x=>74-22*Math.exp(-(x-230)/27))
  +F(270,490,x=>74-5*Math.cos(K*(x-270)),"a")
  +T(250,16,"barrière","tm")+T(130,122,"onde incidente","tm")+T(380,104,"part transmise","ta")+T(250,142,"atténuation","tm"),
  `L'onde de la particule ne s'arrête pas net à la barrière : elle s'y atténue, et il en reste une petite part de l'autre côté.`],
"interférence": [164,
  [0,1].map(i=>{const ox=40+260*i,s=i?-1:1;
    return F(ox,ox+180,x=>30-10*Math.sin(K*(x-ox)))+F(ox,ox+180,x=>62-10*s*Math.sin(K*(x-ox)))
      +L(ox,84,ox+180,84,"lm","")+F(ox,ox+180,x=>112-10*(1+s)*Math.sin(K*(x-ox)),"a w3");}).join("")
  +T(28,66,"+","tm")+T(288,66,"+","tm")
  +T(130,152,"crête sur crête : renforcée","ta")+T(390,152,"crête sur creux : annulée","ta"),
  `Les amplitudes s'additionnent point par point. À gauche, les crêtes coïncident et l'onde résultante est renforcée. À droite, crête contre creux, elle s'annule.`],
"effet doppler": [154,
  [1,2,3,4].map(i=>C(260-6*i,66,13*i,"s")).join("")+C(260,66,4,"af")
  +L(225,132,295,132,"a","a")+T(260,148,"la source avance","ta")
  +T(100,62,"fronts espacés","tm")+T(100,78,"fréquence baisse","tm")
  +T(405,62,"fronts serrés","tm")+T(405,78,"fréquence monte","tm"),
  `La source émet toujours la même fréquence, mais elle rattrape ses propres fronts d'onde : serrés devant elle, espacés derrière.`],
"résonance": [164,
  AX(60,128,480,14)
  +L(270,128,270,30,"d a","")
  +F(64,476,x=>122-92/(1+Math.pow((x-270)/26,2)),"w3")
  +T(72,24,"amplitude","tm","start")+T(270,144,"fréquence propre","ta")+T(480,158,"fréquence d'excitation","tm","end"),
  `L'amplitude de la réponse culmine quand on excite le système à sa fréquence propre. Loin d'elle, il réagit à peine.`],
"théorie des cordes": [150,
  corde(30,1)+corde(76,2)+corde(122,3)
  +T(352,34,"une particule","","start")+T(352,80,"une autre","","start")+T(352,126,"une autre encore","","start"),
  `Image de principe : une même corde peut vibrer de plusieurs façons, et à chaque mode de vibration correspondrait une particule différente. Aucune expérience n'a confirmé cette théorie.`],
"entropie": [136,
  R(40,24,160,80,"n")+L(120,24,120,104,"d lm","")+R(320,24,160,80,"n")+L(400,24,400,104,"d lm","")
  +dotsAt(ENT_G)+dotsAt(ENT_D)
  +L(214,64,306,64,"a w3","a")+T(260,52,"spontané","ta")
  +T(120,124,"peu d'arrangements","tm")+T(400,124,"beaucoup d'arrangements","tm"),
  `Les mêmes particules dans la même boîte : il existe bien plus de façons de les répartir partout que de les tasser d'un côté. Un système isolé va vers l'état qui compte le plus d'arrangements.`],
"inertie": [140,
  T(300,16,"positions à intervalles de temps égaux","tm")
  +T(20,46,"sans force","","start")+[130,200,270,340].map(x=>C(x,42,7,"s")).join("")+C(410,42,7,"af")+L(420,42,486,42,"a w3","a")
  +T(300,68,"écarts égaux : vitesse constante","ta")
  +T(20,104,"frottement","","start")+L(110,108,490,108,"lm","")+[130,200,256,298,326].map(x=>C(x,100,7,"s")).join("")+C(346,100,7,"f")
  +T(300,128,"écarts qui se resserrent : arrêt","tm"),
  `Sans force, un corps lancé continue tout droit à vitesse constante. S'il finit par s'arrêter dans la vie courante, c'est qu'une force, le frottement, le freine.`],
"conservation de l'énergie": [160,
  P("M73.4 80.3 A100 100 0 0 0 226.6 80.3","d lm","")
  +L(150,16,73.4,80.3,"lm","")+L(150,16,226.6,80.3,"lm","")+L(150,16,150,116,"","")
  +C(150,16,3,"f")+C(73.4,80.3,9,"n")+C(226.6,80.3,9,"n")+C(150,116,9,"af")
  +T(58,84,"haut","tm","end")+T(150,142,"bas : vitesse maximale","tm")
  +L(300,30,490,30,"a d","")+T(395,20,"total constant","ta")
  +R(315,30,36,80,"n")+R(377,30,36,40,"n")+R(377,70,36,40,"hs")+R(439,30,36,80,"hs")
  +T(333,126,"haut","tm")+T(395,126,"milieu","tm")+T(457,126,"bas","tm")
  +R(300,140,10,10,"n")+T(316,150,"hauteur","tm","start")+R(396,140,10,10,"hs")+T(412,150,"vitesse","ta","start"),
  `Un pendule sans frottement : en haut, toute l'énergie tient à la hauteur ; en bas, elle est passée dans la vitesse. La somme des deux ne change pas.`],
"dilatation du temps": [134,
  T(325,16,"même durée pour l'observateur","tm")
  +L(170,24,170,112,"d lm","")+L(470,24,470,112,"d lm","")
  +T(20,50,"horloge au repos","","start")+L(170,46,470,46,"","")+[0,1,2,3,4,5,6].map(i=>L(170+50*i,38,170+50*i,54,"w3","")).join("")
  +T(20,94,"horloge rapide","ta","start")+L(170,90,470,90,"a","")+[0,1,2,3,4].map(i=>L(170+75*i,82,170+75*i,98,"a w3","")).join("")
  +T(320,124,"moins de battements","ta"),
  `Pour l'observateur, l'horloge en mouvement rapide bat plus lentement que la sienne : sur la même durée, elle marque moins de battements. Écart très exagéré.`],
"principe d'incertitude": [160,
  fente(40,20,24)+fente(290,4,52)
  +T(140,154,"fente large : faisceau étroit","tm")+T(390,154,"fente étroite : il s'élargit","ta"),
  `Une fente plus étroite fixe mieux la position de la particule à la traversée. La direction de son mouvement en devient plus dispersée, et le faisceau s'élargit.`],
"dualité onde-corpuscule": [154,
  [58,82].map(y=>[18,36,54].map(r=>P(`M150 ${y-r} A${r} ${r} 0 0 1 150 ${y+r}`,"lm","")).join("")).join("")
  +L(60,70,140,70)+C(50,70,5,"f")
  +L(150,8,150,54,"w3","")+L(150,62,150,78,"w3","")+L(150,86,150,132,"w3","")
  +R(330,24,160,96,"n")+dotsAt(YOUNG,"af",1.6)
  +T(50,94,"source","tm")+T(100,60,"électrons","tm")+T(150,148,"deux fentes","tm")
  +T(410,16,"franges","ta")+T(410,140,"impacts, un par un","tm"),
  `Chaque électron arrive en un point précis de l'écran, comme un grain. Mais, impact après impact, les points se rangent en franges d'interférence, signature d'une onde. Tirage illustratif.`],
"gravité comme courbure de l'espace-temps": [160,
  L(40,94,474,27,"d lm","")
  +P("M480 94 Q260 60 40 94","a w3","")
  +C(260,122,24,"n")+T(260,126,"Soleil")
  +C(40,94,4,"f")+C(480,94,4,"f")+C(480,26,4,"s")
  +T(22,116,"Terre","tm","start")+T(480,116,"étoile","tm","end")+T(468,14,"position apparente","tm","end")
  +T(130,108,"lumière déviée","ta"),
  `La masse du Soleil courbe l'espace-temps autour de lui : la lumière d'une étoile qui passe à proximité est déviée, et l'étoile paraît décalée dans le ciel. Déviation très exagérée.`],
"action et réaction": [124,
  R(190,38,70,54,"n")+R(260,38,70,54,"n")+T(225,56,"A")+T(295,56,"B")
  +L(225,76,134,76,"a w3","a")+L(295,76,386,76,"a w3","a")
  +T(150,28,"force de B sur A","ta")+T(370,28,"force de A sur B","ta")
  +T(260,114,"même intensité, sens opposés, en même temps","tm"),
  `Les deux forces naissent ensemble et s'exercent sur deux objets différents : A pousse B, B pousse A tout autant. Elles ne s'annulent donc pas.`],
"conservation de la quantité de mouvement": [130,
  T(20,48,"avant","","start")+T(20,104,"après","","start")
  +C(140,44,13,"n")+T(140,48,"A")+L(155,44,226,44,"a w3","a")+T(190,26,"vitesse v","ta")
  +C(300,44,13,"n")+T(300,48,"B")+T(322,48,"à l'arrêt","tm","start")
  +C(274,100,13,"n")+T(274,104,"A")+T(252,104,"à l'arrêt","tm","end")
  +C(300,100,13,"n")+T(300,104,"B")+L(315,100,386,100,"a w3","a")+T(350,82,"vitesse v","ta"),
  `Cas idéal de deux boules de même masse, choc de plein fouet : la première s'arrête, la seconde repart avec la vitesse de la première. La quantité de mouvement totale est la même avant et après.`],
"induction électromagnétique": [150,
  bobine(40,false)+bobine(290,true)
  +T(125,142,"aimant immobile : rien","tm")+T(375,142,"aimant qui bouge : courant","ta"),
  `Ce n'est pas la présence de l'aimant qui fait naître le courant dans la bobine, mais la variation du champ magnétique qui la traverse.`],
};
