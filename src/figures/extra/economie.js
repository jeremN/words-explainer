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
};
