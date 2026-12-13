import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"cloudflare": [150,
  T(80,14,"utilisateurs","tm")+T(255,14,"réseau Cloudflare","ta")
  +[36,80,124].map((y,i)=>C(80,y,6,"f")+L(90,y,192,y)+L(314,y,406,[70,80,90][i],"d")+box(196,y-14,118,28,"serveur proche","a")).join("")
  +box(410,62,90,36,"ton site"),
  `Chaque utilisateur est servi par un serveur du réseau proche de lui, placé devant ton site : cache, DNS, protection contre les attaques, et aussi exécution de code.`],
};
