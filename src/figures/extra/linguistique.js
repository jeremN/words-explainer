import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"arbitraire du signe":[140,
  L(168,70,328,36,"a d","")+L(168,70,328,70,"a d","")+L(168,70,328,104,"a d","")
  +P("M60 64 Q48 56 50 44","","")+L(68,80,68,98,"","")+L(76,80,76,98,"","")+L(96,80,96,98,"","")+L(104,80,104,98,"","")
  +R(60,60,52,22,"n",8)+R(124,54,13,8,"n",3)+C(118,54,11,"n")+PG("110,46 112,34 120,44","n")+C(121,52,1.5,"f")
  +box(330,22,100,28,"chien")+box(330,56,100,28,"dog")+box(330,90,100,28,"Hund")
  +T(440,40,"français","tm","start")+T(440,74,"anglais","tm","start")+T(440,108,"allemand","tm","start")
  +T(236,36,"convention","ta")+T(86,124,"le même animal","tm"),
  `Rien dans l'animal n'appelle un son plutôt qu'un autre : chaque langue le nomme par une convention partagée entre ses locuteurs.`],
"phonème":[124,
  L(172,58,172,74,"a w3","")+L(246,41,298,41)+L(246,91,298,91)
  +box(150,26,44,30,"/p/","a")+box(198,26,44,30,"/ɛ̃/")+box(150,76,44,30,"/b/","a")+box(198,76,44,30,"/ɛ̃/")
  +T(308,45,"« pain »","","start")+T(308,95,"« bain »","","start")
  +T(138,70,"un son change","ta","end")+T(336,70,"≠","ta")+T(384,70,"le sens change","tm","start"),
  `Remplacer /p/ par /b/ suffit à changer de mot : en français, ce sont donc deux phonèmes distincts.`],
"arbre syntaxique":[170,
  L(250,26,190,44,"","")+L(270,26,440,44,"","")
  +L(170,62,52,144,"","")+L(180,62,102,144,"","")+L(195,62,250,84,"","")
  +L(240,102,192,144,"","")+L(256,102,288,116,"","")+L(284,134,256,144,"","")+L(296,134,322,144,"","")
  +L(440,62,440,144,"","")+L(34,164,350,164,"a w3","")
  +T(260,22,"phrase")+T(180,58,"groupe nominal sujet","ta")+T(440,58,"groupe verbal")+T(250,98,"groupe prép.","tm")+T(290,130,"GN","tm")
  +T(50,158,"le")+T(100,158,"chat")+T(190,158,"de")+T(255,158,"la")+T(322,158,"voisine")+T(440,158,"dort"),
  `Les mots se regroupent en constituants emboîtés : c'est tout le groupe « le chat de la voisine » qui est sujet de « dort ».`],
"famille de langues":[160,
  L(240,36,150,60,"d","")+L(270,36,308,124,"d","")+L(280,36,386,124,"d","")+L(290,36,462,124,"d","")
  +L(125,86,60,124,"a","")+L(142,86,142,124,"a","")+L(159,86,224,124,"a","")
  +box(190,10,140,26,"indo-européen")+box(102,60,80,26,"latin","a")
  +[[60,"français"],[142,"espagnol"],[224,"roumain"],[308,"hindi"],[386,"russe"],[462,"anglais"]].map(([x,w])=>box(x-36,124,72,26,w)).join(""),
  `Le français, l'espagnol et le roumain descendent du latin, lui-même issu de l'indo-européen comme le hindi, le russe ou l'anglais. En pointillé, les étapes intermédiaires ne sont pas montrées.`],
"loi phonétique":[126,
  R(138,36,10,50,"as")+R(338,36,17,50,"as")
  +L(212,50,322,50)+L(212,76,322,76)
  +T(140,24,"latin","tm","start")+T(340,24,"français","tm","start")
  +T(139,54,"cantare","","start")+T(339,54,"chanter","","start")+T(139,80,"caballus","","start")+T(339,80,"cheval","","start")
  +T(260,112,"/k/ devant /a/ → « ch », dans tous les mots","ta"),
  `Le changement est régulier : dans les mêmes conditions, le même son évolue de la même façon dans tous les mots.`],
"acquisition du langage":[150,
  P("M50 110 H160 V88 H260 V66 H360","","")+P("M360 66 V44 H470","a w3","")+L(50,126,470,126)
  +T(105,102,"babillage")+T(210,80,"premiers mots")+T(310,58,"phrases")+T(415,36,"grammaire","ta")
  +T(50,144,"âge","tm","start")+T(415,144,"vers 4-5 ans","ta"),
  `Les étapes se suivent dans le même ordre d'une langue à l'autre, et l'essentiel de la grammaire est en place vers quatre ou cinq ans. Seul ce dernier repère est daté ; la largeur des marches est arbitraire.`],
"implicature":[140,
  [0,1,2,3,4,5].map(i=>C(140+20*i,62,6,i<3?"f":"n")+C(140+20*i,96,6,"f")).join("")
  +T(20,20,"« certains étudiants ont réussi »","","start")
  +T(330,40,"dit","tm")+T(430,40,"compris","ta")
  +T(20,66,"une partie","","start")+T(20,100,"tous","","start")
  +T(330,66,"possible")+T(330,100,"possible")+T(430,66,"oui")+T(430,100,"écarté","ta")
  +T(260,130,"implicature : « pas tous »","ta"),
  `Littéralement, la phrase reste vraie si tous ont réussi. L'auditeur comprend pourtant « pas tous » : si c'était le cas, le locuteur l'aurait dit.`],
};
