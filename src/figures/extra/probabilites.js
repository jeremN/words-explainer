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
/* --- deuxième passe : aides --- */
/* barres d'une loi discrète : probabilités ps, base (x0, y0), échelle 200 px pour 1 */
const bars=(x0,ps)=>L(x0-6,112,x0+130,112,"","")+ps.map((p,i)=>R(x0+18*i,r1(112-200*p),14,r1(200*p),"n")).join("");
const BIN6=[1,6,15,20,15,6,1].map(v=>v/64);
const POI2=[0,1,2,3,4,5,6].map(k=>Math.exp(-2)*2**k/[1,1,2,6,24,120,720][k]);
/* coupe de la fonction de Wigner de l'état à un photon : W(x) ∝ (2x² − 1)·exp(−x²) */
const wig=x=>75-42*(2*((x-260)/62)**2-1)*Math.exp(-(((x-260)/62)**2));
const wneg=(()=>{let p="";for(let x=217;x<=303;x+=2)p+=x+","+r1(Math.max(75,wig(x)))+" ";return p.trim();})();
const REG=[[32,66,1],[60,74,0],[78,52,0],[94,102,0],[112,90,0],[140,108,1]];
/* --- fin aides 2 --- */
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
/* --- deuxième passe --- */
"règles de calcul des probabilités":[140,
  [1,2,3,4,5,6].map((n,i)=>R(20+34*i,44,30,30,n>4?"hs":"n",4)+T(35+34*i,64,n,n>4?"ta":"")).join("")
  +T(20,30,"5 ou 6 : 1/6 + 1/6","ta","start")+T(20,130,"un dé : six issues, total 1","tm","start")
  +Array.from({length:36},(_,k)=>R(404+16*(k%6),14+16*Math.floor(k/6),16,16,k===35?"af":"n")).join("")
  +T(392,30,"36 couples","tm","end")+T(392,46,"possibles","tm","end")
  +T(500,130,"double six : 1/6 × 1/6 = 1/36","ta","end"),
  `À gauche, deux issues incompatibles : leurs probabilités s'additionnent. À droite, deux dés indépendants : elles se multiplient, et le double six n'est qu'une case sur trente-six.`],
"dénombrement":[170,
  C(50,94,4,"f")
  +["A","B","C"].map((a,i)=>{const y=46+48*i, rest=["A","B","C"].filter(c=>c!==a);
    return L(54,94,136,y,"","")+rest.map((b,j)=>{const y2=y-12+24*j, c=rest[1-j];
      return L(164,y,236,y2,"","")+L(264,y2,336,y2,"","")+box(238,y2-10,24,20,b)+box(338,y2-10,24,20,c);}).join("")+box(138,y-10,24,20,a);}).join("")
  +T(150,14,"3 choix","tm")+T(250,14,"2 choix","tm")+T(350,14,"1 choix","tm")
  +T(500,90,"3 × 2 × 1","ta","end")+T(500,106,"= 6 ordres","ta","end"),
  `Ranger trois objets A, B et C : on multiplie le nombre de choix restants à chaque étape. Si l'ordre ne comptait pas, ces six rangements n'en feraient qu'un.`],
"variable aléatoire":[146,
  L(92,35,378,35,"a","a")+L(92,63,378,78,"a","a")+L(92,91,378,82,"a","a")+L(92,123,378,123,"a","a")
  +box(20,24,70,22,"1 et 1")+box(20,52,70,22,"2 et 5")+box(20,80,70,22,"3 et 4")+box(20,112,70,22,"6 et 6")
  +box(380,24,60,22,"2","a")+box(380,69,60,22,"7","a")+box(380,112,60,22,"12","a")
  +T(20,14,"issues : deux dés","tm","start")+T(500,14,"valeur : la somme","ta","end"),
  `La variable aléatoire « somme de deux dés » associe un nombre à chaque issue. Plusieurs issues peuvent donner la même valeur. Quatre issues montrées sur trente-six.`],
"espérance":[150,
  L(90,100,460,100,"","")+[1,2,3,4,5,6].map(n=>R(50+60*n,60,30,40,"n")+T(65+60*n,116,n)).join("")
  +PG("275,102 263,126 287,126")+T(298,140,"espérance : 3,5","ta","start")
  +T(260,48,"probabilité 1/6 chacune","tm"),
  `Les six faces d'un dé, de même probabilité. L'espérance est le point d'équilibre de la distribution : 3,5, une valeur que le dé ne donne jamais.`],
"loi de probabilité":[150,
  bars(34,[1,1,1,1,1,1].map(v=>v/6))+bars(198,BIN6)+bars(362,POI2)
  +T(88,18,"uniforme")+T(261,18,"binomiale")+T(425,18,"Poisson")
  +T(88,132,"un dé","tm")+T(261,132,"nombre de succès","tm")+T(425,132,"événements rares","tm"),
  `Trois lois courantes : chaque barre donne la probabilité d'une valeur. Paramètres d'exemple : binomiale à 6 essais équilibrés, loi de Poisson de moyenne 2.`],
"régression vers la moyenne":[160,
  L(110,86,410,86,"d lm","")+REG.map(([a,b,e])=>L(160,a,360,b,e?"a":"lm","")).join("")
  +REG.map(([a,b,e])=>C(160,a,4,e?"af":"f")+C(360,b,4,e?"af":"f")).join("")
  +T(160,14,"1re mesure","tm")+T(360,14,"2e mesure","tm")+T(20,90,"moyenne","tm","start")
  +T(148,36,"très haut","ta","end")+T(148,144,"très bas","ta","end")
  +T(372,70,"moins haut","ta","start")+T(372,112,"moins bas","ta","start"),
  `Valeurs illustratives. Les deux mesures extrêmes (en orange) sont suivies de mesures plus proches de la moyenne : la part de chance qui les avait poussées si loin ne s'est pas répétée.`],
"probabilité négative":[150,
  PG(wneg,"as")+L(40,75,480,75,"","")+P(curve(70,450,wig,2),"a w3","")
  +T(34,79,"0","tm","end")+T(20,18,"quasi-probabilité","tm","start")
  +T(260,138,"zone négative","ta")+T(480,64,"position","tm","end"),
  `Allure d'une coupe de la fonction de Wigner d'un état à un photon : elle plonge sous zéro au centre. Ce n'est pas une probabilité observable, seulement un intermédiaire de calcul.`],
};
