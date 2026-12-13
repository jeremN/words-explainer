import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Trace y=f(x) de x0 à x1 par petits segments. */
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
const K=2*Math.PI/50;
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
};
