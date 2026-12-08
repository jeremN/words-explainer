/* Diagrammes : SVG écrits à la main, un par mécanisme qui se voit mieux qu'il ne se lit. */
const T=(x,y,t,c="",an="middle")=>`<text x="${x}" y="${y}" text-anchor="${an}"${c?` class="${c}"`:""}>${t}</text>`;
const mk=m=>m?` marker-end="url(#@-${m})"`:"";
const L=(x1,y1,x2,y2,c="",m="k")=>`<line class="s ${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${mk(m)}/>`;
const P=(d,c="",m="k")=>`<path class="s ${c}" d="${d}"${mk(m)}/>`;
const C=(x,y,r,c="n")=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const box=(x,y,w,h,t,c="")=>`<rect class="n ${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`+T(x+w/2,y+h/2+4,t,c?"ta":"");
const cfg=(cx,r,j,acc)=>L(cx-10,54,cx-60,84)+L(cx+10,54,cx+60,84)+L(cx-60,112,cx-15,142)+L(cx+60,112,cx+15,142)
  +box(cx-30,26,60,28,"si c")+box(cx-115,84,100,28,"t = a+b")+box(cx+15,84,100,28,r,acc?"a":"")+box(cx-50,142,100,28,j);
const PTS=[[20,30],[45,50],[70,80],[95,100],[120,130],[60,60],[100,115]];
const panel=(ox,title,shape)=>L(ox,180,ox+160,180)+L(ox,180,ox,24)+T(ox+168,184,"x","tm","start")+T(ox-10,30,"y","tm","end")
  +T(ox+75,14,title,"tm")+shape+PTS.map(([x,y])=>C(ox+x,180-y,3,"f")).join("");
const OCT=ox=>`<polygon class="hs" points="${[[20,30],[30,30],[120,120],[120,130],[115,130],[20,35]].map(([x,y])=>(ox+x)+","+(180-y)).join(" ")}"/>`;
let frames=""; for(let i=0;i<12;i++) frames+=`<rect class="${i===4?"f":i>4&&i<9?"hs":"n"}" x="${20+38*i}" y="40" width="34" height="34"/>`;

const FIG={
"coyote time":[132,
  `<rect class="as" x="240" y="30" width="110" height="64"/><rect class="f" x="20" y="84" width="220" height="10"/>`
  +L(240,18,240,108,"d","")+C(200,74,9,"s")+P("M212 74 H350 C375 74 388 96 396 122","d")
  +T(295,50,"coyote time","ta")+T(295,66,"saut accepté","ta")+T(130,112,"plateforme","tm")+T(410,74,"saut refusé","tm","start")+T(240,124,"bord","tm"),
  `Le saut reste accepté pendant quelques images après le bord ; au-delà, le personnage tombe.`],
"hitstop":[106,
  frames+T(94,30,"élan","tm")+T(284,30,"hitstop : jeu figé","ta")+T(417,30,"reprise","tm")+T(189,94,"impact frame")+T(472,94,"temps →","tm","end"),
  `Douze images d'un coup : l'image d'impact (en noir), puis quatre images figées avant la reprise.`],
"optimistic UI":[134,
  T(20,44,"Interface","","start")+T(20,104,"Serveur","","start")+L(110,40,500,40,"lm","")+L(110,100,500,100,"lm","")
  +L(140,40,500,40,"a w","")+C(140,40,5,"f")+T(150,24,"clic : résultat affiché tout de suite","ta","start")
  +L(140,46,198,96)+T(128,76,"requête","tm","end")+L(200,100,330,100,"w","")+T(265,122,"traitement","tm")
  +L(330,96,378,46)+T(392,68,"OK : on garde","","start")+T(392,84,"erreur : rollback","","start"),
  `L'interface affiche le résultat dès le clic, sans attendre le serveur ; la réponse confirme ou annule.`],
"deadlock freedom":[150,
  L(230,32,112,66)+L(112,84,228,118,"a","a")+L(290,118,408,84)+L(408,66,292,32,"a","a")
  +C(90,75,24)+T(90,79,"T1")+C(430,75,24)+T(430,79,"T2")+box(230,15,60,30,"A")+box(230,105,60,30,"B")
  +T(146,34,"détenu par")+T(372,36,"attend","ta")+T(150,122,"attend","ta")+T(378,124,"détenu par"),
  `L'interblocage à éviter : T1 détient le verrou A et attend B, T2 détient B et attend A. Le cycle ne se défait jamais.`],
"linearizability":[158,
  T(20,44,"Client A","","start")+T(20,94,"Client B","","start")
  +L(110,40,300,40,"w3","")+L(110,32,110,48,"","")+L(300,32,300,48,"","")+T(205,26,"write(x = 1)")
  +L(220,90,430,90,"w3","")+L(220,82,220,98,"","")+L(430,82,430,98,"","")+T(325,76,"read(x) → 1")
  +L(180,40,180,128,"a d","")+L(340,90,340,128,"a d","")+C(180,40,5,"af")+C(340,90,5,"af")
  +L(110,128,496,128)+T(180,148,"1. write","ta")+T(340,148,"2. read","ta")+T(496,148,"temps","tm","end"),
  `Les deux opérations se chevauchent, mais chacune prend effet en un point précis. L'ordre de ces points donne une histoire séquentielle valide.`],
"counterexample-guided abstraction refinement":[132,
  box(20,44,110,36,"abstraire")+box(170,44,110,36,"vérifier")+box(320,44,180,36,"contre-exemple réel ?")
  +L(130,62,170,62)+L(280,62,320,62)+P("M410 44 V22 H75 V44","a","a")+T(242,14,"non : on raffine l'abstraction","ta")
  +L(225,80,225,104)+T(225,122,"rien trouvé : prouvé")+L(410,80,410,104)+T(410,122,"oui : vrai bug"),
  `La boucle CEGAR : seuls les contre-exemples fictifs font repartir un tour, avec une abstraction un peu plus fine.`],
"Büchi automata":[136,
  L(100,80,146,80)+P("M192 68 Q260 40 328 68")+P("M328 92 Q260 120 192 92")+P("M158 59 C140 18 200 18 182 59")+P("M338 59 C320 18 380 18 362 59")
  +C(170,80,24)+C(350,80,24,"n a")+C(350,80,19,"s a")+T(170,84,"q0")+T(350,84,"q1","ta")
  +T(260,46,"b")+T(260,126,"a")+T(170,18,"a")+T(350,18,"b")+T(400,76,"acceptant :","tm","start")+T(400,92,"vu sans fin","tm","start"),
  `Cet automate accepte les mots infinis qui contiennent une infinité de b : il faut repasser sans fin par q1.`],
"stuttering simulation":[142,
  T(20,44,"spec","","start")+T(20,114,"impl.","","start")
  +L(130,94,130,56,"a d","")+L(230,94,142,52,"a d","")+L(330,96,146,46,"a d","")+L(430,94,430,56,"a d","")
  +L(146,40,414,40)+T(280,30,"un pas")+L(146,110,214,110)+L(246,110,314,110)+L(346,110,414,110)
  +T(180,134,"interne","tm")+T(280,134,"interne","tm")+T(380,134,"visible")
  +C(130,40,16)+T(130,44,"s")+C(430,40,16)+T(430,44,"s′")+[0,1,2,3].map(i=>C(130+100*i,110,16)+T(130+100*i,114,"t"+i)).join(""),
  `Un pas de la spec correspond à trois pas de l'implémentation, dont deux internes qui laissent l'état abstrait inchangé.`],
"partial redundancy elimination":[182,
  T(130,16,"avant","tm")+T(390,16,"après","tm")+cfg(130,"(rien)","u = a+b",false)+cfg(390,"t = a+b","u = t",true),
  `Avant, a+b est calculé deux fois sur le chemin de gauche. En l'ajoutant à droite, le calcul du bas devient inutile sur tous les chemins.`],
"Galois connections":[124,
  T(105,30,"concret","tm")+T(415,30,"abstrait","tm")+box(20,40,170,40,"{1, 3, 5}")+box(330,40,170,40,"[1, 5]")
  +L(190,52,330,52)+T(260,44,"α : résumer")+L(330,68,190,68,"a","a")+T(260,86,"γ : concrétiser","ta")
  +T(260,112,"γ rend {1, 2, 3, 4, 5} : plus large, jamais faux","ta"),
  `Abstraire puis concrétiser peut ajouter des valeurs, jamais en perdre : c'est ce qui rend l'analyse sûre.`],
"widening operators":[160,
  T(20,34,"tour 1","","start")+C(100,30,4,"f")+T(112,34,"[0, 0]","tm","start")
  +T(20,59,"tour 2","","start")+L(100,55,140,55,"w3","")+T(152,59,"[0, 1]","tm","start")
  +T(20,84,"tour 3","","start")+L(100,80,180,80,"w3","")+T(192,84,"[0, 2]","tm","start")
  +T(20,114,"élargi","ta","start")+L(100,110,486,110,"a w3","a")+T(300,102,"[0, +∞)","ta")
  +L(100,134,490,134)+L(100,130,100,138,"","")+T(100,152,"0","tm")+T(504,138,"i"),
  `Intervalle de i dans une boucle. Sans élargissement, la borne monte d'un cran à chaque tour et l'analyse ne finit pas ; l'élargissement saute à l'infini.`],
"octagon domains":[200,
  panel(60,"intervalles",`<rect class="hs" x="80" y="50" width="100" height="100"/>`)+panel(310,"octogone",OCT(310)),
  `Les mêmes points dans deux domaines. La boîte d'intervalles oublie le lien entre x et y ; l'octogone garde 0 ≤ y − x ≤ 15.`],
"quorum intersection":[120,
  `<rect class="s" x="74" y="34" width="212" height="52" rx="26"/><rect class="s d" x="234" y="30" width="212" height="60" rx="30"/>`
  +[100,180,340,420].map(x=>C(x,60,16)).join("")+C(260,60,16,"af")+T(180,22,"quorum d'écriture")+T(340,110,"quorum de lecture"),
  `Avec 5 nœuds et des quorums de 3, lecture et écriture partagent toujours au moins un nœud, qui a vu la dernière écriture.`]
,"event-sourced":[124,
  T(192,26,"journal d'événements, ajout seul","tm")+box(20,40,80,32,"créé")+box(108,40,80,32,"+ article")+box(196,40,80,32,"+ article")+box(284,40,80,32,"payé")
  +L(364,56,410,56,"a","a")+box(412,36,92,40,"état","a")+T(192,96,"temps →","tm")+T(458,96,"recalculé","ta")+T(458,112,"en rejouant","ta"),
  `Le journal est la source de vérité ; l'état courant n'en est qu'un résumé, recalculable à tout moment.`],
"explicit state machine":[144,
  L(110,40,180,40)+T(145,32,"charger")+L(290,40,390,40)+T(340,32,"réponse")+L(285,56,388,100)+T(345,68,"échec","","start")
  +P("M390 118 H235 V56","a","a")+T(300,136,"réessayer","ta")
  +box(20,24,90,32,"inactif")+box(180,24,110,32,"chargement")+box(390,24,90,32,"succès")+box(390,94,90,32,"erreur"),
  `Quatre états et quatre transitions : « en chargement et en erreur à la fois » n'existe pas dans ce modèle.`],
"control plane vs data plane":[156,
  L(220,48,100,96,"a d","a")+L(260,48,260,96,"a d","a")+L(300,48,420,96,"a d","a")+T(400,62,"configuration","ta","start")
  +box(160,14,200,34,"control plane","a")+box(40,96,120,32,"proxy")+box(200,96,120,32,"proxy")+box(360,96,120,32,"proxy")
  +T(260,148,"data plane : chaque requête passe ici","tm"),
  `Le plan de contrôle pousse la configuration ; les requêtes des utilisateurs ne passent que par le plan de données.`],
"I/O bound vs compute bound":[118,
  T(20,45,"I/O","","start")+T(20,85,"calcul","","start")+T(195,24,"attente réseau/disque","ta")
  +`<rect class="f" x="90" y="32" width="30" height="18"/><rect class="hs" x="120" y="32" width="150" height="18"/><rect class="f" x="270" y="32" width="30" height="18"/><rect class="hs" x="300" y="32" width="160" height="18"/><rect class="f" x="460" y="32" width="30" height="18"/><rect class="f" x="90" y="72" width="400" height="18"/>`
  +T(290,110,"le processeur travaille tout du long","tm"),
  `Le même temps total, deux profils : en noir le processeur travaille, en clair il attend.`],
"batching db queries":[134,
  T(130,18,"N+1 : une requête par ligne","tm")+[52,70,88,106].map(y=>L(80,y,180,y)).join("")+box(20,40,60,80,"app")+box(180,40,60,80,"base")
  +T(390,18,"groupé : WHERE id IN (...)","ta")+L(340,80,440,80,"a w3","a")+box(280,40,60,80,"app")+box(440,40,60,80,"base"),
  `Chaque flèche est un aller-retour réseau. Le regroupement ramène N allers-retours à un seul.`],
"authn vs authz":[110,
  T(20,50,"requête","","start")+L(76,46,96,46)+box(98,28,150,36,"authn : qui es-tu ?")+L(248,46,270,46)+box(272,28,186,36,"authz : as-tu le droit ?")
  +L(458,46,480,46)+T(504,50,"OK","ta","end")+L(173,64,173,84)+T(173,100,"401 non identifié","tm")+L(365,64,365,84)+T(365,100,"403 interdit","tm"),
  `Deux contrôles successifs, deux échecs différents : on identifie d'abord, on vérifie les droits ensuite.`]
,"easing curves":[152,
  L(60,130,300,130)+L(60,130,60,22)+T(300,146,"temps","tm","end")+T(20,16,"position","tm","start")
  +L(60,130,260,30,"d","")+P("M60 130 C110 40 200 30 260 30","a","")+P("M60 130 C160 130 230 110 260 30","","")
  +T(320,50,"ease-out : freine à la fin","ta","start")+T(320,80,"linéaire : mécanique","tm","start")+T(320,110,"ease-in : démarre doucement","","start"),
  `Trois façons d'aller du même départ à la même arrivée dans le même temps ; seule la répartition de la vitesse change.`],
"variable jump height":[140,
  L(20,120,500,120,"","")+P("M80 120 Q140 40 200 120","","")+P("M300 120 Q380 -40 460 120","a","")
  +T(140,68,"appui bref")+T(380,28,"appui maintenu","ta"),
  `La durée de l'appui règle la hauteur : relâcher tôt coupe la montée.`],
"frame pacing":[132,
  T(20,44,"régulier","","start")+T(20,94,"saccadé","ta","start")+L(110,40,490,40,"lm","")+L(110,90,490,90,"lm","")
  +[0,1,2,3,4,5,6,7,8,9].map(i=>L(110+40*i,30,110+40*i,50,"","")).join("")
  +[110,130,190,210,270,290,350,370,430,450].map(x=>L(x,80,x,100,"a","")).join("")
  +T(300,124,"même nombre d'images par seconde","tm"),
  `Chaque trait est une image présentée à l'écran. Les deux lignes ont le même framerate moyen ; seule la première paraît fluide.`],
"cascaded shadow maps":[176,
  `<polygon class="hs" points="40,70 130,57.7 130,82.3"/>`+L(40,70,480,10,"","")+L(40,70,480,130,"","")
  +L(130,57.7,130,82.3,"","")+L(250,41.4,250,98.6,"","")+L(480,10,480,130,"","")+C(40,70,5,"f")+T(40,50,"caméra","tm")
  +T(95,150,"cascade 1")+T(190,150,"cascade 2")+T(365,150,"cascade 3")+T(95,166,"précise","ta")+T(365,166,"grossière","tm"),
  `Le champ de la caméra est découpé en tranches. Chaque tranche a sa propre shadow map de même taille, donc de moins en moins fine avec la distance.`]
};

export { T, L, P, C, box, FIG };
