import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const cells=(x,y,ts,w=34,h=18,hi=-1)=>ts.map((t,i)=>R(x+w*i,y,w,h,i===hi?"hs":"n")+(t?T(x+w*i+w/2,y+h/2+4,t,i===hi?"ta":""):"")).join("");
const used=(y,bs)=>bs.map(([x,w])=>R(x,y,w-2,22,"f")).join("");
const stack=(x,ts,hi)=>L(x-4,96,x+74,96,"","")+ts.map((t,i)=>box(x,70-24*i,70,22,t,hi?"a":"")).join("");
export default {
"archetype storage / sparse sets":[170,
  L(262,10,262,160,"d lm","")
  +T(20,20,"archétypes : tables","tm","start")
  +T(20,47,"id","tm","start")+T(20,65,"Pos","","start")+T(20,83,"Vit","","start")
  +cells(60,34,["e1","e2","e4"])+cells(60,52,["","",""])+cells(60,70,["","",""])
  +T(20,125,"id","tm","start")+T(20,143,"Pos","","start")
  +cells(60,112,["e3"],34,18,0)+cells(60,130,[""],34,18,0)
  +T(280,20,"sparse sets : tableaux","tm","start")
  +T(280,47,"Pos","","start")+cells(340,34,["e1","e2","e3","e4"],34,18,2)
  +T(280,77,"Vit","","start")+cells(340,64,["e1","e2","e4"])
  +L(459,112,428,85)
  +T(280,125,"index","tm","start")+cells(340,112,["0","1","·","2"],34,18,2)
  +["e1","e2","e3","e4"].map((t,i)=>T(357+34*i,146,t,i===2?"ta":"tm")).join(""),
  `Quatre entités : e1, e2 et e4 ont Pos et Vit, e3 (en orange) n'a que Pos. À gauche, e3 vit dans une autre table. À droite, elle est simplement absente du tableau Vit, et un index dit où trouver les autres (e4 est à la position 2).`],
"arena / stack / free-list allocators":[166,
  T(20,51,"arena","","start")+R(130,36,370,22,"n")+used(36,[[130,60],[190,90],[280,50]])
  +L(332,16,332,34,"a","a")+T(344,28,"libère tout d'un coup","tm","start")
  +T(20,99,"pile","","start")+R(130,84,370,22,"n")+used(84,[[130,60],[190,90],[280,50]])
  +L(332,64,332,82,"a","a")+T(344,76,"libère le dernier","tm","start")
  +T(20,147,"free list","","start")+R(130,132,370,22,"n")+used(132,[[130,60],[280,50],[370,70]])+R(190,132,88,22,"hs")
  +L(234,112,234,130,"a","a")+T(326,124,"libère dans le désordre","tm","start"),
  `Blocs pleins : mémoire occupée. La flèche orange montre où ira la prochaine allocation : au bout pour l'arena et la pile, dans un trou assez grand pour la free list.`],
"scene graph / transform hierarchy":[150,
  T(20,24,"parent → enfant","tm","start")
  +[0,1,2].map(i=>L(110+120*i,54,150+120*i,54)).join("")
  +box(30,40,80,28,"corps")+box(150,40,80,28,"bras")+box(270,40,80,28,"main")+box(390,40,80,28,"épée","a")
  +["T1","T2","T3","T4"].map((t,i)=>T(70+120*i,86,"local "+t,"tm")).join("")
  +T(260,116,"monde(bras) = T1 × T2","tm")+T(260,138,"monde(épée) = T1 × T2 × T3 × T4","ta"),
  `Chaque nœud ne stocke que sa transformation locale, relative à son parent. Sa transformation dans le monde est le produit de toutes celles qui mènent de la racine jusqu'à lui.`],
"dirty flag":[150,
  L(260,38,120,62,"","")+L(260,38,260,62,"","")+L(260,38,400,62,"","")+L(260,86,190,110,"a","")+L(260,86,330,110,"a","")
  +box(228,14,64,24,"scène")+box(88,62,64,24,"décor")+box(228,62,64,24,"héros","a")+box(368,62,64,24,"ennemi")
  +box(158,110,64,24,"bras","a")+box(298,110,64,24,"jambe","a")
  +T(120,104,"à jour","tm")+T(400,104,"à jour","tm")+T(222,78,"déplacé","ta","end")+T(372,126,"à recalculer","ta","start"),
  `Le héros a bougé : le drapeau est levé sur lui et sur ses descendants (en orange). Leur matrice monde ne sera recalculée que lorsqu'on la demandera. Le reste de l'arbre n'est pas touché.`],
"frame graph / render graph":[164,
  L(116,35,176,54)+L(116,85,176,66)+L(272,60,322,60)+L(392,60,430,60)+L(116,92,176,116,"a d","a")
  +box(20,22,96,26,"ombres")+box(20,72,96,26,"G-buffer")+box(176,47,96,26,"éclairage")+box(322,47,70,26,"post")+box(430,47,70,26,"écran")
  +R(176,108,96,26,"n a d",4)+T(224,125,"debug","ta")
  +T(224,154,"retirée : personne ne lit sa sortie","ta"),
  `Chaque passe déclare ce qu'elle lit et ce qu'elle écrit. Le graphe donne l'ordre d'exécution, et une passe dont la sortie n'atteint jamais l'écran (ici « debug ») est retirée avant l'exécution.`],
"system scheduling":[146,
  T(20,47,"cœur 1","tm","start")+T(20,91,"cœur 2","tm","start")
  +L(90,128,500,128,"lm","")+T(500,142,"temps →","tm","end")
  +L(200,50,262,73,"a","a")
  +box(90,30,110,26,"mouvement")+box(90,74,110,26,"animation")+box(250,74,110,26,"collisions","a")
  +T(145,22,"écrit Position","tm")+T(145,118,"écrit Pose","tm")+T(305,118,"lit Position","ta"),
  `Mouvement et animation n'écrivent pas les mêmes données : ils tournent en même temps sur deux cœurs. Collisions lit ce que mouvement écrit : il doit attendre sa fin.`],
"undo / redo stack":[124,
  stack(40,["action 1","action 2","action 3"])+stack(130,[])
  +L(226,60,296,60)+T(261,50,"Ctrl+Z","tm")
  +stack(320,["action 1","action 2"])+stack(410,["action 3"],1)
  +T(75,114,"annuler","tm")+T(165,114,"rétablir","tm")+T(355,114,"annuler","tm")+T(445,114,"rétablir","tm"),
  `Annuler dépile la dernière action, la défait et la pose sur la pile « rétablir » (en orange). Une action nouvelle viderait cette seconde pile.`],
"rectangle packing (atlas packing)":[170,
  R(60,16,160,130,"n")
  +R(60,86,70,60,"n")+R(130,96,50,50,"n")+R(180,106,40,40,"n")+R(60,46,40,40,"n")+R(130,66,50,30,"n")+R(180,76,40,30,"n")
  +R(100,62,30,24,"hs")
  +P("M60 46 H100 V86 H130 V66 H180 V76 H220","a w3","")
  +R(330,70,30,24,"n d")+T(370,86,"suivant","tm","start")
  +P("M345 68 C345 0 115 -6 115 56","d","k")
  +T(228,80,"skyline","ta","start")+T(140,162,"atlas","tm"),
  `Méthode skyline : on ne retient que le contour supérieur des rectangles déjà posés (trait orange), et on pose le rectangle suivant le plus bas possible sur ce contour.`],
"generational index":[150,
  T(210,26,"case","tm","end")+T(210,51,"objet","tm","end")+T(210,74,"génération","tm","end")
  +[0,1,2,3].map(i=>T(254+68*i,26,""+i,"tm")).join("")
  +cells(220,34,["rocher","arbre","ennemi B","coffre"],68,24)+cells(220,58,["1","1","2","1"],68,22,2)
  +L(150,96,336,82,"a d","a")+L(150,130,372,82)
  +T(20,100,"handle {2, gén 1}","ta","start")+T(392,106,"1 ≠ 2 : périmé","ta","start")
  +T(20,134,"handle {2, gén 2}","","start")+T(300,140,"2 = 2 : valide","tm","start"),
  `La case 2 a été libérée puis réutilisée : sa génération est passée de 1 à 2. Le vieux handle porte encore la génération 1, donc la comparaison échoue et on sait que son objet a disparu.`],
};
