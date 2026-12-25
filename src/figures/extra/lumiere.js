import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const RAD=Math.PI/180;
/* Trace y=f(x) de x0 à x1 par petits segments. */
const F=(x0,x1,f,c="",st=2)=>{let d="";for(let x=x0;x<=x1+0.01;x+=st)d+=(d?"L":"M")+r1(x)+" "+r1(f(x));return P(d,c,"");};
/* Éventail de rayons partant de (x,y), angles en degrés comptés depuis l'horizontale. */
const fan=(x,y,r,degs,c="",m="k")=>degs.map(d=>L(x,y,r1(x+r*Math.cos(d*RAD)),r1(y-r*Math.sin(d*RAD)),c,m)).join("");
const EL=(cx,cy,rx,ry,c="n")=>`<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const zig=(x0,y,n,c="")=>{let d="M"+x0+" "+y;for(let i=1;i<=n;i++)d+=" L"+(x0+40*i)+" "+(y+(i%2?-8:0));return d;};
const lobe=(()=>{let d="";for(let a=-90;a<=90;a+=5){const t=a*RAD,r=100*Math.pow(Math.cos(t),0.8)*(0.6+0.4*Math.sin(2*Math.abs(t))**2);d+=(d?"L":"M")+r1(260+r*Math.sin(t))+" "+r1(26+r*Math.cos(t));}return d+"Z";})();
const causticRays=[100,240,380].map(xc=>[-60,-40,-20,0,20,40,60].map(dx=>{const x=xc+dx,ys=r1(40-8*Math.cos(2*Math.PI*(x-100)/140));
  return L(x,12,x,ys,"lm","")+L(x,ys,r1(xc+dx*0.2),140,"","");}).join("")).join("");

export default {
"linear colour space": [150,
  AX(40,120,150,24)+L(40,120,140,30,"d lm","")+F(40,140,x=>120-90*Math.pow((x-40)/100,2.2),"w3")
  +AX(380,120,490,24)+L(380,120,480,30,"d lm","")+F(380,480,x=>120-90*Math.pow((x-380)/100,1/2.2),"w3")
  +L(160,72,188,72)+L(332,72,366,72)+box(190,52,140,40,"calcul de lumière","a")
  +T(95,14,"texture (sRGB)","tm")+T(95,140,"décodage","tm")+T(260,112,"valeurs linéaires","ta")
  +T(435,14,"écran (sRGB)","tm")+T(435,140,"réencodage","tm"),
  `La courbe sRGB des textures est défaite avant le calcul de lumière, puis réappliquée à l'image finale. Entre les deux, les valeurs sont proportionnelles à l'énergie.`],
"hdr rendering": [154,
  L(40,80,480,80,"d lm","")+L(40,130,480,130,"","")
  +R(60,100,30,30,"n")+R(105,60,30,70,"n")+R(150,18,30,112,"hs")
  +R(350,104,30,26,"n")+R(395,90,30,40,"n")+R(440,83,30,47,"hs")
  +L(200,112,335,112,"a","a")+T(268,104,"ramené à la fin","ta")+T(268,74,"blanc de l'écran","tm")
  +T(120,148,"calcul : intensités réelles","tm")+T(410,148,"image affichée","tm"),
  `Pendant le calcul, les intensités dépassent largement le blanc de l'écran. Elles ne sont ramenées dans la plage affichable qu'à la fin. Hauteurs illustratives.`],
"multi-bounce gi": [164,
  L(90,20,470,20,"","")+L(470,20,470,140,"","")+L(90,140,470,140,"","")+L(90,20,90,40,"","")+L(90,80,90,140,"","")
  +L(30,22,226,139,"","k")+L(227,140,470,70,"a","")+L(470,70,330,20,"a","")+L(330,20,102,134,"a","a")
  +T(82,104,"fenêtre","tm","end")+T(227,156,"1er rebond","tm")+T(476,74,"2e","tm","start")+T(330,14,"3e","tm")+T(96,156,"recoin","ta","start"),
  `La lumière de la fenêtre ne touche que le sol. Le recoin sous la fenêtre ne s'éclaire qu'au bout de plusieurs rebonds successifs.`],
"radiance cache / irradiance cache": [132,
  L(30,100,490,100,"","")
  +[90,210,330,450].map(x=>fan(x,100,34,[40,65,90,115,140],"lm","")+C(x,100,4,"f")).join("")
  +[150,270,390].map(x=>P(`M${x-56} 94 Q${x-28} 76 ${x-5} 94`,"a d","a")+P(`M${x+56} 94 Q${x+28} 76 ${x+5} 94`,"a d","a")+C(x,100,5,"af")).join("")
  +T(260,22,"éclairage calculé et gardé en mémoire","tm")+T(260,124,"points voisins : éclairage réutilisé","ta"),
  `L'éclairage n'est calculé qu'en quelques points (en noir). Entre eux, on réutilise les valeurs déjà en mémoire.`],
"ddgi (dynamic diffuse gi probes)": [166,
  L(280,10,280,140,"w","")
  +L(262,105,240,80,"a","")+L(262,105,240,130,"a","")+L(262,105,320,80,"d lm","")+L(262,105,320,130,"d lm","")
  +[80,160,240,320,400].map(x=>[30,80,130].map(y=>C(x,y,7,x===240&&y>30?"hs":"n")).join("")).join("")
  +L(312,80,286,80)+C(262,105,5,"af")
  +T(334,60,"distance au mur connue","tm","start")+T(150,158,"sondes utilisées","ta")+T(390,158,"derrière le mur : ignorées","tm"),
  `Chaque sonde connaît la distance des surfaces autour d'elle. Le point à éclairer (en orange) écarte donc les sondes situées de l'autre côté du mur.`],
"surfels": [138,
  PG("130,14 470,14 470,70 130,70","n")+PG("50,124 390,124 470,70 130,70","n")
  +[170,230,290,350,410].map(x=>C(x,30,8,"hs")).join("")+[200,260,320,380,440].map(x=>C(x,52,8,"hs")).join("")
  +[150,210,270,330,390].map(x=>EL(x,86,13,5,"hs")).join("")+[110,170,230,290,350].map(x=>EL(x,108,13,5,"hs")).join("")
  +T(120,34,"mur","tm","end")+T(60,96,"sol","tm","end"),
  `De petits disques couvrent les surfaces de la scène. Chacun accumule, image après image, l'éclairage indirect qu'il reçoit.`],
"voxel gi": [150,
  [0,1,2,3,4].map(i=>R(420,20+20*i,20,20,"hs")).join("")
  +Array.from({length:13},(_,i)=>L(240+20*i,20,240+20*i,120,"lm","")).join("")+[20,40,60,80,100,120].map(y=>L(240,y,480,y,"lm","")).join("")
  +L(60,110,420,36,"a","")+L(60,110,420,104,"a","")+EL(420,70,6,34,"s a")+C(60,110,5,"f")
  +T(20,134,"point à éclairer","tm","start")+T(150,62,"cône","ta")+T(480,140,"cubes porteurs de lumière","ta","end"),
  `La scène est découpée en cubes qui retiennent la lumière. Un cône lancé depuis le point ramasse l'éclairage des cubes qu'il traverse.`],
"restir (di / gi)": [150,
  [60,330].map(ox=>[0,1,2].map(i=>[0,1,2].map(j=>R(ox+30*i,30+30*j,30,30,ox===330&&i===1&&j===1?"hs":"n")
    +(ox===330&&(i===1||j===1)?"":C(ox+15+30*i,45+30*j,3,"f"))).join("")).join("")).join("")
  +L(109,75,366,75,"a","a")+L(375,45,375,66,"a","a")+L(375,105,375,84,"a","a")+L(405,75,384,75,"a","a")
  +C(375,45,3,"f")+C(375,105,3,"f")+C(405,75,3,"f")+C(375,75,4,"af")
  +T(105,20,"image précédente","tm")+T(375,20,"image courante","tm")+T(240,66,"réutilise","ta")
  +T(105,140,"réservoir par pixel","tm")+T(375,140,"partage avec les voisins","ta"),
  `Chaque pixel garde ses meilleurs échantillons de lumière. Il récupère aussi ceux de ses voisins et ceux qu'il avait à l'image précédente.`],
"importance sampling": [150,
  L(30,120,240,120,"","")+R(196,24,36,8,"hs")+fan(135,120,70,[20,70,90,110,135,160])+L(135,120,202,38,"a","a")+C(135,120,4,"f")
  +L(290,120,500,120,"","")+R(456,24,36,8,"hs")+fan(395,120,70,[125])+fan(395,120,106,[38,43,47,51,55,60],"a","a")+C(395,120,4,"f")
  +T(214,16,"lumière","tm")+T(474,16,"lumière","tm")
  +T(135,140,"au hasard : 1 rayon utile","tm")+T(390,140,"vers la lumière : presque tous","ta"),
  `Sept rayons dans les deux cas. Tirés au hasard, un seul trouve la lumière ; orientés vers ce qui compte, presque tous servent.`],
"next-event estimation": [162,
  R(220,12,80,10,"hs")+T(312,22,"lumière","","start")+L(60,140,480,140,"","")+L(470,30,470,140,"","")
  +L(52,62,199,139,"","")+L(200,140,470,90,"","")+L(470,90,384,42,"","k")
  +L(200,140,249,25,"a d","a")+L(470,90,283,24,"a d","a")
  +C(46,60,5,"f")+T(46,84,"caméra","tm")+T(200,156,"rebond 1","tm")+T(462,122,"rebond 2","tm","end")+T(262,86,"vers la lumière","ta","start"),
  `À chaque rebond, un rayon supplémentaire (en pointillé) vise directement la lumière, sans attendre que le chemin la rencontre par hasard.`],
"russian roulette": [142,
  L(190,8,190,120,"d lm","")
  +[24,46,68,90,112].map((y,i)=>P(zig(30,y,4),"","")
    +(i===1||i===4?P("M190 "+y+" L230 "+(y-8)+" L270 "+y+" L310 "+(y-8)+" L350 "+y+" L390 "+(y-8)+" L430 "+y,"a w3","a")
      :L(184,y-6,196,y+6,"","")+L(184,y+6,196,y-6,"",""))).join("")
  +T(190,136,"tirage au hasard : 3 chemins arrêtés","tm")+T(330,76,"survivants : poids renforcé","ta"),
  `Trois chemins sur cinq sont arrêtés au hasard. Les deux survivants comptent davantage, ce qui laisse la moyenne inchangée.`],
"image-based lighting (ibl)": [152,
  C(260,76,62,"s d")
  +[0,45,90,135,180,225,270,315].map(a=>L(r1(260+56*Math.cos(a*RAD)),r1(76-56*Math.sin(a*RAD)),r1(260+20*Math.cos(a*RAD)),r1(76-20*Math.sin(a*RAD)),"a","a")).join("")
  +C(260,76,14,"n")
  +T(340,30,"image panoramique","tm","start")+T(340,46,"de l'environnement","tm","start")
  +T(180,124,"chaque direction","ta","end")+T(180,140,"apporte sa lumière","ta","end"),
  `L'objet est placé au centre d'une image panoramique de l'environnement. Chaque direction de l'image l'éclaire avec sa couleur et son intensité.`],
"area lights": [152,
  [100,260,420].map((cx,i)=>T(cx,16,["point","tube","rectangle"][i],"tm")
    +PG(`${cx-50},126 ${cx+50},126 ${cx+34},76 ${cx-34},76`,"n")
    +[C(cx,36,4,"hs")+EL(cx,102,7,4,"af"),
      R(cx-32,33,64,6,"hs",3)+R(cx-30,99,60,7,"af",3),
      R(cx-24,26,48,20,"hs")+PG(`${cx-22},114 ${cx+22},114 ${cx+17},90 ${cx-17},90`,"af")][i]).join("")
  +T(260,146,"le reflet garde la forme de la lumière","ta"),
  `Trois lumières au-dessus d'un sol brillant. Une lumière étendue laisse un reflet à sa forme, pas un simple point.`],
"photometric lights / ies profiles": [150,
  [40,75,110].map(r=>P(`M${260-r} 26 A${r} ${r} 0 0 0 ${260+r} 26`,"lm","")).join("")
  +[-60,-30,0,30,60].map(a=>L(260,26,r1(260+110*Math.sin(a*RAD)),r1(26+110*Math.cos(a*RAD)),"lm","")).join("")
  +`<path class="hs" d="${lobe}"/>`+R(240,16,40,10,"f")
  +T(292,20,"luminaire","tm","start")+T(388,84,"intensité","ta","start")+T(388,100,"dans chaque","ta","start")+T(388,116,"direction","ta","start")
  +T(132,84,"plus loin","tm","end")+T(132,100,"du centre :","tm","end")+T(132,116,"plus intense","tm","end"),
  `Un profil IES, vu en coupe sous le luminaire : la courbe donne l'intensité émise dans chaque direction. Forme illustrative.`],
"caustics": [166,
  causticRays+F(30,450,x=>40-8*Math.cos(2*Math.PI*(x-100)/140),"w3")+L(30,140,450,140,"","")
  +[100,240,380].map(x=>L(x-16,140,x+16,140,"a w","")+T(x,158,"brillant","ta")).join("")+T(170,158,"sombre","tm")+T(310,158,"sombre","tm")
  +T(458,44,"eau","tm","start")+T(458,144,"fond","tm","start"),
  `Chaque bosse de la surface agit comme une loupe : elle rassemble les rayons en une ligne brillante sur le fond, et laisse l'intervalle plus sombre.`],
"physically based sun and sky intensity": [112,
  L(70,70,470,70,"","")+[["1",70],["10",150],["100",230],["1 000",310],["10 000",390],["100 000",470]].map(([t,x])=>L(x,64,x,76,"","")+T(x,94,t,"tm")).join("")
  +L(254,70,306,70,"w","")+T(280,50,"intérieur")+C(470,70,6,"af")+T(496,50,"plein soleil","ta","end")+T(20,74,"lux","tm","start"),
  `Éclairement en lux, sur une échelle où chaque graduation vaut dix fois la précédente : quelques centaines en intérieur, environ 100 000 en plein soleil.`],

"spectral rendering": [150,
  PG("90,110 170,110 130,40","n")+L(30,95,108,78,"","")+L(108,78,152,78,"","")+L(152,78,235,102,"","k")
  +PG("350,110 430,110 390,40","n")+L(290,95,368,78,"","")
  +[[74,409.4,90],[76,410.6,97],[78,411.7,104],[80,412.9,111],[82,414,118]].map(([y,x,e])=>L(368,78,x,y,"a","")+L(x,y,495,e,"a","a")).join("")
  +T(130,136,"RGB : un seul rayon","tm")+T(390,136,"spectral : dispersion","ta"),
  `Un rayon traverse un prisme. En RGB, toute la lumière suit le même chemin. En spectral, chaque longueur d'onde est déviée d'un angle un peu différent, et le rayon s'ouvre en éventail.`],
"voxel flood-fill lighting": [164,
  (()=>{const W=14,H=5,S=24,ox=92,oy=14,wall=(i,j)=>i===7&&j<4;
  const lv=Array.from({length:H},()=>Array(W).fill(0));lv[2][3]=9;const q=[[3,2]];
  while(q.length){const [i,j]=q.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b;
    if(x<0||y<0||x>=W||y>=H||wall(x,y)||lv[y][x]>=lv[j][i]-1)continue;lv[y][x]=lv[j][i]-1;q.push([x,y]);}}
  let g="";for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=ox+S*i,y=oy+S*j,v=lv[j][i];
    g+=wall(i,j)?R(x,y,S,S,"f"):R(x,y,S,S,v===9?"hs":v>0?"n":"n lm")+(v>0?T(x+S/2,y+16,v,v===9?"ta":""):"");}
  return g+T(20,154,"orange : source","ta","start")+T(500,154,"noir : blocs opaques","tm","end");})(),
  `Vue en coupe. La source pose son niveau, puis chaque case voisine reçoit un niveau de moins. Le mur arrête la lumière, qui passe par-dessous et arrive très affaiblie de l'autre côté. Niveaux illustratifs.`],
};
