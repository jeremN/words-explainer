import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* pass@k = 1 − (1 − p)^k, avec p = 0,3 pris en exemple */
const PK=Array.from({length:10},(_,i)=>1-Math.pow(0.7,i+1));
export default {
"llm-as-judge": [132,
  L(130,29,188,46)+L(130,77,188,60)+L(300,48,358,32)+L(430,44,430,56,"a","")+L(430,80,430,92,"a","")
  +box(20,14,110,30,"sortie")+box(20,62,110,30,"grille")+box(190,35,110,36,"modèle juge")
  +box(360,14,140,30,"note du juge")+box(360,92,140,30,"note humaine")
  +T(430,72,"concordent ?","ta"),
  `Un second modèle note la sortie selon une grille. Ses notes ne valent que si elles concordent avec celles d'un humain sur les mêmes cas.`],
"backpressure": [112,
  L(120,50,198,50)+L(200,66,122,66,"a","a")+L(380,58,448,58)
  +box(20,40,100,36,"agent")+box(200,40,180,36,"types, tests, linter")
  +T(160,42,"code")+T(160,86,"erreurs","ta")+T(414,50,"OK","tm")+T(500,62,"suite","","end"),
  `L'agent lance lui-même les vérifications. Tant qu'elles échouent, leurs erreurs le renvoient corriger ; il n'avance que lorsqu'elles passent.`],
"prompt injection": [136,
  L(190,35,288,60)+L(190,105,288,90,"a","a")
  +box(20,20,170,30,"consigne utilisateur")+R(20,80,170,50,"n",4)+R(290,34,210,76,"n",4)
  +T(105,99,"page web lue")+T(105,117,"« ignore tes ordres »","ta")
  +T(395,54,"contexte : un seul texte","tm")+T(395,76,"consigne utilisateur")+T(395,96,"« ignore tes ordres »","ta"),
  `L'ordre caché dans la page arrive dans le même contexte que la consigne de l'utilisateur. Le modèle n'y voit que du texte, sans frontière entre données et instructions.`],
"lethal trifecta": [164,
  C(245,56,40,"s")+C(315,56,40,"s")+C(280,112,40,"s")+L(170,112,270,82,"a","a")+C(280,76,6,"af")
  +T(196,40,"données privées","","end")+T(364,40,"contenu non fiable","","start")
  +T(330,146,"sortie vers l'extérieur","","start")
  +T(164,116,"les trois réunis :","ta","end")+T(164,132,"fuite possible","ta","end"),
  `Le danger est à l'intersection des trois capacités. Si l'on en retire une seule, l'agent ne peut plus être manipulé pour faire sortir les données.`],
"worktree isolation": [150,
  [30,75,120].map(y=>L(120,75,200,y,"","")+L(360,y,408,y,"","")).join("")
  +box(20,58,100,34,"dépôt")
  +["a","b","c"].map((b,i)=>box(200,16+45*i,160,28,"copie · branche "+b,"a")+box(410,16+45*i,90,28,"agent "+(i+1))).join(""),
  `Chaque agent travaille dans sa propre copie de travail du même dépôt, sur sa branche : leurs modifications ne se mélangent pas.`],
"pass@k": [160,
  L(70,130,490,130,"","")
  +PK.map((v,i)=>R(80+40*i,130-100*v,26,100*v,i===0?"hs":"n")+T(93+40*i,146,i+1,"tm")).join("")
  +T(93,92,"pass@1","ta")+T(453,24,"pass@10")+T(500,146,"k","tm","end"),
  `Chance qu'au moins une de k tentatives réussisse. Exemple calculé pour des essais indépendants réussissant 3 fois sur 10 : pass@1 vaut 30 %, pass@10 environ 97 %.`],
};
