import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"parity games":[150,
  P("M150 58 Q215 18 288 34","a","a")+P("M288 48 Q225 50 159 70","a","a")+L(156,84,288,108)+P("M326 100 C366 90 366 130 328 120")
  +C(140,75,18,"n")+T(140,79,"1")+R(290,22,36,36,"hs")+T(308,44,"2","ta")+R(290,92,36,36,"n")+T(308,114,"3")
  +T(20,70,"joueur pair :","tm","start")+T(20,86,"il choisit","tm","start")
  +T(380,36,"cycle : max 2","ta","start")+T(380,52,"pair gagne","ta","start")
  +T(380,108,"boucle : max 3","tm","start")+T(380,124,"impair gagne","tm","start"),
  `Le rond appartient au joueur pair, les carrés à l'impair ; les nombres sont les priorités. En restant sur le cycle orange, la plus grande priorité revue sans fin est 2, paire : le joueur pair gagne (convention usuelle).`],
"myhill-nerode equivalence":[150,
  L(210,60,308,60)+L(310,92,212,92)+P("M70 60 C34 50 34 100 68 90")+P("M450 60 C486 50 486 100 452 90")
  +R(70,40,140,70,"hs",8)+R(310,40,140,70,"n",8)
  +T(140,68,"ε, b, aa, bb","ta")+T(140,88,"aba, baa, …","ta")+T(380,68,"a, ab, ba")+T(380,88,"aaa, bab, …")
  +T(260,52,"a")+T(260,108,"a")+T(30,80,"b")+T(490,80,"b")
  +T(140,28,"nombre pair de a","ta")+T(380,28,"nombre impair de a","tm")
  +T(260,138,"deux classes = deux états de l'automate minimal","tm"),
  `Langage d'exemple : les mots sur a et b qui contiennent un nombre pair de a. Aucune suite ne distingue deux débuts de mot d'une même classe ; lire a fait changer de classe, lire b non.`],
};
