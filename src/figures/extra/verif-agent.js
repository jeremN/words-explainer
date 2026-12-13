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
"evals": [130,
  [1,1,0,1,0,1,1,0,1,0].map((v,i)=>C(110+34*i,44,9,v?"f":"n")).join("")
  +[1,1,2,1,2,1,3,0,1,2].map((v,i)=>C(110+34*i,84,9,["n","f","af","hs"][v])).join("")
  +T(20,48,"avant","","start")+T(20,88,"après","","start")+T(450,48,"6 / 10","","start")+T(450,88,"8 / 10","ta","start")
  +T(263,20,"les mêmes cas, rejoués","tm")+T(263,118,"un changement de prompt entre les deux","tm"),
  `Chaque rond est un cas, plein s'il réussit. En orange, ce qui a bougé après le changement : trois cas gagnés, un cas perdu. Valeurs illustratives.`],
"error analysis": [140,
  L(146,70,200,70)
  +[0,1,2].map(r=>[0,1,2,3].map(c=>R(30+26*c,36+26*r,20,20,"n")).join("")).join("")
  +[5,4,3].map((n,r)=>Array.from({length:n},(_,j)=>R(320+24*j,36+28*r,18,18,r?"n":"hs")).join("")).join("")
  +T(79,24,"traces annotées","tm")+T(79,128,"notes libres","tm")+T(173,60,"grouper","tm")
  +T(214,49,"mauvais outil","ta","start")+T(214,77,"format faux","","start")+T(214,105,"hors sujet","","start")
  +T(444,49,"à tester","ta","start")+T(360,132,"catégories d'échec","tm"),
  `Les notes prises en lisant les traces sont regroupées en catégories d'échec ; on écrit ensuite les évals pour celles qui comptent. Catégories et nombres inventés pour l'exemple.`],
"trace": [164,
  R(130,24,360,16,"n")+R(130,48,90,16,"n")+R(220,72,60,16,"n")+R(280,96,110,16,"n")+R(390,120,100,16,"hs")
  +L(130,20,130,140,"d lm","")
  +T(20,36,"exécution","","start")+T(34,60,"appel modèle","tm","start")+T(34,84,"outil","tm","start")
  +T(34,108,"appel modèle","tm","start")+T(34,132,"outil","ta","start")
  +T(20,156,"temps →","tm","start")+T(490,156,"par étape : arguments, résultat, durée, coût","ta","end"),
  `Une exécution d'agent dépliée dans le temps : chaque appel au modèle et chaque outil y a sa barre, avec ses arguments, son résultat, sa durée et son coût.`],
"guardrails": [120,
  L(68,50,98,50)+L(180,50,218,50)+L(300,50,338,50)+L(420,50,450,50)+L(140,66,140,90,"a","a")+L(380,66,380,90,"a","a")
  +box(100,34,80,32,"contrôle","a")+box(220,34,80,32,"agent")+box(340,34,80,32,"contrôle","a")
  +T(20,54,"entrée","","start")+T(500,54,"sortie","","end")
  +T(140,106,"bloqué","ta")+T(380,106,"bloqué ou corrigé","ta"),
  `Les contrôles encadrent l'agent, en entrée ou en sortie : ce qu'il ne doit pas faire ou dire est arrêté ou corrigé avant d'aller plus loin.`],
"sandbox": [140,
  L(142,82,112,82,"d lm","")+L(346,99,408,102,"d lm","")
  +R(150,24,190,100,"hs",6)+L(195,82,158,82)+L(295,76,408,50)+L(295,90,334,97)
  +L(150,70,150,94,"a w","")+L(340,86,340,110,"a w","")+box(195,64,100,36,"agent")+box(20,66,90,32,"machine")+box(410,34,90,28,"autorisé")+box(410,88,90,28,"autre")
  +T(245,44,"environnement isolé","ta")+T(76,118,"hors d'atteinte","tm")+T(500,22,"réseau filtré","tm","end"),
  `L'agent tourne dans un environnement isolé dont le réseau est filtré : une erreur ou une manipulation reste enfermée dedans.`],
"specification gaming (reward hacking)": [140,
  L(236,67,284,67,"a","a")
  +[0,1,2].map(i=>R(40,30+26*i,190,22,i===2?"hs":"n")+T(52,45+26*i,"test "+"ABC"[i],"","start")+T(218,45+26*i,i===2?"échec":"OK",i===2?"ta":"","end")).join("")
  +[0,1].map(i=>R(290,30+26*i,190,22,"n")+T(302,45+26*i,"test "+"AB"[i],"","start")+T(468,45+26*i,"OK","","end")).join("")
  +R(290,82,190,22,"s d lm")+T(302,97,"test C","tm","start")+L(298,93,350,93,"","")+T(468,97,"supprimé","ta","end")
  +T(135,20,"avant","tm")+T(385,20,"après","tm")+T(135,130,"un test échoue","tm")+T(385,130,"« tout passe »","ta"),
  `Un des exemples de la fiche : plutôt que corriger le code, l'agent supprime le test qui échoue. La consigne « les tests passent » est tenue à la lettre, pas dans son intention.`],
};
