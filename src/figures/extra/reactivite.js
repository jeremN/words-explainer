import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"perceived latency": [146,
  L(130,40,380,40,"lm","")+L(130,92,380,92,"lm","")+L(130,112,130,124,"","")+L(380,112,380,124,"","")+L(130,118,380,118,"","")
  +C(130,40,5,"f")+C(380,40,5,"f")+C(130,92,5,"f")+C(380,92,5,"f")+L(150,82,150,102,"a w3","")
  +T(20,44,"sans retour","","start")+T(20,96,"avec retour","","start")
  +T(130,24,"clic","tm")+T(380,24,"résultat","tm")+T(158,80,"réponse visuelle","ta","start")
  +T(394,44,"paraît lent","tm","start")+T(394,96,"paraît rapide","ta","start")
  +T(255,138,"même délai mesuré","tm"),
  `La même opération, aussi longue dans les deux cas. Avec une réponse visuelle immédiate, l'attente ressentie est plus courte que le délai mesuré.`],
"graceful degradation": [150,
  AX(60,124,490,20)
  +L(250,124,250,24,"d lm","")+P("M250 50 V122","d","")
  +P("M60 50 H250 V86 H484","a w3","")
  +T(66,40,"service complet","tm","start")+T(250,16,"un composant tombe","tm")
  +T(370,78,"moins, mais ça marche","ta")+T(258,116,"plus rien","tm","start")
  +T(490,142,"temps →","tm","end"),
  `Quand un composant tombe, ce que le produit offre descend d'un cran (trait plein) au lieu de s'effondrer (pointillé).`],
"progressive enhancement": [150,
  AX(60,124,490,20)
  +R(61,92,423,32,"as")+P("M60 92 H200 V66 H340 V40 H484","w3","")
  +T(130,112,"base : partout","ta")+T(270,58,"+ amélioration","tm")+T(412,32,"+ amélioration","tm")
  +T(66,24,"expérience","tm","start")+T(490,142,"ce que le navigateur supporte →","tm","end"),
  `Le socle fonctionne sur tous les appareils ; chaque amélioration ne s'ajoute que là où elle est supportée.`],
"instant feedback": [112,
  R(40,52,110,16,"as")+L(40,60,490,60)+[150,290,430].map(x=>L(x,50,x,70,"","")).join("")
  +C(40,60,5,"f")+C(100,60,5,"af")+C(360,60,5,"n")
  +T(40,24,"réaction visible","ta","start")+T(360,24,"vrai résultat, plus tard","tm")
  +T(150,42,"0,1 s","tm")+T(290,42,"1 s","tm")+T(430,42,"10 s","tm")
  +T(40,88,"clic","tm")+T(150,104,"paraît instantané","ta")+T(290,88,"garde le fil","tm")+T(430,104,"perd l'attention","tm"),
  `Les seuils de Jakob Nielsen. Une réaction visible avant 0,1 s environ paraît instantanée, même si le vrai résultat arrive plus tard. Échelle non linéaire.`],
"prefetching": [150,
  L(110,44,490,44,"lm","")+L(110,104,490,104,"lm","")+L(260,20,260,124,"d lm","")
  +L(260,44,350,44,"w","")+L(170,104,260,104,"a w","")
  +C(260,44,5,"f")+C(350,44,5,"f")+C(170,104,5,"af")+C(260,104,5,"f")
  +T(20,48,"sans","","start")+T(20,108,"avec","ta","start")
  +T(252,34,"clic","tm","end")+T(305,66,"chargement","tm")+T(358,34,"page affichée","tm","start")
  +T(170,92,"survol","ta")+T(215,126,"chargement","ta")+T(268,92,"clic : page déjà prête","ta","start")
  +T(490,144,"temps →","tm","end"),
  `Sans préchargement, le chargement commence au clic. Avec, il commence dès que le besoin est probable (ici au survol du lien) : au clic, la page est déjà là.`],
"loading masking (corridors, elevators, fades)": [150,
  L(270,24,270,112,"d lm","")+L(380,24,380,112,"d lm","")+L(270,116,380,116,"w","")
  +box(150,24,120,26,"jeu")+R(270,24,110,26,"s d")+T(325,41,"écran fixe","tm")+box(380,24,110,26,"jeu")
  +box(150,68,120,26,"jeu")+box(270,68,110,26,"ascenseur","a")+box(380,68,110,26,"jeu")
  +T(20,41,"écran d'attente","tm","start")+T(20,85,"masqué","ta","start")
  +T(325,138,"chargement en cours","tm"),
  `Le même chargement, deux habillages : un écran d'attente qui interrompt le jeu, ou un moment qui reste jouable (ascenseur, couloir étroit) et le cache.`],
};
