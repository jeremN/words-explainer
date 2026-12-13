import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const yv=v=>+(135-v*110/4500).toFixed(1);
const comp="M"+Array.from({length:31},(_,t)=>`${80+11*t} ${yv(1000*1.05**t)}`).join(" L");
const ring=(cx,cy,n,r,a)=>{const p=Array.from({length:n},(_,i)=>[+(cx+r*Math.cos(2*Math.PI*i/n-Math.PI/2)).toFixed(1),+(cy+r*Math.sin(2*Math.PI*i/n-Math.PI/2)).toFixed(1)]);
  return p.map(([x,y],i)=>p.slice(i+1).map(([u,v])=>L(x,y,u,v,a?"a":"","")).join("")).join("")+p.map(([x,y])=>C(x,y,6,a?"af":"f")).join("");};
const RP=[[100,120],[180,80],[260,54],[340,38],[420,28]];
const elas=(ox,x1,y1,x2,y2)=>{const q=y=>+(x1+(y-y1)*(x2-x1)/(y2-y1)).toFixed(1);
  return AX(ox,125,ox+170,25)+[90,50].map(y=>L(ox,y,q(y),y,"d lm","")+L(q(y),y,q(y),125,"d lm","")).join("")
  +L(x1,y1,x2,y2,"","")+L(q(50),125,q(90),125,"a w","")+L(ox+12,88,ox+12,54)+T(ox-8,30,"prix","tm","end")+T(ox+22,74,"hausse","tm","start");};
export default {
"offre et demande": [160,
  AX(70,130,470,20)+L(70,77.5,265,77.5,"a d","")+L(265,77.5,265,130,"a d","")
  +L(100,35,430,120,"","")+L(100,120,430,35,"","")+C(265,77.5,5,"af")
  +T(438,39,"offre","","start")+T(438,124,"demande","","start")+T(62,26,"prix","tm","end")+T(470,148,"quantité","tm","end")
  +T(265,58,"équilibre","ta")+T(62,82,"p*","ta","end")+T(265,148,"q*","ta"),
  `Le prix s'ajuste jusqu'au point où la quantité offerte égale la quantité demandée.`],
"intérêts composés": [165,
  AX(80,135,430,20)+L(80,yv(1000),410,yv(2500),"","")+P(comp,"a w3","")
  +T(72,115,"1 000 €","tm","end")+T(80,153,"0","tm")+T(410,153,"30 ans","tm")
  +T(418,33,"≈ 4 300 €","ta","start")+T(418,78,"2 500 €","","start")
  +T(335,44,"intérêts composés","ta","end")+T(330,110,"intérêts simples","tm"),
  `1 000 euros placés à 5 % par an : les intérêts simples ajoutent un montant fixe, les intérêts composés un pourcentage fixe, et la courbe s'envole.`],
"rendements décroissants": [160,
  AX(70,130,470,20)+P("M"+RP.map(p=>p.join(" ")).join(" L"),"","")
  +RP.slice(1).map(([x,y],i)=>L(RP[i][0],RP[i][1],x,RP[i][1],"d lm","")+L(x,RP[i][1],x,y,"a w3","")).join("")
  +RP.map(([x,y])=>C(x,y,3,"f")).join("")
  +T(78,28,"récolte","tm","start")+T(470,148,"ouvriers ajoutés un à un","tm","end")+T(350,102,"gain de plus en plus petit","ta"),
  `La récolte totale continue de monter, mais chaque ouvrier ajouté sur le même champ apporte moins que le précédent. Tracé illustratif.`],
"dilemme du prisonnier": [160,
  R(170,50,130,38,"n")+R(300,50,130,38,"n")+R(170,88,130,38,"n")+R(300,88,130,38,"hs")
  +T(235,40,"B se tait")+T(365,40,"B dénonce")+T(160,73,"A se tait","","end")+T(160,111,"A dénonce","","end")
  +T(235,73,"1 / 1")+T(365,73,"10 / 0")+T(235,111,"0 / 10")+T(365,111,"5 / 5","ta")
  +T(300,146,"années de prison : A / B","tm"),
  `Quoi que fasse l'autre, dénoncer réduit sa propre peine ; les deux finissent donc dans la case orange, pire pour chacun que le silence commun. Peines illustratives.`],
"élasticité-prix": [156,
  elas(70,130,30,170,120)+elas(310,330,40,470,105)
  +T(155,16,"demande inélastique","tm")+T(395,16,"demande élastique","tm")
  +T(148,143,"baisse faible","ta")+T(395,143,"forte baisse","ta"),
  `La même hausse de prix sur deux demandes : la quantité demandée (segment orange) recule peu à gauche, beaucoup à droite.`],
"effet de réseau": [136,
  ring(90,60,2,34,false)+ring(250,60,4,36,false)+ring(420,60,6,38,true)
  +T(90,124,"2 : 1 lien","tm")+T(250,124,"4 : 6 liens","tm")+T(420,124,"6 : 15 liens","ta"),
  `Chaque nouvel utilisateur peut joindre tous les autres : les liens possibles se multiplient plus vite que les utilisateurs, et le service prend de la valeur pour chacun.`],
"inflation": [160,
  AX(70,130,470,20)+P("M80 120 L270 50","","")+P("M270 50 L460 30","a w3","")+C(270,50,3,"f")
  +T(78,28,"prix du panier","tm","start")+T(470,148,"temps","tm","end")
  +T(190,64,"inflation forte","","end")
  +T(365,72,"l'inflation ralentit :","ta")+T(365,88,"les prix montent encore","ta"),
  `L'inflation est la pente : quand elle ralentit, le prix du panier monte moins vite, il ne baisse pas. Tracé illustratif.`],
"monopole": [160,
  AX(70,130,470,20)+L(70,97,340,97,"lm d","")+L(340,97,340,130,"lm d","")
  +L(70,55,190,55,"a d","")+L(190,55,190,130,"a d","")
  +L(100,30,440,125,"","")+L(82,95,82,59,"a","a")+L(334,118,198,118,"a","a")
  +C(340,97,5,"f")+C(190,55,5,"af")
  +T(62,26,"prix","tm","end")+T(470,148,"quantité","tm","end")+T(446,122,"demande","","start")
  +T(200,48,"monopole","ta","start")+T(350,92,"concurrence","","start")
  +T(92,80,"plus cher","ta","start")+T(266,148,"moins vendu","ta"),
  `Face à la même demande, le vendeur unique choisit en général un prix plus élevé et vend moins que ne le feraient des entreprises en concurrence. Tracé illustratif.`],
"tragédie des biens communs": [150,
  P("M150 56 Q260 22 371 28","a","a")+[30,62,94,126].map(y=>L(170,75,371,y,"d","k")).join("")
  +box(30,56,140,38,"pâturage commun")+C(380,30,8,"hs")+[62,94,126].map(y=>C(380,y,8,"n")).join("")
  +T(250,16,"une bête de plus","ta")+T(396,34,"garde le gain","ta","start")
  +T(396,82,"coût réparti","tm","start")+T(396,98,"entre tous","tm","start"),
  `Celui qui ajoute une bête garde tout le bénéfice, alors que l'herbe en moins est supportée par tous les éleveurs : chacun est poussé à prélever davantage.`],
"marché des lemons": [150,
  L(166,50,198,50)+L(326,50,358,50)
  +[0,1,2,3,4,5].map(i=>C(50+20*i,50,7,i<3?"n":"af")).join("")
  +[0,1,2,3,4,5].map(i=>C(210+20*i,50,7,i<2?"n lm d":i<3?"n":"af")).join("")
  +[0,1,2,3,4,5].map(i=>C(370+20*i,50,7,i<3?"n lm d":"af")).join("")
  +R(85,84,30,40,"n")+R(245,98,30,26,"n")+R(405,112,30,12,"n")
  +T(100,22,"qualité inconnue","tm")+T(260,22,"les bonnes se retirent","tm")+T(420,22,"restent les lemons","ta")
  +T(76,108,"prix","tm","end")+T(260,144,"le prix offert suit la qualité moyenne","tm"),
  `Faute de distinguer les bonnes voitures des mauvaises (en orange), l'acheteur n'offre qu'un prix moyen. Les vendeurs de bonnes voitures se retirent (en pointillé), la qualité moyenne baisse et le prix avec elle.`],
"destruction créatrice": [150,
  AX(60,120,470,20)+P("M70 44 C200 44 260 110 460 112","","")+P("M70 112 C260 112 320 40 460 36","a w3","")
  +T(80,32,"techniques anciennes","","start")+T(460,24,"innovation","ta","end")+T(470,138,"temps","tm","end"),
  `L'innovation fait disparaître des entreprises, des métiers et des techniques en même temps qu'elle en crée de nouveaux. Allure schématique, sans échelle.`],
};
