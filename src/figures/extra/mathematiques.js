import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Courbe de von Koch : points de la ligne brisée après n applications de la règle. */
const koch=(a,b,n)=>{
  if(!n) return [a,b];
  const dx=(b[0]-a[0])/3, dy=(b[1]-a[1])/3, p=[a[0]+dx,a[1]+dy], q=[a[0]+2*dx,a[1]+2*dy];
  const s=[p[0]+dx/2+dy*Math.sqrt(3)/2, p[1]+dy/2-dx*Math.sqrt(3)/2];
  return [[a,p],[p,s],[s,q],[q,b]].flatMap(([u,v],i)=>koch(u,v,n-1).slice(i?1:0));
};
const kd=(x,y,w,n,from=0,to=1)=>{const p=koch([x,y],[x+w,y],n), k=p.length-1;
  return "M"+p.slice(Math.round(from*k),Math.round(to*k)+1).map(([u,v])=>r1(u)+" "+r1(v)).join(" L");};
const expo="M"+Array.from({length:25},(_,i)=>r1(60+9*i)+" "+r1(130-1.6*2**(i/4))).join(" L");
/* --- deuxième passe : aides --- */
/* suite logistique x → 4x(1−x), deux départs écartés d'un millième */
const logi=x0=>{let x=x0,d="";for(let i=0;i<=24;i++){d+=(d?" L":"M")+(50+18*i)+" "+r1(130-100*x);x=4*x*(1-x);}return d;};
const PRIMES=[2,3,5,7,11,13,17,19,23,29,31];
/* --- fin aides 2 --- */
export default {
"limite":[122,
  R(40,40,200,32,"n")+R(240,40,100,32,"n")+R(340,40,50,32,"n")+R(390,40,25,32,"n")+R(415,40,12.5,32,"n")+R(427.5,40,6.25,32,"n")+R(433.75,40,3.1,32,"n")
  +T(140,61,"1/2")+T(290,61,"1/4")+T(365,61,"1/8")+L(440,22,440,90,"a d","")
  +T(40,90,"0","tm")+T(440,106,"limite : 1","ta")+T(402,28,"1/16 …","tm")+T(200,106,"chaque terme réduit l'écart de moitié","tm"),
  `La somme 1/2 + 1/4 + 1/8 + … remplit la barre sans jamais la dépasser : elle s'approche de 1 d'aussi près qu'on veut.`],
"raisonnement par récurrence":[132,
  L(84,52,116,52)+L(136,52,176,52)+L(196,52,226,52)+L(274,52,306,52)+L(326,52,366,52,"a","a")+L(386,52,416,52)
  +`<rect class="hs" x="60" y="40" width="12" height="52" transform="rotate(24 72 92)"/>`
  +[120,180,310,370].map(x=>R(x,40,12,52,"n")).join("")+L(40,92,480,92,"","")
  +T(250,70,"…")+T(440,70,"…")
  +T(72,110,"1")+T(126,110,"2")+T(186,110,"3")+T(316,110,"n")+T(376,110,"n+1")
  +T(80,24,"vrai au départ","ta")+T(346,24,"si vrai pour n, vrai pour n+1","ta"),
  `Deux étapes suffisent : le premier domino tombe, et tout domino qui tombe renverse le suivant. Tous tombent donc.`],
"corrélation et causalité":[140,
  L(226,46,120,88,"a","a")+L(294,46,400,88,"a","a")+L(180,106,340,106,"d","")
  +box(190,14,140,32,"chaleur","a")+box(20,90,160,32,"ventes de glaces")+box(340,90,160,32,"noyades")
  +T(160,62,"cause","ta","end")+T(360,62,"cause","ta","start")+T(260,98,"varient ensemble","tm")+T(260,126,"sans lien de cause","tm"),
  `Glaces et noyades augmentent ensemble, mais aucune ne cause l'autre : un troisième facteur, la chaleur, agit sur les deux.`],
"croissance exponentielle":[160,
  AX(60,130,300,20)+L(60,130,276,82,"d","")+P(expo,"a w3","")
  +[0,1,2,3,4,5,6].map(k=>C(60+36*k,r1(130-1.6*2**k),3,"af")+L(60+36*k,130,60+36*k,134,"","")).join("")
  +T(300,148,"temps","tm","end")+T(20,16,"taille","tm","start")
  +T(320,40,"×2 à chaque étape","ta","start")+T(320,86,"+ autant à chaque étape","tm","start"),
  `Longtemps la courbe qui double à chaque étape semble plate, puis elle s'envole ; la droite, elle, ajoute toujours la même quantité. Valeurs illustratives.`],
"théorème de pythagore":[168,
  R(118,62,42,42,"n")+R(160,104,56,56,"n")+PG("160,62 216,104 258,48 202,6","hs")+PG("160,62 160,104 216,104","n")+P("M160 96 H168 V104","","")
  +T(139,87,"9")+T(188,136,"16")+T(209,59,"25","ta")
  +T(300,60,"côtés 3, 4 et 5","tm","start")+T(300,88,"3² + 4² = 5²","","start")+T(300,110,"9 + 16 = 25","ta","start"),
  `Le carré construit sur l'hypoténuse a la même aire que les deux autres carrés réunis.`],
"fractale":[140,
  P(kd(30,84,140,1),"","")+P(kd(190,84,140,2),"","")+P(kd(350,84,140,3),"","")+P(kd(350,84,140,3,0,0.25),"a","")
  +T(100,106,"étape 1","tm")+T(260,106,"étape 2","tm")+T(420,106,"étape 3","tm")
  +T(260,22,"même règle répétée : une pointe sur chaque segment","tm")+T(382,130,"un morceau ressemble au tout","ta"),
  `La courbe de von Koch : à chaque étape, chaque segment reçoit une pointe. Le premier tiers de la courbe reproduit en petit l'étape précédente tout entière.`],
/* --- deuxième passe --- */
"infini dénombrable":[128,
  T(20,44,"entiers","","start")+T(20,100,"pairs","","start")
  +[1,2,3,4,5,6].map((n,i)=>L(130+56*i,52,130+56*i,78,"a","a")+T(130+56*i,44,n)+T(130+56*i,100,2*n,"ta")).join("")
  +T(466,44,"…")+T(466,100,"…","ta")+T(260,122,"le numéro n désigne le pair 2n","tm"),
  `Chaque entier pair reçoit un numéro, et aucun n'est oublié : les pairs sont dénombrables, alors qu'ils ne forment qu'une partie des entiers.`],
"biais du survivant":[154,
  [0,1,2,3].flatMap(i=>[0,1,2].map(j=>C(50+30*i,56+28*j,6,"n"))).join("")
  +L(160,84,218,84)+L(230,30,230,138,"w3","")+L(238,78,296,58,"a","a")+L(238,90,296,112,"d","")
  +R(300,36,200,40,"hs",4)+[0,1,2].map(i=>C(322+24*i,56,6,"af")).join("")+T(444,60,"observés","ta")
  +R(300,94,200,40,"s d lm",4)+[0,1,2,3,4,5,6,7,8].map(i=>C(318+20.5*i,114,6,"s d lm")).join("")
  +T(95,26,"tous les cas","tm")+T(230,20,"sélection")+T(400,150,"éliminés : aucune trace","tm"),
  `Douze cas au départ, trois franchissent la sélection (nombres d'exemple). Conclure à partir de ces trois seuls, c'est oublier les neuf qui n'ont laissé aucune trace.`],
"nombres premiers":[122,
  Array.from({length:30},(_,i)=>{const n=i+2,x=35+30*(i%15),y=14+34*Math.floor(i/15),p=PRIMES.includes(n);
    return R(x,y,26,26,p?"hs":"n")+T(x+13,y+18,n,p?"ta":"tm");}).join("")
  +T(260,106,"exemple : 60 = 2 × 2 × 3 × 5, et d'aucune autre façon","tm"),
  `Les entiers de 2 à 31, les nombres premiers en orange : ils apparaissent sans motif régulier. Tout autre entier se décompose d'une seule façon en produit de premiers.`],
"théorie du chaos":[160,
  AX(50,134,494,22)+P(logi(0.301),"a","")+P(logi(0.3),"","")
  +T(50,14,"départs presque égaux","tm","start")+T(500,14,"évolutions sans rapport","ta","end")
  +T(494,152,"temps","tm","end"),
  `La même loi déterministe (la suite logistique x → 4x(1 − x)) appliquée à deux départs écartés d'un millième : les deux courbes se confondent d'abord, puis n'ont plus rien de commun.`],
};
