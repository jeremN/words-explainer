import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"allégorie de la caverne":[156,
  P("M370 26 H40 Q30 26 30 36 V116 Q30 126 40 126 H370","","")
  +L(310,98,54,60,"lm d","")+L(142,92,60,70,"a","a")+P("M330 62 Q380 48 436 44","d","k")
  +R(42,50,10,20,"hs")+R(244,82,10,12,"n")
  +[150,172].map(x=>L(x,102,x,122,"","")+C(x,96,6,"n")).join("")
  +PG("301,114 310,90 319,114","n")+C(458,40,10,"n")
  +T(46,144,"ombres","ta")+T(161,144,"prisonniers","tm")+T(249,144,"objets","tm")+T(310,144,"feu","tm")+T(440,74,"monde extérieur","tm"),
  `Les prisonniers ne voient que des ombres sur le mur et les prennent pour la réalité. L'un d'eux, libéré, sort et découvre le monde extérieur.`],
"bateau de thésée":[150,
  [0,1,2,3].map(s=>{const cx=80+120*s;return L(cx,70,cx,30,"","")+PG(`${cx+3},34 ${cx+3},64 ${cx+30},64`,"n")
    +[0,1,2,3,4,5].map(i=>R(cx-36+12*i,70,12,24,i<2*s?"hs":"n")).join("")+(s<3?L(cx+46,82,cx+72,82):"");}).join("")
  +T(20,116,"planches d'origine","tm","start")+T(500,116,"tout est remplacé : le même ?","ta","end")+T(260,140,"en orange : planche remplacée","tm"),
  `On remplace les planches une à une jusqu'à la dernière. Est-ce encore le même navire ? Aucune réponse ne fait consensus.`],
"problème de l'induction":[116,
  L(30,44,288,44,"","")+L(292,44,440,44,"d","k")
  +[0,1,2,3,4,5,6,7].map(i=>C(40+34*i,70,10,"n")).join("")+C(400,70,10,"f")
  +T(159,34,"cas observés","tm")+T(366,34,"et le suivant ?","tm")+T(159,102,"tous blancs","tm")+T(400,102,"cygne noir","ta"),
  `Des cygnes tous blancs jusqu'ici ne garantissent pas que le suivant le sera : passer des cas observés à une loi générale n'est jamais certain.`],
"réfutabilité":[150,
  T(345,22,"résultats possibles d'une expérience","tm")
  +R(190,36,110,24,"n")+R(300,36,200,24,"hs")+R(190,100,310,24,"n")+L(400,74,400,63,"a","a")
  +T(20,52,"théorie réfutable","","start")+T(20,116,"compatible avec tout","","start")
  +T(245,52,"prévu")+T(400,52,"interdit par la théorie","ta")+T(400,88,"observé ici : réfutée","ta")
  +T(345,116,"tout est permis","tm")+T(345,142,"rien ne peut la contredire","tm"),
  `Une théorie scientifique annonce ce qui ne doit pas se produire, et prend ainsi le risque d'être contredite. Une théorie compatible avec tout n'apprend rien.`],
"utilitarisme":[140,
  L(50,110,200,110,"","")+L(290,110,440,110,"","")
  +[0,1,2,3,4].map(i=>R(62+26*i,80,20,30,"n")).join("")
  +[0,1,2,3].map(i=>R(302+26*i,60,20,50,"n")).join("")+R(406,104,20,6,"hs")
  +T(125,20,"action A","tm")+T(365,20,"action B","tm")
  +T(125,130,"total moindre","tm")+T(365,130,"total plus grand : préférée")+T(436,100,"sacrifié","ta","start"),
  `Chaque barre est le bien-être d'une personne, et chacune compte autant. L'action B l'emporte parce que le total est plus grand, même si l'un y perd : c'est le reproche souvent fait à la doctrine. Hauteurs illustratives.`],
"voile d'ignorance":[150,
  L(94,70,150,70)+L(160,16,160,132,"a d w3","")
  +C(80,70,12,"n")
  +[90,62,44,28].map((h,i)=>R(220+50*i,120-h,34,h,"n")+T(237+50*i,112-h,"?","tm")).join("")
  +R(420,106,34,14,"hs")+T(437,98,"?","ta")
  +T(80,100,"choix des règles","tm")+T(170,26,"voile","ta","start")
  +T(337,142,"quelle place sera la mienne ?","tm"),
  `Celui qui choisit les règles ignore quelle place il occupera. Ne pouvant favoriser son propre cas, il veillerait selon Rawls au sort de la place la plus défavorisée.`],
};
