import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const curve=(x0,x1,f,step=4)=>{let d="";for(let x=x0;x<=x1;x+=step)d+=(d?" L":"M")+x+" "+r1(f(x));return d;};
const bell=(cx,s,h,y0)=>x=>y0-h*Math.exp(-((x-cx)**2)/(2*s*s));
/* Queues épaisses : densités d'une loi normale et d'une loi de Cauchy, même échelle (40 px par unité). */
const norm=x=>120-220*0.3989*Math.exp(-(((x-260)/40)**2)/2);
const fat=x=>120-220/(Math.PI*(1+((x-260)/40)**2));
const tail=(x0,x1)=>{let p=x0+",120";for(let x=x0;x<=x1;x+=4)p+=" "+x+","+r1(fat(x));return p+" "+x1+",120";};
/* Loi des grands nombres : moyenne courante de 200 lancers de dé simulés (générateur à graine fixe). */
const run=(()=>{let s=1,sum=0,d="";for(let n=1;n<=200;n++){s=(s*1103515245+12345)%2147483648;sum+=1+Math.floor(s/2147483648*6);d+=(d?" L":"M")+r1(60+2.1*n)+" "+r1(72-(sum/n-3.5)*30);}return d;})();
const fx=x=>135-110*((x-60)/220)**2;
export default {
"probabilité conditionnelle":[136,
  R(40,34,260,80,"n")+R(250,54,80,40,"hs")
  +T(145,78,"fièvre")+T(290,78,"grippe","ta")
  +T(350,50,"sachant grippe :","ta","start")+T(350,66,"fièvre fréquente","ta","start")
  +T(350,94,"sachant fièvre :","tm","start")+T(350,110,"grippe rare","tm","start"),
  `Savoir restreint les cas possibles, et le sens compte : presque toute la zone grippe est dans la fièvre, mais la grippe n'occupe qu'un coin de la fièvre. Proportions illustratives.`],
"théorème de bayes":[156,
  L(140,64,188,38)+L(140,80,188,108)+L(300,35,348,35)+L(300,111,348,111)
  +box(20,56,120,32,"1000 personnes")+box(190,20,110,30,"10 malades")+box(350,20,150,30,"9 tests positifs","a")
  +box(190,96,110,30,"990 sains")+box(350,96,150,30,"50 tests positifs")
  +T(425,68,"fausses alertes","tm")+L(425,74,425,94,"lm","")
  +T(260,148,"positif : 9 vrais malades sur 59","ta"),
  `Quand la maladie est rare, les fausses alertes des bien portants dépassent les vrais positifs. Valeurs illustratives : 1 % de malades, 90 % détectés, 5 % de faux positifs.`],
"loi normale et théorème central limite":[132,
  [0,1,2,3,4,5].map(i=>R(41+18*i,70,16,30,"n")).join("")
  +[1,2,3,4,5,6,5,4,3,2,1].map((k,i)=>R(195+12*i,100-5*k,10,5*k,"n")).join("")
  +P(curve(370,490,bell(430,20,62,100)),"a w3","")
  +L(30,100,160,100,"","")+L(185,100,335,100,"","")+L(365,100,495,100,"","")
  +T(95,118,"1 dé")+T(260,118,"somme de 2 dés")+T(430,118,"beaucoup de dés","ta")
  +L(165,70,180,70)+L(340,70,358,70)+T(260,20,"loi de la somme","tm"),
  `Un seul dé donne une loi plate. En additionnant de plus en plus de dés, la loi de la somme prend la forme d'une cloche.`],
"loi des grands nombres":[156,
  AX(60,126,490,20)+L(60,72,490,72,"a d","")+P(run,"","")
  +T(20,14,"moyenne","tm","start")+T(490,144,"nombre de lancers","tm","end")+T(54,76,"3,5","ta","end")+T(486,60,"espérance","ta","end"),
  `Moyenne courante de 200 lancers de dé simulés : très agitée au début, elle se resserre autour de l'espérance, 3,5.`],
"queues épaisses":[142,
  PG(tail(20,180),"as")+PG(tail(340,500),"as")+L(20,120,500,120,"","")
  +P(curve(20,500,norm),"d","")+P(curve(20,500,fat),"a w3","")
  +T(196,36,"loi normale","tm","end")+T(20,96,"queue épaisse","ta","start")
  +T(500,80,"extrêmes","ta","end")+T(500,96,"plus probables","ta","end"),
  `Loin du centre, la courbe en cloche tombe presque à zéro, alors que la loi à queues épaisses garde une probabilité visible pour les valeurs extrêmes.`],
"convexité":[160,
  AX(60,135,310,15)+L(280,25,280,135,"lm d","")+L(175,79.9,175,135,"lm d","")
  +L(181,79.9,332,79.9,"lm d","")+L(181,105,332,105,"lm d","")
  +P(curve(60,286,fx,2),"","")+L(70,134.8,280,25,"d","")+L(175,79.9,175,105,"a w3","")
  +C(70,134.8,3,"f")+C(280,25,3,"f")+C(175,105,4,"f")+C(175,79.9,4,"af")
  +T(70,152,"a")+T(280,152,"b")+T(175,152,"moyenne","tm")+T(350,152,"entrée","tm","end")+T(20,14,"résultat","tm","start")
  +T(338,84,"moyenne des résultats","ta","start")+T(338,109,"résultat de la moyenne","tm","start"),
  `Sur une courbe tournée vers le haut, la moyenne des résultats de a et de b dépasse le résultat de leur moyenne : c'est l'inégalité de Jensen.`],
};
