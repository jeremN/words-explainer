import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const VALS=[3,8,12,17,23,31,42,56];
/* une ligne de la recherche : candidats de lo à hi, milieu mis en avant */
const row=(y,lo,hi,mid,label)=>T(20,y+18,label,"","start")+VALS.map((v,i)=>{
  const out=i<lo||i>hi, x=130+44*i;
  return R(x,y,40,26,out?"s d lm":i===mid?"hs":"n")+T(x+20,y+18,v,out?"tm":i===mid?"ta":"");
}).join("");
const TAPE=["0","1","1","0","1","1","0","",""];
/* --- deuxième passe : aides --- */
const NIN=[40,80,120], NHID=[25,62,98,135], NOUT=[60,100];
const wcl=k=>["lm","","w3",""][k%4];
const LAYERS=["application","langage","système","processeur","transistors"];
const RLE="AAAAAABBBCCC".split("");
/* --- fin aides 2 --- */
export default {
"recherche dichotomique": [142,
  T(20,18,"cible : 42","tm","start")
  +row(26,0,7,3,"étape 1")+row(64,4,7,5,"étape 2")+row(102,6,7,6,"étape 3")
  +T(282,18,"milieu","ta"),
  `Liste triée de huit valeurs (exemple). À chaque étape on compare la cible au milieu des candidats restants, et la moitié qui ne peut pas la contenir est écartée.`],
"complexité algorithmique": [160,
  AX(60,130,490,18)+L(60,130,480,100,"","")+P("M60 130 Q195 130 330 25","a w3","")
  +L(160,130,160,116,"d lm","")+L(260,130,260,72,"d lm","")+C(160,116,4,"af")+C(260,72,4,"af")
  +T(160,146,"n","tm")+T(260,146,"2n","tm")+T(270,94,"coût × 4","ta","start")
  +T(340,30,"O(n²)","ta","start")+T(484,92,"O(n)","","end")
  +T(490,146,"taille des données","tm","end")+T(52,26,"coût","tm","end"),
  `Quand la taille double, le coût d'un algorithme en O(n) double, celui d'un algorithme en O(n²) quadruple. Les courbes donnent une allure, pas des mesures.`],
"hachage": [158,
  L(70,33,216,62)+L(110,75,216,75)+L(190,117,216,88)+L(330,62,396,33,"a","a")+L(330,75,396,75,"a","a")+L(330,88,396,117,"a","a")
  +box(20,20,50,26,"oui")+box(20,62,90,26,"bonjour")+box(20,104,170,26,"tout un roman…")
  +box(218,46,112,58,"hachage")
  +box(400,20,100,26,"7c4a91","a")+box(400,62,100,26,"e02b5f","a")+box(400,104,100,26,"19d3a8","a")
  +T(260,150,"tailles quelconques → empreintes de taille fixe","tm"),
  `Quelle que soit la longueur de l'entrée, l'empreinte a toujours la même taille, et la même entrée redonne toujours la même empreinte. Empreintes illustratives.`],
"commutation de paquets": [150,
  L(90,75,170,34,"","")+L(170,34,350,34,"","")+L(350,34,428,72)
  +L(90,75,428,75)
  +L(90,75,170,116,"","")+L(170,116,350,116,"","")+L(350,116,428,78)
  +[[170,34],[350,34],[170,116],[350,116],[140,75],[380,75]].map(([x,y])=>C(x,y,5,"n")).join("")
  +box(20,60,70,30,"A")+box(430,60,70,30,"B")
  +box(248,22,24,24,"1","a")+box(288,63,24,24,"2","a")+box(208,104,24,24,"3","a")
  +T(20,50,"émetteur","tm","start")+T(500,50,"destinataire","tm","end")
  +T(20,110,"message","tm","start")+T(20,126,"découpé","tm","start")+T(500,110,"message","tm","end")+T(500,126,"réassemblé","tm","end"),
  `Le message de A part en trois paquets. Chacun porte l'adresse de B et peut prendre un chemin différent ; B les remet dans l'ordre à l'arrivée.`],
"machine de turing": [140,
  L(271,42,271,66,"a","a")
  +TAPE.map((s,i)=>R(100+38*i,68,38,34,i===4?"hs":"n")+T(119+38*i,90,s,i===4?"ta":"")).join("")
  +T(84,90,"…","tm")+T(458,90,"…","tm")+T(20,90,"ruban","tm","start")
  +box(206,14,130,28,"tête : état q1","a")
  +T(260,128,"règle : (q1, lu 1) → écrire 0, aller à droite, état q2","tm"),
  `La tête lit la case sous elle ; la table de règles dit quoi écrire, de quel côté se déplacer et dans quel état passer. Règle et contenu du ruban donnés en exemple.`],
"diviser pour régner": [166,
  L(240,36,180,52)+L(280,36,340,52)+L(170,76,170,92)+L(350,76,350,92)+L(180,116,240,132,"a","a")+L(340,116,280,132,"a","a")
  +box(200,12,120,24,"5 2 8 1")+box(130,52,80,24,"5 2")+box(310,52,80,24,"8 1")
  +box(130,92,80,24,"2 5")+box(310,92,80,24,"1 8")+box(200,132,120,24,"1 2 5 8","a")
  +T(20,48,"découper","tm","start")+T(20,88,"résoudre","tm","start")+T(20,128,"combiner","ta","start"),
  `Le tri fusion sur quatre nombres : on coupe la liste en deux, on trie chaque moitié, puis on fusionne les deux moitiés triées.`],
/* --- deuxième passe --- */
"récursivité": [156,
  P("M120 38 H220 V62")+P("M270 78 H370 V102")+P("M320 118 H220 V94","a","a")+P("M170 78 H70 V54","a","a")
  +box(20,24,100,28,"fact(3)")+box(170,64,100,28,"fact(2)")+box(320,104,100,28,"fact(1) = 1","a")
  +T(176,30,"3 × fact(2)")+T(326,70,"2 × fact(1)")+T(268,136,"rend 1","ta")+T(118,96,"rend 2","ta")
  +T(20,136,"fact(3) = 6","ta","start")+T(430,122,"cas de","tm","start")+T(430,138,"base","tm","start"),
  `La factorielle de 3 : chaque appel en lance un plus petit, jusqu'au cas de base qui répond directement. Les résultats remontent ensuite d'appel en appel.`],
"chiffrement à clé publique": [140,
  L(90,95,108,95)+L(190,95,208,95)+L(280,95,298,95)+L(390,95,408,95)+L(150,42,150,78)+L(345,42,345,78,"a","a")
  +box(20,80,70,30,"bonjour")+box(110,80,80,30,"chiffrer")+box(210,80,70,30,"x9$k2q")+box(300,80,90,30,"déchiffrer","a")+box(410,80,70,30,"bonjour")
  +T(150,18,"clé publique de B")+T(150,34,"connue de tous","tm")+T(345,18,"clé privée de B","ta")+T(345,34,"gardée secrète","ta")
  +T(55,130,"chez A","tm")+T(245,130,"illisible en route","tm")+T(445,130,"chez B","tm"),
  `A chiffre avec la clé publique de B, que tout le monde peut connaître. Seule la clé privée de B, jamais transmise, permet de déchiffrer. Texte chiffré illustratif.`],
"couches d'abstraction": [170,
  P("M372 82 C400 78 400 56 374 52","a","a")+P("M372 90 C400 94 400 116 374 120","a","a")
  +LAYERS.map((t,i)=>box(150,8+34*i,220,20,t,i===2?"a":"")).join("")
  +T(410,82,"ne parle qu'à","ta","start")+T(410,98,"ses voisines","ta","start")
  +T(136,22,"ce qu'on voit","tm","end")+T(136,158,"le matériel","tm","end"),
  `Chaque couche s'appuie sur celle du dessous et sert celle du dessus, sans connaître le reste de la pile. Exemple à cinq couches, de l'application aux transistors.`],
"réseau de neurones": [166,
  NIN.map((a,i)=>NHID.map((b,j)=>L(110,a,260,b,wcl(i*3+j*5),"")).join("")).join("")
  +NHID.map((b,j)=>NOUT.map((c,k)=>j===1&&k===0?"":L(260,b,410,c,wcl(j*3+k+1),"")).join("")).join("")
  +L(260,62,410,60,"a w3","")
  +NIN.map(y=>C(110,y,9,"n")).join("")+NHID.map(y=>C(260,y,9,"n")).join("")+NOUT.map(y=>C(410,y,9,"n")).join("")
  +T(110,160,"entrées","tm")+T(260,160,"unités de calcul","tm")+T(410,160,"sorties","tm")
  +T(500,30,"un poids réglable","ta","end"),
  `Chaque trait est une connexion, son épaisseur figure son poids. Apprendre, c'est ajuster ces poids, comme celui en orange, pour réduire l'erreur en sortie. Petit réseau d'exemple.`],
"cache": [134,
  L(100,60,188,60)+L(190,78,102,78,"a","a")+L(280,60,398,60,"d")+L(400,78,282,78)
  +box(20,50,80,38,"programme")+box(190,50,90,38,"cache","a")+box(400,50,100,38,"source")
  +T(145,50,"demande")+T(145,98,"copie","ta")+T(340,50,"si absente","tm")+T(340,98,"copie gardée","tm")
  +T(235,120,"mémoire rapide","ta")+T(450,120,"coûteuse","tm"),
  `La demande passe d'abord par le cache. S'il détient déjà une copie, il répond aussitôt ; sinon il va chercher la donnée à la source et en garde une copie pour la prochaine fois.`],
"interblocage": [170,
  [[60,60,235,60],[285,60,460,60],[60,110,235,110],[285,110,460,110],[235,8,235,60],[285,8,285,60],[235,110,235,162],[285,110,285,162]].map(a=>L(...a,"lm","")).join("")
  +R(201,89,30,16,"n",3)+R(289,65,30,16,"n",3)+R(240,26,16,30,"n",3)+R(264,114,16,30,"n",3)
  +R(226,89,5,16,"f")+R(289,65,5,16,"f")+R(240,51,16,5,"f")+R(264,114,16,5,"f")
  +L(232,108,261,124,"a","a")+L(282,112,302,84,"a","a")+L(288,62,259,44,"a","a")+L(238,58,218,86,"a","a")
  +T(20,30,"4 voitures","tm","start")+T(350,136,"chacune attend","ta","start")+T(350,152,"celle de droite","ta","start"),
  `Un carrefour à priorité à droite : chaque voiture attend celle qui arrive à sa droite. Le trait plein marque l'avant de chaque voiture. Les attentes forment un cycle, donc aucune ne peut avancer.`],
"compression de données": [104,
  RLE.map((c,i)=>R(20+22*i,24,22,24,"n")+T(31+22*i,41,c)).join("")
  +L(288,36,374,36,"a","a")+P("M440 50 V70 H152 V52","d")
  +box(380,24,40,24,"6A","a")+box(420,24,40,24,"3B","a")+box(460,24,40,24,"3C","a")
  +T(152,16,"original : 12 caractères","tm")+T(440,16,"codé : 6","ta")
  +T(296,90,"décodage : original retrouvé à l'identique","tm"),
  `Compression sans perte par comptage des répétitions : « six A, trois B, trois C » prend moins de place que le texte et permet de le reconstituer exactement. Exemple simplifié.`],
};
