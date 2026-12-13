import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
/* Ellipse de Kepler : Soleil au foyer gauche, E = anomalie excentrique (0 au plus près). */
const KA=100,KB=58,KX=230,KY=70,KE=Math.sqrt(1-KB*KB/(KA*KA));
const kp=E=>r1(KX-KA*Math.cos(E))+","+r1(KY-KB*Math.sin(E));
const sect=(E0,E1,c)=>{let p=r1(KX-KA*KE)+","+KY;for(let i=0;i<=24;i++)p+=" "+kp(E0+(E1-E0)*i/24);return PG(p,c);};
/* Aires égales : aire balayée proportionnelle à E - e·sin E. */
const E2=0.25,target=E2+KE*Math.sin(E2);
let E1=1;for(let i=0;i<60;i++)E1=target+KE*Math.sin(E1);
export default {
"transit d'exoplanète": [166,
  [130,260,390].map(x=>C(x,40,22,"n")).join("")+C(92,40,5,"f")+C(260,40,5,"af")+C(428,40,5,"f")
  +L(40,110,222,110,"","")+P("M222 110 L232 128 H288 L298 110","a w3","")+L(298,110,480,110,"","")
  +L(260,66,260,104,"d a","")
  +T(40,98,"luminosité de l'étoile","tm","start")+T(260,148,"baisse pendant le passage","ta")+T(480,128,"temps","tm","end"),
  `Quand la planète passe devant son étoile, elle en masque une petite partie et la luminosité mesurée baisse légèrement. Baisse exagérée sur le dessin.`],
"lois de kepler": [156,
  sect(-E1,E1,"hs")+sect(Math.PI-E2,Math.PI+E2,"hs")
  +`<ellipse class="s" cx="${KX}" cy="${KY}" rx="${KA}" ry="${KB}"/>`
  +C(r1(KX-KA*KE),KY,5,"f")
  +T(120,74,"près : rapide","tm","end")+T(340,74,"loin : lente","tm","start")
  +T(190,104,"Soleil","tm","start")+T(230,148,"aires égales en des temps égaux","ta"),
  `L'orbite est une ellipse dont le Soleil occupe un foyer. Les deux secteurs ont la même aire : la planète parcourt un arc bien plus long quand elle est près du Soleil.`],
"marées": [160,
  `<ellipse class="hs" cx="200" cy="72" rx="62" ry="41"/>`+C(200,72,36,"n")+T(200,76,"Terre")
  +C(440,72,12,"n")+T(440,102,"Lune","tm")
  +L(348,72,420,72)+T(384,62,"attraction","tm")
  +T(130,76,"bourrelet","ta","end")+T(270,76,"bourrelet","ta","start")
  +P("M172 124 Q200 138 228 124")+T(200,154,"la Terre tourne sous les bourrelets","tm"),
  `L'attraction de la Lune étire les océans en deux bourrelets, l'un vers elle, l'autre à l'opposé. Déformation très exagérée.`],
"matière noire": [166,
  AX(60,140,480,14)
  +P("M60 140 C90 56 120 50 170 54 C260 64 380 96 470 108","d","")
  +P("M60 140 C90 56 120 46 180 44 L470 40","a w3","")
  +T(470,30,"vitesses mesurées","ta","end")+T(470,128,"attendu avec la seule matière visible","tm","end")
  +T(72,24,"vitesse des étoiles","tm","start")+T(480,158,"distance au centre de la galaxie","tm","end"),
  `Loin du centre d'une galaxie, les étoiles devraient ralentir. Elles gardent pourtant leur vitesse : l'écart entre les deux courbes est le plus souvent attribué à une masse invisible, la matière noire. Courbes schématiques.`],
"cycle de vie des étoiles": [164,
  L(84,74,106,74)+L(172,66,230,34)+L(172,82,230,114)+L(332,112,360,100)+L(332,124,360,136)
  +box(20,60,64,28,"nuage")+box(108,60,64,28,"étoile")
  +box(232,16,120,28,"naine blanche")+box(232,104,100,28,"supernova")
  +box(362,84,138,28,"étoile à neutrons")+box(362,124,138,28,"trou noir")
  +T(165,26,"comme le Soleil","ta")+T(165,138,"très massive","ta"),
  `Un nuage de gaz s'effondre en étoile, puis la masse de départ décide de la fin : naine blanche, ou supernova qui laisse une étoile à neutrons ou un trou noir.`],
};
