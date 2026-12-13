import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const cells=(x,y,w,h,vals,hi=[])=>vals.map((v,i)=>R(x+w*i,y,w,h,hi.includes(i)?"hs":"n")+T(x+w*i+w/2,y+h/2+4,v,hi.includes(i)?"ta":"")).join("");
/* arête entre deux nœuds ronds, raccourcie du rayon à chaque bout */
const E=(x1,y1,x2,y2,c="",m="",r=14)=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d,e=m?r+3:r;
  return L(+(x1+ux*r).toFixed(1),+(y1+uy*r).toFixed(1),+(x2-ux*e).toFixed(1),+(y2-uy*e).toFixed(1),c,m);};
const costs=[1,2,3,1,5,1,1,1,9,1];
export default {
"array vs linked list": [170,
  T(20,52,"tableau","","start")+cells(110,34,40,28,["a","b","c","d","e","f"],[4])
  +L(290,12,290,30,"a","a")+T(302,22,"accès direct","ta","start")
  +T(20,122,"liste","","start")
  +[104,122,100,124].map((y,i,a)=>L(150+80*i,y+13,188+80*i,[122,100,124,106][i]+13,"a","a")).join("")
  +[104,122,100,124,106].map((y,i)=>box(110+80*i,y,40,26,"abcde"[i],i===4?"a":"")).join("")
  +T(290,164,"lien par lien","ta"),
  `Pour atteindre le cinquième élément, le tableau saute droit à sa case, car tout est rangé côte à côte. La liste chaînée doit suivre les liens un par un entre des maillons dispersés.`],
"heap / priority queue": [160,
  E(150,30,90,76)+E(150,30,210,76)+E(90,76,60,122)+E(90,76,120,122)+E(210,76,180,122)
  +ND(150,30,"1",true)+ND(90,76,"3")+ND(210,76,"2")+ND(60,122,"7")+ND(120,122,"4")+ND(180,122,"5")
  +T(174,26,"le plus prioritaire","ta","start")
  +T(390,84,"le même, en tableau","tm")+cells(300,94,30,26,["1","3","2","7","4","5"],[0])
  +T(120,154,"arbre","tm"),
  `Un tas minimum (valeurs d'exemple) : chaque parent passe avant ses enfants, et l'arbre se range étage par étage dans un tableau. Seul le sommet est garanti, le reste n'est pas trié.`],
"graph": [150,
  E(60,40,170,40)+E(60,40,60,116)+E(170,40,60,116)+E(60,116,170,116,"a")
  +ND(60,40,"A")+ND(170,40,"B")+ND(60,116,"C")+ND(170,116,"D",true)
  +T(115,146,"sommets et arêtes","tm")
  +T(280,30,"liste d'adjacence","tm","start")
  +T(280,56,"A : B, C","","start")+T(280,78,"B : A, C","","start")+T(280,100,"C : A, B, D","","start")+T(280,122,"D : C","ta","start"),
  `Le même graphe, dessiné puis stocké : chaque sommet garde la liste de ses voisins. D n'a qu'une arête, donc un seul voisin.`],
"trie": [170,
  E(260,18,260,52,"a","",5)+L(250,62,210,84,"a","")+L(270,62,310,84,"","")+L(192,104,168,122,"","")+L(208,104,232,122,"","")+L(320,106,320,118,"","")
  +C(260,14,5,"f")+ND(260,52,"m",true)+ND(200,92,"e",true)+ND(320,92,"o")+ND(160,132,"r")+ND(240,132,"s")+ND(320,132,"t")
  +T(160,164,"mer")+T(240,164,"mes")+T(320,164,"mot")
  +T(180,56,"préfixe partagé","ta","end"),
  `Trois mots rangés lettre par lettre. « mer » et « mes » partagent le chemin m, e ; les trois partagent le m.`],
"b-tree": [150,
  L(232,52,100,94,"","")+L(260,52,260,94,"a","")+L(288,52,420,94,"","")
  +box(205,24,110,28,"20 | 40")+box(30,94,140,28,"5 | 10 | 15")+box(190,94,140,28,"25 | 30 | 35","a")+box(350,94,140,28,"45 | 50 | 60")
  +T(100,82,"&lt; 20","tm","end")+T(252,80,"20 à 40","ta","end")+T(424,82,"&gt; 40","tm","start")
  +T(260,142,"un nœud = une page du disque","tm"),
  `Chaque nœud porte plusieurs clés et plusieurs enfants, donc l'arbre reste plat. Chercher 30 ne lit qu'un nœud par étage (clés d'exemple).`],
"sorting (quicksort / merge sort)": [150,
  T(125,16,"tri rapide","tm")+cells(55,26,28,24,["4","7","1","6","3"],[0])+T(48,43,"pivot","ta","end")
  +L(125,54,125,84)+cells(41,90,28,24,["1","3"])+cells(111,90,28,24,["4"],[0])+cells(153,90,28,24,["7","6"])
  +T(69,134,"plus petits","tm")+T(181,134,"plus grands","tm")
  +L(265,8,265,142,"lm d","")
  +T(390,16,"tri fusion","tm")+cells(300,26,28,24,["1","4","7"])+cells(424,26,28,24,["3","6"])
  +L(342,52,376,86)+L(452,52,406,86)+cells(320,90,28,24,["1","3","4","6","7"])
  +T(390,134,"deux moitiés triées, fusionnées","tm"),
  `Le tri rapide range les plus petits que le pivot d'un côté, les plus grands de l'autre, puis recommence sur chaque côté. Le tri fusion trie deux moitiés à part, puis les fusionne.`],
"topological sort": [160,
  T(120,14,"dépendances","tm")
  +E(50,84,120,44,"","k")+E(50,84,120,124,"","k")+E(120,44,190,84,"","k")+E(120,124,190,84,"","k")
  +ND(50,84,"A")+ND(120,44,"B")+ND(120,124,"C")+ND(190,84,"D")
  +T(380,14,"un ordre valide","ta")
  +E(290,90,350,90,"a","a")+E(410,90,470,90,"a","a")+P("M298 78 Q350 34 401 76","a","a")+P("M358 102 Q410 146 461 104","a","a")
  +ND(290,90,"A")+ND(350,90,"B")+ND(410,90,"C")+ND(470,90,"D"),
  `Une flèche va d'une tâche vers celle qui en dépend. Dans un ordre topologique, toutes les flèches pointent dans le même sens ; A, C, B, D conviendrait aussi.`],
"dynamic programming": [124,
  T(20,82,"table","","start")+cells(106,62,44,30,["0","1","1","2","3","5","8"],[6])
  +[0,1,2,3,4,5,6].map(i=>T(128+44*i,110,"F"+i,"tm")).join("")
  +P("M304 60 Q348 22 388 56","a","a")+P("M348 60 Q372 40 384 56","a","a")
  +T(416,44,"3 + 5","ta","start")+T(190,30,"chaque case : calculée une fois","tm"),
  `Exemple de la suite de Fibonacci : chaque case est un sous-problème, résolu une seule fois, et la suivante se construit à partir des réponses déjà gardées.`],
"memoization": [160,
  L(240,38,170,62,"","")+L(280,38,350,62,"a","")+L(140,86,110,110,"","")+L(180,86,210,110,"","")
  +box(232,14,56,24,"f(4)")+box(132,62,56,24,"f(3)")+box(332,62,56,24,"f(2)","a")+box(72,110,56,24,"f(2)")+box(192,110,56,24,"f(1)")
  +T(400,72,"déjà calculé :","ta","start")+T(400,88,"lu dans le cache","ta","start")
  +T(100,152,"calculé, puis gardé","tm"),
  `Le deuxième appel de f(2) a les mêmes arguments que le premier : son résultat est relu dans le cache au lieu d'être recalculé (fonction récursive d'exemple).`],
"greedy algorithm": [124,
  T(20,48,"glouton","","start")+R(110,30,200,26)+R(310,30,50,26)+R(360,30,50,26)+T(210,48,"4")+T(335,48,"1")+T(385,48,"1")
  +T(20,98,"optimal","ta","start")+R(110,80,150,26,"hs")+R(260,80,150,26,"hs")+T(185,98,"3","ta")+T(335,98,"3","ta")
  +T(424,48,"3 pièces","","start")+T(424,98,"2 pièces","ta","start")+T(260,20,"rendre 6","tm"),
  `Rendre 6 avec des pièces de 4, 3 et 1 : prendre chaque fois la plus grosse pièce possible donne trois pièces, alors que deux suffisent.`],
"backtracking": [160,
  E(260,26,150,72)+L(140,86,108,108,"lm d","")+L(160,86,192,108,"lm d","")
  +E(260,26,370,72,"a")+E(370,72,320,120)+E(370,72,420,120,"a")
  +C(260,26,14)+C(150,72,14)+T(150,76,"×")+C(100,120,12,"s lm d")+C(200,120,12,"s lm d")
  +C(370,72,14,"hs")+C(320,120,14)+T(320,124,"×")+C(420,120,14,"hs")+T(420,124,"✓","ta")
  +T(126,60,"impasse","tm","end")+T(150,152,"jamais exploré","tm")+T(320,152,"impasse","tm")+T(420,152,"solution","ta"),
  `Chaque étage est un choix. Dès qu'un choix mène à une impasse (×), on l'annule et on essaie le suivant, sans explorer ce qui se trouve dessous.`],
"amortized complexity": [160,
  AX(56,130,500,14)+costs.map((c,i)=>R(70+40*i,130-12*c,24,12*c,c>1?"hs":"f")).join("")
  +L(56,100,476,100,"d","")+T(324,92,"coût moyen")
  +T(242,62,"recopie","ta")+T(20,16,"coût","tm","start")+T(500,150,"ajouts successifs","tm","end"),
  `Ajouts en fin de tableau dynamique dont la capacité double (départ à 1). Les recopies sont chères mais de plus en plus espacées : le coût moyen par ajout reste constant.`],
"union-find": [160,
  T(120,14,"avant","tm")+E(50,110,80,62,"","k")+E(110,110,80,62,"","k")+E(190,110,190,62,"","k")
  +ND(80,62,"A")+ND(50,110,"B")+ND(110,110,"C")+ND(190,62,"D")+ND(190,110,"E")
  +L(250,20,250,150,"lm d","")
  +T(390,14,"après union(C, E)","tm")+E(320,88,370,44,"","k")+E(370,88,370,44,"","k")+E(420,88,370,44,"a","a")+E(420,132,420,88,"","k")
  +ND(370,44,"A",true)+ND(320,88,"B")+ND(370,88,"C")+ND(420,88,"D")+ND(420,132,"E")
  +T(392,40,"représentant","ta","start"),
  `Chaque groupe est un arbre dont la racine sert de représentant. Fusionner deux groupes, c'est accrocher une racine sous l'autre : A représente désormais les cinq éléments.`],
};
