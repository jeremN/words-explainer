import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
export default {
"agent loop": [136,
  L(190,50,328,50)+L(330,70,192,70,"a","a")+L(125,80,125,104)
  +box(60,40,130,40,"modèle")+box(330,40,130,40,"harnais")
  +T(260,42,"action choisie")+T(260,88,"résultat","ta")
  +T(395,98,"exécute l'action","tm")+T(125,122,"arrêt, ou limite atteinte","tm"),
  `Le modèle choisit une action, le harnais l'exécute et lui en rend le résultat ; le tour recommence jusqu'à ce que le modèle s'arrête ou qu'une limite soit atteinte.`],
"model context protocol (mcp)": [158,
  [33,75,117].map(y=>L(140,y,220,y,"","")+L(300,y,380,y,"","")).join("")
  +box(20,20,120,26,"client A")+box(20,62,120,26,"client B")+box(20,104,120,26,"client C")
  +box(380,20,120,26,"GitHub")+box(380,62,120,26,"Figma")+box(380,104,120,26,"Playwright")
  +box(220,20,80,110,"MCP","a")
  +T(80,150,"clients d'agent","tm")+T(440,150,"outils, données","tm"),
  `Chaque client et chaque outil ne parle qu'un seul protocole : un serveur MCP écrit une fois se branche sur tous les clients.`],
"context rot (smart zone)": [160,
  R(61,26,159,104,"as")+AX(60,130,490,24)+L(460,130,460,26,"d","")
  +P("M60 42 C190 42 240 52 300 82 S410 120 460 124","a w3","")
  +T(140,96,"zone intelligente","ta")+T(460,16,"limite","tm")+T(66,16,"qualité","tm","start")
  +T(490,148,"remplissage du contexte","tm","end"),
  `La qualité des réponses décroît à mesure que le contexte se remplit, bien avant sa limite. L'allure de la courbe est illustrative.`],
"compaction": [134,
  L(90,58,90,84,"d lm","")+L(474,58,180,84,"d lm","")
  +[0,1,2,3,4,5,6,7].map(i=>R(90+48*i,30,48,28,"n")).join("")+R(474,30,26,28,"s d lm")
  +R(90,84,90,28,"hs")+R(180,84,320,28,"s d lm")
  +T(20,48,"avant","","start")+T(20,102,"après","","start")+T(282,20,"historique de la session","tm")
  +T(135,102,"résumé","ta")+T(340,102,"place libérée","tm")+T(135,128,"avec perte","ta"),
  `Tout l'historique est remplacé par un résumé bien plus court. La place se libère, mais les détails absents du résumé sont perdus.`],
"subagent": [150,
  L(200,58,318,58)
  +R(20,24,180,96,"n",4)+R(320,24,180,96,"n",4)+L(320,98,122,98,"a","a")
  +[62,78,94].map(y=>R(336,y-6,148,10,"s lm")).join("")
  +box(40,86,80,24,"résultat","a")
  +T(110,44,"contexte principal")+T(410,44,"contexte sous-agent")
  +T(260,50,"sous-tâche")+T(260,116,"résultat court","ta")+T(410,138,"lectures, recherches","tm"),
  `Le sous-agent fait ses recherches dans son propre contexte. Seul un résultat court revient dans le contexte principal, qui reste dégagé.`],
"prompt caching": [140,
  L(110,54,110,80,"d lm","")+L(370,54,370,80,"d lm","")
  +R(110,26,260,28,"n")+R(370,26,50,28,"n")+R(110,80,260,28,"hs")+R(370,80,110,28,"n")
  +T(20,44,"requête 1","","start")+T(20,98,"requête 2","","start")
  +T(240,44,"instructions, outils, documents")+T(395,44,"q1")
  +T(240,98,"repris du cache","ta")+T(425,98,"q1, r1, q2")
  +T(240,128,"début identique : moins cher, plus rapide","ta"),
  `Deux requêtes successives commencent par le même texte. Ce début identique est repris du cache ; seule la fin nouvelle est traitée normalement.`],
"context window": [124,
  R(20,40,56,32,"s d lm")+R(84,40,56,32,"s d lm")
  +R(160,40,100,32,"n")+R(260,40,90,32,"n")+R(350,40,140,32,"n")+R(154,34,342,44,"s a",4)
  +T(210,60,"instructions")+T(305,60,"historique")+T(420,60,"résultats d'outils")
  +T(325,24,"fenêtre de contexte","ta")+T(325,100,"tout ce que le modèle voit","ta")
  +T(80,100,"hors fenêtre :","tm")+T(80,116,"n'existe pas","tm"),
  `La fenêtre contient les instructions, l'historique et les résultats d'outils. Ce qui n'y figure pas n'existe pas pour le modèle.`],
"agent skills": [152,
  L(360,77,222,77,"a","a")
  +R(20,24,200,106,"n",4)+[0,1,2].map(i=>R(36,52+24*i,168,18,i===1?"s a":"s lm")+T(120,65+24*i,"description "+"ABC"[i],i===1?"ta":"tm")).join("")
  +box(360,24,140,28,"skill A")+box(360,63,140,28,"skill B","a")+box(360,102,140,28,"skill C")
  +T(120,42,"contexte")+T(290,69,"chargé","ta")+T(290,97,"si la tâche","tm")+T(290,113,"s'y prête","tm")
  +T(120,146,"toujours présentes","tm")+T(430,146,"dossiers complets","tm"),
  `Seules les descriptions restent en permanence dans le contexte. Le dossier complet d'un skill n'est chargé que lorsque la tâche s'y prête.`],
"human-in-the-loop": [124,
  L(20,60,500,60)
  +[140,290,430].map(x=>R(x-3,40,6,40,"af")).join("")
  +T(140,30,"plan","ta")+T(290,30,"commande risquée","ta")+T(430,30,"fusion","ta")
  +T(20,50,"agent","","start")+T(260,108,"l'humain valide avant que l'agent continue","tm"),
  `Le travail de l'agent s'arrête à certaines étapes, données ici en exemple, et ne reprend qu'après la validation d'un humain.`],
"ralph loop": [150,
  [0,1,2].map(i=>L(80+140*i,112,80+140*i,73)+L(160+140*i,70,160+140*i,110,"a","a")).join("")
  +R(60,112,400,28,"hs")
  +[0,1,2].map(i=>R(60+140*i,30,120,40,"n",4)+T(120+140*i,46,"tour "+(i+1))+T(120+140*i,62,"contexte neuf","tm")).join("")
  +T(260,18,"même prompt à chaque tour","tm")+T(260,130,"fichiers d'état","ta")+T(480,54,"…"),
  `Chaque tour repart d'un contexte neuf, lit les fichiers d'état laissés par le précédent et y écrit les siens. Trois tours dessinés ; la boucle continue jusqu'à la fin du travail.`],
};
