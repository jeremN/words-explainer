import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const lines=(x0,x1,ys,c="lm")=>ys.map(y=>L(x0,y,x1,y,c,"")).join("");
export default {
"modal dialog":[150,
  R(110,12,300,126,"n",4)+lines(126,394,[30,46,62,78,94,110,124])
  +R(180,36,160,78,"n a",4)+L(196,56,290,56,"w3","")+L(196,70,324,70,"lm","")+box(196,84,60,20,"Non")+box(264,84,60,20,"Oui","a")
  +T(100,66,"page","tm","end")+T(100,82,"bloquée","tm","end")+T(420,66,"réponse","ta","start")+T(420,82,"requise","ta","start"),
  `Tant que la modale est ouverte, le reste de la page ne répond plus : il faut d'abord lui répondre.`],
"popover":[150,
  box(60,16,130,28,"date")+PG("118,56 132,56 125,47","hs")+R(60,55,150,84,"hs",4)
  +[0,1,2,3].map(j=>[0,1,2,3,4,5,6].map(i=>C(75+20*i,70+18*j,4,i===3&&j===1?"af":"n")).join("")).join("")
  +box(310,16,130,28,"autre champ")+T(375,64,"reste utilisable","tm")
  +T(226,106,"popover : ancré au champ,","ta","start")+T(226,122,"non modal","ta","start"),
  `Le panneau s'accroche à son déclencheur et contient des contrôles, sans bloquer le reste de la page.`],
"toast":[140,
  R(120,12,280,116,"n",4)+lines(136,384,[30,46,62,78])
  +R(256,90,134,28,"hs",4)+T(323,108,"Envoyé · Annuler","ta")
  +T(110,62,"non","tm","end")+T(110,78,"bloquant","tm","end")+T(410,102,"disparaît","tm","start")+T(410,118,"seul","tm","start"),
  `Le toast confirme l'action dans un coin, propose de l'annuler, puis s'efface sans rien demander.`],
"sheet / drawer":[150,
  R(110,12,300,126,"n",4)+lines(126,394,[30,46,62,78,94,110,124])
  +R(280,12,130,126,"hs")+L(296,36,360,36,"a w3","")+lines(296,394,[56,72,88],"a")+L(398,112,300,112,"a","a")
  +T(100,70,"page","tm","end")+T(100,86,"dessous","tm","end")+T(420,70,"glisse","ta","start")+T(420,86,"du bord","ta","start"),
  `Le panneau entre par un bord et recouvre une partie de la page, qui reste là, dessous.`],
"bottom sheet detents":[160,
  [[24,"réduit"],[60,"moitié"],[104,"presque plein"]].map(([h,t],i)=>R(95+130*i,12,70,120,"n",8)+R(95+130*i,132-h,70,h,"hs",8)+L(120+130*i,139-h,140+130*i,139-h,"a w3","")+T(130+130*i,152,t,i===1?"ta":"tm")).join(""),
  `Trois paliers d'un même panneau. Relâché entre deux, il se pose sur le plus proche.`],
"combobox":[150,
  R(40,16,200,28,"n a",4)+T(54,35,"par","","start")+L(80,23,80,37,"a","")
  +R(40,50,200,84,"n",4)+R(44,54,192,24,"as")+T(54,71,"Paris","ta","start")+T(54,97,"Parme","","start")+T(54,121,"Parthenay","","start")
  +T(262,35,"saisie libre","ta","start")+T(262,71,"suggestions filtrées","tm","start")+T(262,121,"flèches, Entrée : au clavier","tm","start"),
  `On tape, la liste se réduit aux suggestions qui correspondent, et tout se parcourt au clavier. Exemple illustratif.`],
"focus trap":[150,
  R(150,18,220,114,"n",4)
  +L(210,58,210,92,"a","a")+L(250,106,268,106,"a","a")+L(310,94,310,60,"a","a")+T(260,80,"Tab","ta")
  +box(170,34,180,24,"champ")+box(170,94,80,24,"Annuler")+box(270,94,80,24,"OK")
  +box(24,58,96,24,"lien")+box(400,58,96,24,"bouton")+T(72,104,"inatteignable","tm")+T(448,104,"inatteignable","tm"),
  `La tabulation tourne en boucle entre les contrôles de la modale et ne passe jamais à ceux de la page derrière.`],
"collision-aware positioning":[164,
  T(130,16,"assez de place","tm")+T(390,16,"débord : il change de côté","ta")
  +R(30,26,200,100,"n")+box(95,44,70,22,"ancre")+R(80,72,100,36,"hs",4)
  +R(290,26,200,100,"n")+R(340,116,100,36,"s d",4)+box(355,88,70,22,"ancre")+R(340,46,100,36,"hs",4)
  +P("M448 134 C476 120 476 80 448 66","a","a")+T(448,152,"coupé","tm","start"),
  `Près du bord, le panneau qui serait coupé en bas (pointillé) bascule au-dessus de son ancre.`],
"inline validation":[112,
  T(130,22,"pendant la frappe","tm")+R(30,34,200,28,"n",4)+T(44,53,"marie@","","start")+L(90,41,90,55,"","")
  +L(240,48,280,48)
  +T(390,22,"à la sortie du champ","ta")+R(290,34,200,28,"n a",4)+T(304,53,"marie@","","start")
  +T(130,86,"pas encore d'erreur","tm")+T(290,86,"adresse incomplète","ta","start"),
  `L'erreur ne s'affiche qu'une fois le champ quitté, juste à côté de lui.`],
"undo over confirmation":[136,
  T(130,18,"confirmer avant","tm")+R(40,30,180,90,"n",4)+T(130,58,"Supprimer ?")+box(56,82,70,24,"Annuler")+box(134,82,70,24,"OK")
  +T(390,18,"agir, puis offrir d'annuler","ta")+L(310,40,470,40,"w3","")+L(310,56,470,56,"lm d","")+L(310,72,470,72,"w3","")
  +R(310,92,160,28,"hs",4)+T(390,110,"Supprimé · Annuler","ta"),
  `À gauche, une question avant chaque action. À droite, l'action est faite tout de suite et reste annulable.`],
"disclosure / accordion":[150,
  R(110,14,300,26,"n")+PG("124,21 124,33 132,27","f")+T(142,31,"Livraison","","start")
  +R(110,44,300,26,"hs")+PG("122,52 134,52 128,60","af")+T(142,61,"Retours","ta","start")
  +R(110,70,300,40,"n")+lines(142,390,[84,96])
  +R(110,114,300,26,"n")+PG("124,121 124,133 132,127","f")+T(142,131,"Paiement","","start")
  +T(420,31,"fermé","tm","start")+T(420,61,"ouvert","ta","start"),
  `Chaque titre montre ou cache le contenu qui le suit ; plusieurs blocs de ce type forment un accordéon.`],
"segmented control":[106,
  R(140,24,240,34,"n",8)+R(223,27,74,28,"hs",6)+T(181,45,"Jour")+T(260,45,"Semaine","ta")+T(339,45,"Mois")
  +T(260,88,"un seul segment actif à la fois","tm"),
  `Des boutons collés en une seule rangée ; choisir l'un désactive les autres.`],
};
