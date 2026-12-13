import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"séparation des pouvoirs": [150,
  L(200,46,112,102,"a","a")+L(135,104,223,48,"a","a")+L(320,46,408,102,"a","a")+L(385,104,297,48,"a","a")
  +L(180,114,338,114,"a","a")+L(340,126,182,126,"a","a")
  +box(160,14,200,32,"législatif : fait la loi")+box(30,104,150,32,"exécutif : exécute")+box(340,104,150,32,"judiciaire : juge")
  +T(260,80,"freins et","ta")+T(260,96,"contrepoids","ta"),
  `Trois organes distincts pour trois pouvoirs. Dans la version américaine, chacun dispose de moyens de bloquer les deux autres.`],
"non bis in idem": [150,
  T(20,44,"États-Unis","","start")+L(220,40,268,40)+box(110,26,110,28,"acquittement")+box(270,26,120,28,"définitif","a")+T(400,44,"pas d'appel","tm","start")
  +T(20,104,"France","","start")+L(220,100,248,100)+L(370,100,398,100)+box(110,86,110,28,"acquittement")
  +R(250,86,120,28,"n d",4)+T(310,104,"appel possible")+box(400,86,100,28,"définitif","a")
  +T(260,136,"la règle joue une fois le jugement définitif","ta"),
  `Aux États-Unis, l'acquittement par un jury est aussitôt définitif. En France, le parquet peut encore faire appel : la règle ne joue qu'une fois les recours épuisés.`],
"procédures accusatoire et inquisitoire": [160,
  L(260,12,260,150,"d lm","")
  +T(135,18,"accusatoire","tm")+L(75,100,113,61,"a","a")+L(195,100,157,61,"a","a")
  +box(80,30,110,28,"juge arbitre")+box(25,100,100,28,"accusation")+box(145,100,100,28,"défense")
  +T(135,90,"preuves","ta")+T(135,148,"les parties s'affrontent","tm")
  +T(385,18,"inquisitoire","tm")+L(385,58,385,98,"a","a")
  +box(335,30,100,28,"juge")+box(335,100,100,28,"preuves")
  +T(393,82,"cherche","ta","start")+T(385,148,"le juge mène la recherche","tm"),
  `Qui rassemble les preuves ? Dans le modèle accusatoire, les parties, devant un juge arbitre ; dans le modèle inquisitoire, le juge lui-même.`],
"contrôle de constitutionnalité": [160,
  T(20,44,"États-Unis","","start")+L(200,40,418,40)+box(110,26,90,28,"loi")+box(420,26,80,28,"procès","a")
  +T(500,72,"tout tribunal peut l'écarter","ta","end")
  +T(20,104,"France","","start")+L(200,100,258,100)+L(370,100,418,100)
  +P("M229 100 V142 H255","a","a")+P("M460 114 V142 H435","a","a")+C(229,100,4,"af")
  +box(110,86,90,28,"loi votée")+box(260,86,110,28,"promulgation")+box(420,86,80,28,"procès")
  +T(221,130,"avant","ta","end")+T(468,132,"QPC","ta","start")+T(345,146,"Conseil constitutionnel","ta"),
  `Aux États-Unis, tout tribunal peut écarter une loi à l'occasion d'un procès. En France, seul le Conseil constitutionnel le peut, saisi avant la promulgation ou par une QPC pendant un procès.`],
"présomption d'innocence et charge de la preuve": [142,
  R(60,54,400,22,"n")+R(60,54,230,22,"hs")+L(400,44,400,86,"w3","")
  +L(60,92,286,92,"a","a")+L(296,92,396,92,"d","")
  +T(60,44,"présumé innocent","tm","start")+T(400,36,"culpabilité établie")
  +T(173,110,"preuves de l'accusation","ta")+T(346,110,"doute restant","tm")
  +T(260,134,"tant que le seuil n'est pas atteint : acquittement","tm"),
  `On part de l'innocence, et c'est à l'accusation d'apporter assez de preuves pour atteindre le seuil. S'il reste un doute, il profite à l'accusé.`],
};
