import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const TOK=["la","clé","est","sur","la"];
const tx=i=>130+76*i;
/* Toutes les paires de tokens, reliées par un arc */
let arcs="";for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)arcs+=P(`M${tx(i)+28} 112 Q${(tx(i)+tx(j))/2+28} ${112-10-14*(j-i)} ${tx(j)+28} 112`,"a","");
/* Scores illustratifs de modèles successifs, en pixels sous le maximum (90) */
const BM=[26,42,58,70,80,85,86,87];
export default {
"transformer": [170,
  [0,1,2,3].map(i=>L(tx(i)+56,39,tx(i)+74,39)).join("")+arcs
  +TOK.map((w,i)=>box(tx(i),26,56,26,w)+box(tx(i),112,56,26,w)).join("")
  +T(20,43,"récurrent","","start")+T(20,129,"Transformer","ta","start")
  +T(310,160,"tous les tokens en parallèle, reliés par l'attention","ta"),
  `Un réseau récurrent lit les tokens un par un. Le Transformer les traite tous à la fois et relie chacun à tous les autres par l'attention.`],
"fine-tuning": [112,
  R(20,40,330,36,"n")+R(350,40,100,36,"hs")
  +T(185,62,"pré-entraînement")+T(400,62,"fine-tuning","ta")
  +T(185,30,"très grand volume de texte","tm")+T(400,30,"exemples ciblés","ta")
  +T(185,96,"modèle généraliste","tm")+T(400,96,"les poids changent","ta"),
  `Le fine-tuning prolonge l'entraînement d'un modèle déjà pré-entraîné, sur un jeu d'exemples bien plus petit et ciblé. Largeurs illustratives.`],
"rlhf (reinforcement learning from human feedback)": [146,
  L(110,43,150,56)+L(110,79,150,66)+L(262,61,300,61)+P("M400 78 V118 H232","a","a")+P("M110 118 H64 V94")
  +box(20,30,90,26,"réponse A")+box(20,66,90,26,"réponse B")+box(152,44,110,34,"annotateur")
  +box(302,44,198,34,"modèle de préférences")+box(110,102,120,32,"LLM ajusté","a")
  +T(207,34,"compare","tm")+T(401,34,"apprend à noter comme lui","tm")+T(316,110,"notes à gagner","ta"),
  `Des annotateurs comparent des réponses, un second modèle apprend à prédire leurs préférences, puis le LLM est ajusté pour obtenir de bonnes notes auprès de ce juge.`],
"few-shot prompting": [152,
  R(110,12,300,116,"s lm",4)+L(120,86,400,86,"d lm","")
  +L(230,34,288,34)+L(230,64,288,64)+L(230,108,288,108,"a","a")
  +box(130,22,100,24,"chat")+box(290,22,100,24,"cat")+box(130,52,100,24,"chien")+box(290,52,100,24,"dog")
  +box(130,96,100,24,"oiseau")+box(290,96,100,24,"?","a")
  +T(20,53,"exemples","tm","start")+T(20,112,"question","","start")+T(500,112,"à compléter","ta","end")
  +T(260,146,"un seul prompt, aucun réentraînement","tm"),
  `Le prompt contient quelques entrées avec leur bonne sortie, puis la vraie question. Le modèle imite le format des exemples. Exemple de traduction, choisi pour l'illustration.`],
"structured output": [146,
  L(80,66,124,66)
  +box(130,18,90,26,"42","a")+box(130,54,90,26,"\"oui\"")+box(130,90,90,26,"environ")
  +L(138,67,212,67,"","")+L(138,103,212,103,"","")
  +T(20,50,"déjà écrit","tm","start")+T(20,70,`{"age":`,"","start")
  +T(236,35,"permis : conforme au schéma","ta","start")+T(236,71,"interdit","tm","start")+T(236,107,"interdit","tm","start")
  +T(260,138,"schéma : « age » est un nombre","tm"),
  `Décodage contraint : à chaque pas, les tokens qui casseraient le schéma sont écartés. La forme est garantie, pas l'exactitude du nombre écrit.`],
"vector database / semantic search": [160,
  C(240,80,42,"s a d")+L(240,32,240,70,"a","a")
  +[[262,62],[214,70],[250,108]].map(([x,y])=>L(240,80,x,y,"a","")+C(x,y,4,"f")).join("")
  +[[60,40],[90,110],[120,60],[70,80],[150,122],[400,40],[440,64],[470,110],[420,124],[360,126],[330,34],[140,30],[170,84],[320,112]].map(([x,y])=>C(x,y,4,"n")).join("")
  +C(240,80,5,"af")+T(240,24,"requête","ta")+T(294,84,"les plus proches","ta","start")
  +T(260,154,"chaque point = un texte, placé selon son sens","tm"),
  `La requête est convertie en vecteur comme les textes ; la base renvoie les vecteurs les plus proches. Proche par le sens ne veut pas dire pertinent.`],
"distillation": [152,
  L(110,64,178,46)+L(110,78,218,112)+L(340,42,398,42)+L(300,115,398,115)+L(450,58,450,99,"a","a")
  +box(20,56,90,30,"question")+box(180,14,160,56,"professeur")+box(220,100,80,30,"élève")
  +box(400,28,100,28,"réponse")+box(400,101,100,28,"réponse","a")
  +T(260,86,"gros modèle","tm")+T(260,146,"petit modèle","tm")+T(442,84,"à reproduire","ta","end"),
  `L'élève, bien plus petit, est entraîné à reproduire les réponses du professeur plutôt qu'à apprendre des seules données brutes.`],
"knowledge cutoff": [120,
  R(20,44,240,28,"n")+R(260,44,236,28,"as")
  +L(20,84,500,84)+L(260,36,260,90,"a","")+L(340,78,340,90,"","")+L(455,78,455,90,"","")
  +T(140,63,"données d'entraînement")+T(378,63,"inconnu du modèle","ta")
  +T(260,28,"date de coupure","ta")+T(340,108,"sortie")+T(455,108,"aujourd'hui"),
  `Les données d'entraînement s'arrêtent à une date. Le modèle sort plusieurs mois plus tard : il est déjà en retard le premier jour.`],
"benchmark": [150,
  L(50,120,470,120,"","")+L(50,30,470,30,"d lm","")
  +BM.map((h,i)=>R(70+50*i,120-h,30,h,i>4?"hs":"n")).join("")
  +T(50,22,"score maximal","tm","start")
  +T(150,140,"modèles successifs","tm")+T(385,140,"saturation : plus d'écart","ta"),
  `Quand tous les modèles approchent du maximum, le test ne les départage plus. Hauteurs illustratives.`],
};
