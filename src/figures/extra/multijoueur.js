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
"deterministic lockstep": [146,
  L(110,36,490,36,"lm","")+L(110,66,490,66,"lm","")+L(400,71,400,92,"a d","")
  +[130,230,330].map(x=>C(x,36,4,"f")).join("")+[140,240].map(x=>C(x,66,4,"f")).join("")+C(400,66,5,"af")
  +R(150,92,90,26,"n")+T(195,109,"tour 1")+R(250,92,90,26,"n")+T(295,109,"tour 2")
  +R(340,92,60,26,"s a d")+T(370,109,"attente","ta")+R(400,92,90,26,"n")+T(445,109,"tour 3")
  +T(20,40,"joueur A","","start")+T(20,70,"joueur B","","start")+T(20,109,"simulation","","start")
  +T(392,84,"commande en retard","ta","end")+T(490,138,"temps →","tm","end"),
  `Chaque point est une commande qui arrive. Un tour n'est simulé que lorsque les commandes des deux joueurs sont là : celle de B pour le tour 3 tarde, tout le monde attend.`],
"state replication (authority / ownership)": [158,
  L(232,52,120,104)+L(260,52,260,104)+L(288,52,410,104)+L(70,106,208,40,"a","a")
  +box(210,22,100,30,"serveur")+box(40,106,110,30,"client A","a")+box(205,106,110,30,"client B")+box(370,106,110,30,"client C")
  +T(260,14,"autorité")+T(120,62,"commande","ta","end")+T(366,74,"état répliqué","tm","start")+T(95,152,"propriétaire","ta"),
  `Le serveur détient l'état de référence et le recopie chez tous les clients. Le client propriétaire de l'objet envoie ses commandes, mais seul le serveur modifie l'état.`],
"nat traversal / relay servers": [146,
  L(62,110,96,110,"","")+L(424,110,458,110,"","")+L(134,110,386,110,"a w3","")
  +L(113,90,215,40,"d","")+L(305,40,407,90,"d","")
  +C(50,110,12)+T(50,114,"A")+C(470,110,12)+T(470,114,"B")
  +R(96,90,34,40,"n")+T(113,114,"NAT")+R(390,90,34,40,"n")+T(407,114,"NAT")+box(215,24,90,30,"relais")
  +T(260,102,"connexion directe","ta")+T(260,76,"si elle échoue","tm"),
  `Chaque joueur est derrière un NAT. On tente d'abord une connexion directe entre les deux ; si elle échoue, le trafic passe par un serveur relais.`],
"reliable udp": [146,
  [0,1,2,3,4,5].map(i=>R(120+52*i,24,36,26,"n")+T(138+52*i,41,String(i+1))
    +(i===2?L(242,50,242,64,"a","")+R(224,80,36,26,"s d lm"):L(138+52*i,50,138+52*i,78)+R(120+52*i,80,36,26,"n")+T(138+52*i,97,String(i+1)))).join("")
  +R(432,24,36,26,"hs")+T(450,41,"3","ta")+L(450,50,450,78,"a","a")+R(432,80,36,26,"hs")+T(450,97,"3","ta")
  +T(20,41,"envoyés","","start")+T(20,97,"reçus","","start")+T(260,132,"pas d'accusé de réception pour 3 : renvoyé","ta"),
  `Chaque paquet porte un numéro et le receveur en accuse réception. Le paquet 3 s'est perdu : faute d'accusé, l'émetteur le renvoie, et les paquets suivants sont passés sans l'attendre.`],
"desync detection (checksums)": [140,
  ["7c2e","91b4","e05a","3d8f","b61c"].map((h,i)=>T(158+70*i,18,"tour "+(i+1),"tm")+R(130+70*i,28,56,24,"n")+T(158+70*i,45,h)).join("")
  +["7c2e","91b4","e05a","3d81","04f7"].map((h,i)=>R(130+70*i,84,56,24,i>2?"hs":"n")+T(158+70*i,101,h,i>2?"ta":"")+T(158+70*i,72,i>2?"≠":"=",i>2?"ta":"tm")).join("")
  +T(20,45,"machine A","","start")+T(20,101,"machine B","","start")+T(368,130,"divergence détectée au tour 4","ta"),
  `À chaque tour, les machines comparent une empreinte de leur état. Tant qu'elles sont égales, les simulations sont identiques ; la première différence signale le desync. Empreintes d'exemple.`],
"packet fragmentation / mtu": [148,
  L(60,20,210,20,"a","")+L(60,14,60,26,"a","")+L(210,14,210,26,"a","")+T(220,24,"MTU","ta","start")
  +R(60,34,330,24,"n")+T(400,50,"trop gros","tm","start")+L(225,62,225,88)
  +[0,1,2].map(i=>R(60+140*i,92,126,24,"hs")+R(60+140*i,92,16,24,"af")+T(131+140*i,109,(i+1)+"/3","ta")).join("")
  +T(260,138,"chaque fragment tient sous le MTU","tm"),
  `Un message plus gros que le MTU est découpé par le jeu en fragments numérotés, chacun assez petit pour passer, puis réassemblé à l'arrivée.`],
"connection handshake / connect tokens": [166,
  [70,260,450].map(x=>L(x,24,x,144,"lm","")).join("")
  +L(260,46,72,46)+L(70,68,258,68,"a","a")+L(260,92,448,92,"a","a")+L(450,114,262,114)+L(260,136,448,136)
  +T(70,16,"backend")+T(260,16,"client")+T(450,16,"serveur de jeu")
  +T(165,41,"login","tm")+T(165,63,"connect token","ta")+T(355,87,"demande + token","ta")+T(355,109,"défi","tm")+T(355,131,"réponse au défi","tm")
  +T(355,158,"connexion acceptée","tm"),
  `Le backend remet un jeton au joueur authentifié. Le serveur de jeu répond à la demande par un défi, et n'accepte le client que s'il le lui renvoie.`],
};
