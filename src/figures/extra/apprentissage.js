import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Droite d'exemple et points de la planche « loss function » */
const LY=x=>118-0.3545*(x-60);
const LP=[[80,96],[110,112],[140,70],[170,92],[200,52],[230,74],[260,36]];
/* Mêmes points pour les deux panneaux de « regularization » */
const RP=[[0,96],[30,60],[60,84],[90,50],[120,70],[150,34],[180,52]];
const wig=ox=>"M"+RP.map(([x,y],i)=>i?`C${ox+x-15} ${RP[i-1][1]} ${ox+x-15} ${y} ${ox+x} ${y}`:`${ox+x} ${y}`).join(" ");
const dots=ox=>RP.map(([x,y])=>C(ox+x,y,3.5,"f")).join("");
const target=cx=>C(cx,72,50,"s")+C(cx,72,32,"s")+C(cx,72,14,"s")+C(cx,72,2.5,"f");
export default {
"training vs inference": [146,
  L(264,10,264,136,"d lm","")
  +L(84,55,108,55)+L(170,55,194,55)+P("M226 70 V94 H140 V73","a","a")
  +box(20,40,64,30,"données")+box(110,40,60,30,"modèle")+box(196,40,60,30,"erreur")
  +T(138,20,"entraînement","tm")+T(183,112,"ajuste les poids","ta")+T(138,136,"payé une fois, cher en calcul","tm")
  +L(334,55,352,55)+L(416,55,434,55)
  +box(276,40,58,30,"entrée")+box(354,40,62,30,"modèle")+box(436,40,64,30,"réponse")
  +T(388,20,"inférence","tm")+T(385,92,"poids figés")+T(388,136,"payé à chaque requête","tm"),
  `À l'entraînement, l'erreur revient corriger les poids du modèle. À l'inférence, les poids ne bougent plus : une entrée, une réponse.`],
"supervised / unsupervised learning": [150,
  L(260,14,260,120,"d lm","")
  +[[60,50],[85,40],[75,70],[100,60]].map(([x,y])=>C(x,y,4,"f")).join("")
  +[[170,90],[195,80],[185,110],[210,100]].map(([x,y])=>C(x,y,4,"n")).join("")
  +T(118,54,"chat","","start")+T(152,104,"chien","","end")
  +R(304,26,72,58,"s a d",29)+R(414,66,72,58,"s a d",29)
  +[[320,50],[345,40],[335,70],[360,60],[430,90],[455,80],[445,110],[470,100]].map(([x,y])=>C(x,y,4,"f")).join("")
  +T(135,140,"supervisé : réponse fournie","tm")+T(385,140,"non supervisé : il groupe seul","ta"),
  `Les mêmes exemples, deux situations. À gauche chacun porte sa réponse ; à droite aucune réponse n'est donnée et le modèle cherche seul des groupes.`],
"reinforcement learning": [124,
  L(180,50,338,50)+L(340,70,182,70,"a","a")
  +box(60,40,120,40,"agent")+box(340,40,140,40,"environnement")
  +T(260,42,"action")+T(260,90,"récompense chiffrée","ta")+T(260,114,"essais et erreurs, tour après tour","tm"),
  `L'agent agit, l'environnement lui rend un score. Personne ne lui montre la bonne action : il n'apprend que de cette récompense.`],
"loss function": [156,
  AX(50,130,290,22)+L(60,118,280,40,"","")
  +LP.map(([x,y])=>L(x,y,x,LY(x).toFixed(1),"a","")).join("")+LP.map(([x,y])=>C(x,y,3.5,"f")).join("")
  +L(400,66,400,82,"a","a")+box(320,84,160,34,"perte : un nombre","a")
  +T(400,58,"écarts au modèle","ta")+T(400,138,"plus bas = mieux","tm")
  +T(56,16,"valeur","tm","start")+T(290,148,"entrée","tm","end"),
  `Chaque trait orange est l'erreur du modèle sur un exemple. La perte les résume en un seul nombre, par exemple la moyenne de leurs carrés.`],
"backpropagation": [164,
  [50,80,110].map(a=>[50,80,110].map(b=>L(100,a,220,b,"lm","")).join("")+[65,95].map(b=>L(220,a,340,b,"lm","")).join("")).join("")
  +L(349,80,398,80)+L(100,28,340,28)+P("M450 98 V140 H100","a","a")
  +[50,80,110].map(y=>C(100,y,9)+C(220,y,9)).join("")+C(340,65,9)+C(340,95,9)
  +box(400,62,100,36,"erreur","a")
  +T(220,18,"passage avant : calcul de la sortie","tm")+T(82,84,"entrée","tm","end")
  +T(275,158,"passage arrière : un gradient par poids","ta"),
  `On part de l'erreur en sortie et on remonte couche par couche vers l'entrée. Un seul passage arrière donne la part de chaque poids.`],
"learning rate": [156,
  AX(50,130,330,22)
  +P("M54 30 C140 40 240 52 320 60","d","")+P("M54 30 C100 100 180 118 320 122","","")
  +P("M54 30 L80 72 L106 40 L132 84 L158 36 L184 78 L210 30 L236 60 L262 26 L288 42 L320 24","a","")
  +T(344,28,"trop grand : oscille","ta","start")+T(344,64,"trop petit : piétine","tm","start")+T(344,126,"bien réglé","","start")
  +T(56,16,"perte","tm","start")+T(330,148,"pas d'entraînement","tm","end"),
  `Le même entraînement avec trois tailles de pas. Trop grand, la perte oscille ou diverge ; trop petit, elle baisse à peine. Allures illustratives.`],
"epoch / batch": [124,
  [0,1,2,3,4,5,6,7,8,9].map(i=>R(40+44*i,44,44,30,i?"n":"hs")).join("")
  +L(40,90,480,90,"","")+L(40,84,40,96,"","")+L(480,84,480,96,"","")
  +T(40,34,"1 lot = 1 mise à jour","ta","start")+T(480,34,"jeu d'entraînement","tm","end")
  +T(260,112,"1 époque = tous les lots, une fois"),
  `Le jeu d'entraînement est découpé en lots ; chaque lot donne une mise à jour, et une époque les parcourt tous. Dix lots dessinés ici ; 10 000 exemples par lots de 100 en donneraient 100.`],
"regularization": [152,
  AX(30,120,236,30)+AX(280,120,486,30)
  +P(wig(40),"","")+dots(40)+P("M290 94 Q380 60 470 44","a w3","")+dots(290)
  +T(133,20,"sans : passe par chaque point","tm")+T(383,20,"avec : suit la tendance","ta")
  +T(260,144,"mêmes points d'entraînement","tm"),
  `La contrainte empêche la courbe de coller à chaque point, bruit compris. Elle colle un peu moins aux données d'entraînement pour mieux tenir sur les nouvelles.`],
"bias-variance tradeoff": [156,
  target(140)+target(380)
  +[[160,44],[170,50],[163,54],[172,42],[166,47]].map(([x,y])=>C(x,y,3.5,"af")).join("")
  +[[350,50],[408,62],[370,106],[398,98],[356,86],[390,40]].map(([x,y])=>C(x,y,3.5,"af")).join("")
  +T(140,146,"biais : groupé, mais à côté")+T(380,146,"variance : dispersé"),
  `Chaque point orange est le modèle entraîné sur un échantillon différent ; le centre est la bonne réponse. Le biais décale tous les essais, la variance les éparpille.`],
"data leakage": [124,
  R(40,40,280,40,"n")+R(340,40,140,40,"n")
  +[80,120,160,200,290].map(x=>C(x,60,4,"f")).join("")+C(430,60,4,"f")+C(460,60,4,"f")
  +P("M250 68 Q320 104 390 68","a d","")+C(250,60,6,"af")+C(390,60,6,"af")
  +T(180,30,"jeu d'entraînement","tm")+T(410,30,"jeu de test","tm")
  +T(320,112,"le même patient des deux côtés","ta"),
  `Un cas typique de fuite : le même patient figure dans l'entraînement et dans le test. Le modèle l'a déjà vu, et le score de test est trop beau.`],
"distribution shift": [146,
  L(30,116,490,116,"","")
  +P("M60 116 C130 116 140 40 180 40 S230 116 300 116","","")
  +P("M210 116 C280 116 290 40 330 40 S380 116 450 116","a","")
  +L(196,58,312,58,"a","a")
  +T(180,28,"entraînement")+T(330,28,"production","ta")+T(490,136,"valeur des entrées","tm","end"),
  `Les entrées vues en production ne sont plus réparties comme celles de l'entraînement. C'est le cas où les entrées changent ; le lien entre entrée et réponse peut aussi changer.`],
"feature engineering": [150,
  L(160,72,228,72,"a","a")
  +R(60,24,90,24,"n")+[0,1,2].map(i=>R(60,48+24*i,90,24,"s")+T(105,64+24*i,["rouge","vert","bleu"][i])).join("")
  +[0,1,2].map(c=>R(240+80*c,24,80,24,"n")+T(280+80*c,40,["rouge","vert","bleu"][c])
    +[0,1,2].map(r=>R(240+80*c,48+24*r,80,24,"s")+T(280+80*c,64+24*r,r===c?"1":"0",r===c?"ta":"tm")).join("")).join("")
  +T(105,40,"couleur")+T(194,62,"one-hot","ta")
  +T(260,142,"une catégorie devient des colonnes de 0 et de 1","tm"),
  `Un exemple de transformation : la colonne « couleur » devient trois colonnes de 0 et de 1, une par valeur possible.`],
};
