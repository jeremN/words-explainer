import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
const EL=(cx,cy,rx,ry,c="n")=>`<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const ridge=(d,o)=>`<path class="f" opacity="${o}" d="${d} V140 H20 Z"/>`;
const TAU=2*Math.PI;
const w1=x=>10*Math.sin(TAU*x/120),w2=x=>6*Math.sin(TAU*x/50+1),w3=x=>3*Math.sin(TAU*x/22+2);
/* Vague trochoïdale : des points régulièrement espacés au repos se resserrent aux crêtes. */
const TRO=Array.from({length:45},(_,i)=>{const a=40+10*i,t=TAU*(a-120)/160;return [r1(a-20*Math.sin(t)),r1(108-20*Math.cos(t)),Math.cos(t)>0.7];});
let streaks="";for(let i=0;i<8;i++)for(let j=0;j<3;j++){const x=50+38*i+(j*13%20),y=18+24*j+(i*7%10);streaks+=L(x,y,x-4,y+14,"","");}

export default {
"aerial perspective": [150,
  ridge("M20 70 L70 44 L120 62 L180 32 L240 58 L290 40 L340 60",0.14)
  +ridge("M20 92 L60 74 L110 88 L170 62 L230 86 L280 70 L340 84",0.3)
  +ridge("M20 112 L80 92 L130 106 L200 86 L260 108 L310 96 L340 104",0.55)
  +ridge("M20 130 L90 116 L160 128 L230 114 L300 128 L340 122",1)
  +L(350,50,300,50,"a","a")+L(350,124,300,132,"","k")
  +T(356,46,"loin : plus clair,","ta","start")+T(356,62,"moins contrasté","ta","start")+T(356,128,"près : sombre, net","tm","start"),
  `Quatre lignes de crêtes, de la plus proche à la plus lointaine. Chaque plan s'éclaircit et perd du contraste : l'œil en déduit la distance.`],
"god rays / light shafts": [164,
  PG("130,66 160,66 197,140 167,140","as")+PG("230,66 260,66 297,140 267,140","as")+PG("350,66 385,66 422,140 392,140","as")
  +[60,105,150,195,240,285,330,375].map(x=>L(x-25,12,x-4,52,"a","a")).join("")
  +R(40,56,90,10,"f")+R(160,56,70,10,"f")+R(260,56,90,10,"f")+R(385,56,95,10,"f")+L(30,140,490,140,"","")
  +T(436,48,"obstacles","tm")+T(88,112,"ombre","tm")+T(260,158,"faisceaux visibles dans l'air chargé","ta"),
  `La lumière du soleil ne passe qu'entre les obstacles. Dans un air chargé de brume ou de poussière, ces couloirs éclairés deviennent visibles.`],
"volumetric clouds": [162,
  `<path class="n" d="M170 100 C140 100 140 70 170 68 C175 40 225 36 240 56 C260 30 320 34 325 62 C360 60 365 100 330 100 Z"/>`
  +L(40,134,380,45.3,"","k")+L(255,78,432,24,"a d","a")
  +[180,205,230,255,280,305].map(x=>C(x,r1(134-0.261*(x-40)),3.5,"af")).join("")+C(40,134,5,"f")+C(440,20,9,"hs")
  +T(30,154,"caméra","tm","start")+T(440,48,"soleil","tm")+T(250,124,"un échantillon à chaque pas","ta"),
  `Le rayon de vue traverse le nuage pas à pas. À chaque pas, on mesure sa densité (un bruit 3D) et la lumière qui y parvient depuis le soleil.`],
"participating media": [162,
  R(120,20,280,112,"s d lm")
  +L(40,50,220,50,"","")+L(220,50,296,8,"","k")
  +L(40,86,228,86,"","k")+L(232,80,244,92,"","")+L(232,92,244,80,"","")
  +L(204,120,460,120,"a","a")+C(200,120,4,"af")
  +T(236,66,"diffusée","","start")+T(256,90,"absorbée","","start")+T(330,112,"émise","ta")
  +T(260,152,"milieu : brouillard, fumée, eau, nuage","tm"),
  `Trois choses peuvent arriver à la lumière dans un tel milieu : elle y est absorbée, elle y est déviée dans une autre direction, ou le milieu en émet lui-même.`],
"height fog": [156,
  PG("110,130 190,28 270,130","n")+[126,121,115,107,96,81,60].map(y=>L(40,y,280,y,"lm","")).join("")+L(30,130,290,130,"","")
  +AX(360,130,480,20)+P("M"+Array.from({length:56},(_,i)=>{const y=130-2*i;return r1(360+110*Math.exp(-(130-y)/30))+" "+y;}).join(" L"),"a w3","")
  +T(420,148,"densité","tm")+T(352,24,"altitude","tm","end")+T(160,148,"dense en bas, rare en haut","ta"),
  `La densité du brouillard décroît avec l'altitude : les vallées sont noyées, les sommets dégagés. À droite, l'allure de la décroissance (exponentielle dans la version d'Unreal).`],
"rain / rain streaks / splashes": [164,
  streaks+L(30,112,490,112,"","")+L(30,112,280,112,"w3","")
  +[90,150,210].map(x=>P(`M${x-3} 110 L${x-10} 102 M${x} 109 V98 M${x+3} 110 L${x+10} 102`,"","")).join("")
  +EL(380,126,70,12,"n")+EL(380,126,30,5,"s")+EL(380,126,14,2.5,"s")+EL(430,128,10,2,"s")
  +T(360,40,"traits dans l'air","ta","start")+T(150,132,"éclaboussures","ta")+T(150,150,"sol mouillé","ta")+T(380,156,"ondes dans les flaques","ta"),
  `La pluie n'est pas un seul effet mais plusieurs couches superposées : les traits dans l'air, les éclaboussures à l'impact, les ondes dans les flaques et le sol qui se mouille.`],
"fft ocean": [150,
  F(40,220,x=>28-w1(x))+F(40,220,x=>64-w2(x))+F(40,220,x=>96-w3(x))
  +T(26,50,"+")+T(26,84,"+")+T(255,69,"=")+F(290,480,x=>65-w1(x-250)-w2(x-250)-w3(x-250),"a w3")
  +T(130,130,"des vagues simples…","tm")+T(385,130,"additionnées : la mer","ta"),
  `Trois vagues régulières, de longueurs différentes, donnent une surface déjà irrégulière une fois additionnées. L'océan en combine des milliers, tirées d'un spectre mesuré en mer.`],
"foam / whitecaps": [150,
  L(40,30,480,30,"lm","")+Array.from({length:45},(_,i)=>C(40+10*i,30,2,"f")).join("")
  +P("M"+TRO.map(p=>p[0]+" "+p[1]).join(" L"),"","")+TRO.map(([x,y,f])=>C(x,y,f?3:2,f?"af":"f")).join("")
  +T(20,18,"au repos : points réguliers","tm","start")+T(280,72,"points resserrés : écume","ta")+T(200,146,"creux : points écartés","tm"),
  `Le mouvement des vagues déplace les points de la surface à l'horizontale. Là où ils se resserrent, à la crête, la vague se replie : c'est là qu'on place l'écume.`],
"shoreline wetness": [146,
  PG("40,108 150,108 40,128","n")+L(40,80.7,300,80.7,"d lm","")+L(40,128,480,48,"","")+L(150,108,300,80.7,"a w","")
  +T(50,72,"niveau de la dernière vague","tm","start")+T(48,102,"mer","tm","start")
  +T(290,134,"sable mouillé : sombre et luisant","ta")+T(480,34,"sable sec","tm","end"),
  `Une plage vue en coupe. La vague est montée plus haut que le niveau actuel de l'eau ; entre les deux, le sable reste mouillé un moment.`],
"underwater scattering / absorption": [160,
  AX(60,130,480,20)
  +F(60,478,x=>130-105*Math.exp(-(x-60)/320),"w3")+F(60,478,x=>130-105*Math.exp(-(x-60)/140))+F(60,478,x=>130-105*Math.exp(-(x-60)/50),"a w3")
  +T(140,98,"rouge","ta","start")+T(226,88,"vert","","start")+T(336,72,"bleu","","start")
  +T(68,20,"lumière restante","tm","start")+T(480,150,"distance parcourue dans l'eau →","tm","end"),
  `Le rouge s'éteint en premier, le vert tient plus longtemps, le bleu va le plus loin : avec la distance, tout vire au bleu-vert avant de disparaître. Allure illustrative.`],

"flow maps": [164,
  (()=>{const cx=250,cy=80,Rr=28;let a="";
  for(let y=44;y<=116;y+=24)for(let x=50;x<=470;x+=42){const dx=x-cx,dy=y-cy,r2=dx*dx+dy*dy;if(r2<(Rr+12)**2)continue;
    const u=1-Rr*Rr*(dx*dx-dy*dy)/(r2*r2),v=-2*Rr*Rr*dx*dy/(r2*r2);
    a+=L(r1(x-13*u),r1(y-13*v),r1(x+13*u),r1(y+13*v),"a","a");}
  return L(20,26,500,26,"w3","")+L(20,134,500,134,"w3","")+a+C(cx,cy,Rr,"n")+T(cx,cy+4,"rocher")
  +T(20,16,"rive","tm","start")+T(500,154,"chaque flèche : un pixel de la flow map","ta","end");})(),
  `Une rivière vue de dessus. La flow map donne en chaque point la direction et la vitesse du courant : l'eau s'écarte devant le rocher, accélère sur ses côtés et se referme derrière. Champ illustratif.`],
"screen-space fluid rendering": [160,
  (()=>{const cs=[[50,92],[78,84],[104,94],[132,80],[160,90],[188,96],[214,86]],rr=18;
  const env=x=>Math.min(...cs.filter(([c])=>Math.abs(x-c)<rr).map(([c,y])=>y-Math.sqrt(rr*rr-(x-c)*(x-c))));
  const sm=x=>{let s=0,n=0;for(let t=-22;t<=22;t+=2){const xx=Math.min(230,Math.max(34,x+t));s+=env(xx);n++;}return s/n;};
  const circ=(ox,c)=>cs.map(([x,y])=>C(ox+x,y,rr,c)).join("");
  return circ(0,"n")+F(34,230,env,"w3")+circ(250,"s lm")+`<g transform="translate(250 0)">${F(34,230,sm,"a w3")}</g>`
  +L(238,88,276,88,"","k")
  +T(260,26,"vu depuis la caméra, placée au-dessus","tm")
  +T(132,138,"profondeur brute","tm")+T(382,138,"profondeur lissée","ta");})(),
  `À gauche, la profondeur des particules dessinées comme des sphères : on voit des billes. À droite, la même profondeur après lissage : les bosses se fondent en une surface continue, qu'on éclaire ensuite comme de l'eau.`],
};
