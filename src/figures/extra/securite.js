import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const row=(y,v,c)=>R(20,y,360,24,c?"hs":"n")+[30,100,190,310].map((x,i)=>T(x,y+16,v[i],c?"ta":"","start")).join("");
export default {
"audit log": [150,
  [30,100,190,310].map((x,i)=>T(x,24,["qui","quoi","sur quoi","quand"][i],"tm","start")).join("")
  +row(32,["léa","crée","clé API","09:02"])+row(58,["sam","lit","dossier 12","09:15"])+row(84,["léa","supprime","clé API","09:40"],true)
  +T(392,62,"lignes figées","tm","start")+T(392,100,"ajout seul","ta","start")
  +T(200,136,"rien n'est modifié ni purgé","tm"),
  `Chaque action ajoute une ligne à la fin : qui, quoi, sur quoi, quand. Les lignes déjà écrites ne bougent plus, ce qui en fait une preuve (entrées d'exemple).`],
"pii/secret redaction": [130,
  T(20,36,"avant","tm","start")+T(90,36,"email=","","start")+T(136,36,"lea@exemple.fr","ta","start")+T(270,36,"token=","","start")+T(316,36,"sk_live_9f2a","ta","start")
  +L(250,46,250,66,"a","a")+T(262,60,"masquage","ta","start")
  +T(20,92,"après","tm","start")+T(90,92,"email=","","start")+R(136,80,102,16,"f")+T(270,92,"token=","","start")+R(316,80,88,16,"f")
  +T(260,120,"vers les journaux, les traces, un prompt","tm"),
  `Les données personnelles et les secrets sont masqués avant que la ligne ne parte vers les journaux, les traces, un prompt ou un tiers (valeurs fictives).`],
};
