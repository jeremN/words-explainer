import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const tk=(xs,y,c="")=>xs.map(x=>L(x,y-10,x,y+10,c,"")).join("");
export default {
"rubber-banding (network)": [150,
  AX(60,120,480,20)+P("M60 110 L300 80 L470 58","d","")+P("M60 110 L300 40 V80","a w3","a")
  +T(72,44,"prédiction du client","ta","start")+T(312,44,"ramené en arrière","ta","start")+T(476,84,"serveur","tm","end")
  +T(480,138,"temps","tm","end")+T(20,14,"position","tm","start"),
  `La position prédite par le client s'écarte de celle du serveur. Quand l'écart devient trop grand, le personnage est ramené d'un coup en arrière.`],
"extrapolation / dead reckoning": [136,
  P("M80 90 L150 80 L220 70","","")+L(220,70,430,40,"a d","a")
  +[[80,90],[150,80]].map(([x,y])=>C(x,y,5,"f")).join("")+C(220,70,6,"f")+C(290,60,5,"hs")+C(360,50,5,"hs")
  +T(115,112,"positions reçues","tm")+T(226,48,"dernière connue","","end")+T(396,26,"prolongée","ta")
  +T(360,90,"en attendant des nouvelles","tm"),
  `Sans nouvelles, on prolonge la trajectoire à partir de la dernière position et de la dernière vitesse connues.`],
"tick rate": [136,
  L(110,40,470,40,"lm","")+L(110,84,470,84,"lm","")
  +tk(Array.from({length:9},(_,i)=>110+45*i),40)+tk(Array.from({length:17},(_,i)=>110+22.5*i),84,"a")
  +L(110,112,470,112,"","")+L(110,106,110,118,"","")+L(470,106,470,118,"","")
  +T(20,44,"taux bas","","start")+T(20,88,"taux haut","ta","start")+T(290,130,"une seconde","tm"),
  `Chaque trait est un pas de simulation du serveur. Un taux deux fois plus élevé, c'est deux fois plus de pas dans la même seconde. Nombres de traits illustratifs.`],
"snapshot compression / delta encoding": [132,
  Array.from({length:8},(_,i)=>R(110+44*i,22,40,30,"n")+R(124+44*i,31,12,12,"f")).join("")
  +Array.from({length:8},(_,i)=>i===2||i===5?R(110+44*i,70,40,30,"hs")+R(124+44*i,79,12,12,"af"):R(110+44*i,70,40,30,"s d lm")).join("")
  +T(20,42,"complet","","start")+T(20,90,"delta","ta","start")+T(284,122,"seul ce qui a changé depuis le dernier état confirmé","tm"),
  `Au lieu de renvoyer tout l'état, le serveur n'envoie que les valeurs qui ont changé depuis le dernier état que le client a confirmé.`],
"clock synchronization": [158,
  L(110,48,490,48,"","")+L(110,104,490,104,"","")+L(300,40,300,136,"a d","")
  +[0,1,2,3,4,5].map(i=>L(120+60*i,42,120+60*i,54,"","")+T(120+60*i,32,String(i),"tm")+L(144+60*i,98,144+60*i,110,"","")+T(144+60*i,126,String(i),"tm")).join("")
  +L(300,76,324,76,"a w3","")+T(334,80,"décalage","ta","start")
  +T(20,52,"client","","start")+T(20,108,"serveur","","start")+T(300,152,"même instant","ta"),
  `Au même instant, les deux horloges n'affichent pas la même heure. Estimer ce décalage permet aux deux de parler du même moment. Graduations d'exemple.`],
"input-to-photon latency": [116,
  R(60,36,110,30,"n")+R(170,36,80,30,"n")+R(250,36,90,30,"n")+R(340,36,120,30,"n")
  +L(60,86,460,86,"a w3","")+L(60,80,60,92,"a","")+L(460,80,460,92,"a","")
  +T(115,55,"périphérique")+T(210,55,"jeu")+T(295,55,"rendu")+T(400,55,"affichage")
  +T(60,26,"appui","","start")+T(460,26,"le pixel change","","end")+T(260,106,"délai total","ta"),
  `Le délai ressenti est la somme de toutes les étapes entre le bouton et l'écran. Largeurs illustratives.`],
};
