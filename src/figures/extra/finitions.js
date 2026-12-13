import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const num=(s,x,y,prop)=>T(x,y,[...s].map((c,i,a)=>`<tspan dx="${prop?((c==="1"?-0.9:0)+(a[i-1]==="1"?-0.9:0)).toFixed(1):0}">${c}</tspan>`).join(""),"","end");
const NUMS=["1 111,11","4 080,40","7 171,17"];
const glyphs=(x,y)=>R(x,y,5,20,"f")+R(x,y+8,16,4,"f")+R(x+11,y,5,20,"f")+R(x+24,y,16,4,"f")+R(x+29.5,y,5,20,"f")+R(x+48,y,5,20,"f")+R(x+48,y+8,16,4,"f")+R(x+59,y,5,20,"f");
export default {
"optical alignment":[150,
  C(140,66,42,"n")+L(140,16,140,116,"lm d","")+R(125,48,30,36,"s d lm")+PG("125,48 155,66 125,84","f")
  +C(380,66,42,"n")+L(380,16,380,116,"lm d","")+PG("130,48 160,66 130,84".replace(/(\d+),/g,(m,a)=>(+a+240)+","),"af")
  +T(140,138,"centré au calcul","tm")+T(380,138,"décalé : paraît centré","ta"),
  `À gauche, la boîte du triangle est exactement centrée, mais sa masse penche à gauche. À droite, on le pousse un peu vers sa pointe.`],
"tabular numbers":[130,
  T(130,22,"proportionnels","tm")+T(390,22,"tabulaires","ta")
  +L(196,32,196,108,"lm d","")+L(456,32,456,108,"a d","")
  +NUMS.map((s,i)=>num(s,190,54+24*i,true)+num(s,450,54+24*i,false)).join(""),
  `Alignés à droite, les chiffres de largeur variable ne tombent pas en colonnes ; avec des chiffres tabulaires, chaque rang est à sa place. Valeurs illustratives.`],
"balanced text wrapping":[120,
  R(30,22,220,54,"s d lm")+L(42,40,238,40,"w","")+L(42,58,84,58,"w","")
  +R(280,22,220,54,"s d lm")+L(292,40,418,40,"a w","")+L(292,58,404,58,"a w","")
  +T(140,100,"un mot seul à la ligne","tm")+T(390,100,"lignes équilibrées","ta"),
  `Le même titre dans la même largeur : coupé au plus tard, ou réparti sur deux lignes de longueurs proches.`],
"hanging background":[140,
  L(160,10,160,126,"lm d","")+L(160,26,270,26,"w","")
  +L(160,54,320,54,"w3","")+R(148,68,224,26,"hs",4)+L(160,81,310,81,"a w3","")+L(160,108,300,108,"w3","")
  +T(138,85,"le fond déborde","ta","end")+T(384,85,"le texte reste","tm","start")+T(384,101,"aligné","tm","start"),
  `Le fond teinté de la ligne dépasse de la colonne ; son texte, lui, reste sur le même axe que le titre et les autres lignes.`],
"hanging punctuation":[140,
  L(70,16,70,100,"lm d","")+T(70,40,"« Rien ne","","start")+T(70,62,"se perd,","","start")+T(70,84,"tout change. »","","start")
  +L(320,16,320,100,"a d","")+T(313,40,"«","ta","end")+T(320,40,"Rien ne","","start")+T(320,62,"se perd,","","start")+T(320,84,"tout change. »","","start")
  +T(130,124,"guillemet dans la colonne","tm")+T(380,124,"guillemet dans la marge","ta"),
  `À gauche, le guillemet creuse le début de la première ligne. À droite, il sort dans la marge et les lettres restent à l'aplomb.`],
"measure (line length)":[130,
  [[20,74,"lm"],[114,140,"a"],[274,226,"lm"]].map(([x,w,c])=>[0,1,2,3,4].map(i=>L(x,26+14*i,x+(i===4?w*.6:w),26+14*i,c+" w3","")).join("")).join("")
  +T(57,112,"trop court","tm")+T(184,112,"45 à 75 caractères","ta")+T(387,112,"trop long","tm"),
  `Trois largeurs de colonne pour un même texte : la lecture se hache à gauche, l'œil perd la ligne suivante à droite.`],
"leading trim":[140,
  R(40,24,180,70,"n",4)+R(56,40,148,38,"as")+glyphs(56,49)
  +R(300,33,180,52,"n",4)+glyphs(316,49)
  +L(236,24,236,49,"a","")+L(231,24,241,24,"a","")+L(231,49,241,49,"a","")
  +L(496,33,496,49,"","")+L(491,33,501,33,"","")+L(491,49,501,49,"","")
  +T(130,116,"vide ajouté par la police","ta")+T(390,116,"espace vu = espace réglé","tm"),
  `Même marge intérieure des deux côtés. À gauche, la boîte de ligne (orange pâle) ajoute du vide autour des lettres ; à droite, il est retiré.`],
"tracking and kerning":[150,
  R(30,30,42,62,"s d lm")+R(74,30,42,62,"s d lm")+P("M32 90 L51 32 L70 90","w3","")+P("M76 32 L95 90 L114 32","w3","")
  +R(150,30,42,62,"s d lm")+R(178,30,42,62,"s d lm")+P("M152 90 L171 32 L190 90","w3","")+P("M180 32 L199 90 L218 32","a w3","")
  +T(73,110,"sans","tm")+T(185,110,"avec","ta")+T(128,136,"crénage : une paire","tm")
  +L(262,20,262,130,"lm","")
  +T(390,56,`<tspan letter-spacing="5">APPROCHE</tspan>`)+T(390,92,`<tspan letter-spacing="-0.8">APPROCHE</tspan>`,"ta")
  +T(390,136,"approche : tout le texte","tm"),
  `Le crénage rapproche une paire précise, ici A et V dont les boîtes se chevauchent. L'approche écarte ou resserre toutes les lettres à la fois.`],
"hairline border":[146,
  [60,320].map((x,k)=>R(x,20,132,k?22:44,k?"af":"f")+[0,1,2,3,4].map(j=>L(x,20+22*j,x+132,20+22*j,j%2?"lm":"","")).join("")+[0,1,2,3,4,5,6].map(i=>L(x+22*i,20,x+22*i,108,i%2?"lm":"","")).join("")).join("")
  +T(126,130,"1px CSS = 2 pixels physiques","tm")+T(386,130,"hairline : 1 pixel physique","ta"),
  `Sur un écran de densité 2, chaque pixel CSS (traits foncés) couvre deux pixels physiques de côté. La bordure fine n'en allume qu'une rangée.`],
"gradient banding":[150,
  AX(60,120,470,26)+L(60,112,460,40,"d","")
  +P("M60 112"+[...Array(8)].map((_,i)=>` H${110+50*i} V${103-9*i}`).join(""),"a","")
  +T(250,56,"dégradé voulu","tm","end")+T(330,104,"marches visibles","ta")
  +T(20,18,"luminosité","tm","start")+T(470,140,"position","tm","end"),
  `Faute de niveaux assez fins, la pente douce devient un escalier dont chaque marche se voit. Nombre de marches illustratif.`],
"continuous corners (squircle)":[156,
  P("M30 40 H100 A50 50 0 0 1 150 90 V134","","")+P("M30 40 H66 C130 40 150 60 150 124 V134","a","")
  +C(100,40,3,"f")+C(66,40,3,"af")
  +T(36,84,"arc de cercle","","start")+T(36,104,"squircle","ta","start")
  +AX(290,130,490,30)+P("M300 130 H350 V74 H440 V130 H480","","")+P("M300 130 H326 C352 130 362 58 395 58 C428 58 438 130 464 130 H480","a","")
  +T(395,48,"progressif","ta")+T(446,100,"saut","","start")
  +T(250,24,"courbure","tm","start")+T(490,148,"le long du contour","tm","end"),
  `À gauche, les deux coins superposés : le squircle quitte la droite plus tôt (points). À droite, la courbure : un saut pour l'arc, une montée progressive pour le squircle. Allure schématique.`],
};
