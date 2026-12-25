import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
/* Tirage pseudo-aléatoire à graine fixe : les planches sont identiques à chaque build. */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const F=v=>+v.toFixed(1);
const OP=(x,y,w,h,o)=>`<rect class="f" fill-opacity="${o}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

/* Grottes : 45 % de murs puis lissage « majorité des 9 cases ». */
const caves=()=>{const W=24,H=13,r=rng(11);let g=[];
  for(let y=0;y<H;y++){g.push([]);for(let x=0;x<W;x++)g[y].push(x===0||y===0||x===W-1||y===H-1||r()<0.45?1:0)}
  const draw=(g,ox)=>{let o=R(ox,22,W*8,H*8,"n");for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y][x])o+=R(ox+x*8,22+y*8,8,8,"f");return o};
  const a=draw(g,40);
  for(let k=0;k<4;k++){const n=g.map(l=>l.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,xx=x+dx;c+=(yy<0||xx<0||yy>=H||xx>=W)?1:g[yy][xx]}n[y][x]=c>=5?1:0}g=n}
  return a+draw(g,288)};

/* Marche de l'ivrogne : un marcheur creuse jusqu'à 38 % de cases ouvertes. */
const walk=()=>{const W=30,H=9,r=rng(5),open=new Set();let x=15,y=4,o=R(80,12,W*12,H*12,"f");open.add(x+","+y);
  const D=[[1,0],[-1,0],[0,1],[0,-1]];let d=D[0];
  while(open.size<W*H*0.38){if(r()<0.45)d=D[Math.floor(r()*4)];const nx=x+d[0],ny=y+d[1];
    if(nx<1||ny<1||nx>W-2||ny>H-2){d=D[Math.floor(r()*4)];continue}x=nx;y=ny;open.add(x+","+y)}
  for(const k of open){const[a,b]=k.split(",").map(Number);o+=R(80+a*12,12+b*12,12,12,"as")}
  return o+C(80+15*12+6,12+4*12+6,4,"f")+C(80+x*12+6,12+y*12+6,4,"af")};

/* Greedy meshing sur un masque de faces. */
const GM=["11111100","11111100","11111111","00111111","00111111"].map(l=>[...l].map(Number));
const greedy=()=>{const m=GM.map(l=>l.slice()),out=[];
  for(let y=0;y<5;y++)for(let x=0;x<8;x++){if(!m[y][x])continue;let w=1;while(x+w<8&&m[y][x+w])w++;
    let h=1;for(;y+h<5;h++){let ok=true;for(let i=0;i<w;i++)if(!m[y+h][x+i])ok=false;if(!ok)break}
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)m[y+j][x+i]=0;out.push([x,y,w,h])}return out};
const GQ=greedy(),GN=GM.flat().filter(Boolean).length;
const gmesh=()=>{let o="";for(let y=0;y<5;y++)for(let x=0;x<8;x++)if(GM[y][x])o+=R(50+x*20,26+y*20,20,20,"n");
  for(const[x,y,w,h]of GQ)o+=R(310+x*20,26+y*20,w*20,h*20,"hs");return o};

/* Marching squares : la coupe 2D des marching cubes. */
const msq=()=>{const ox=160,oy=14,s=32,W=7,H=4,f=(x,y)=>Math.hypot((x-3.1)/2.25,(y-1.45)/1.12)-1;let o="";
  const cut=(x0,y0,x1,y1)=>{const a=f(x0,y0),b=f(x1,y1),t=a/(a-b);return[ox+(x0+(x1-x0)*t)*s,oy+(y0+(y1-y0)*t)*s]};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)o+=R(ox+x*s,oy+y*s,s,s,"s lm");
  for(let y=0;y<H-0;y++)for(let x=0;x<W-0;x++){const c=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],p=[];
    for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4];if((f(...a)<0)!==(f(...b)<0))p.push(cut(...a,...b))}
    if(p.length===2)o+=L(F(p[0][0]),F(p[0][1]),F(p[1][0]),F(p[1][1]),"a w3","")}
  for(let y=0;y<=H;y++)for(let x=0;x<=W;x++)o+=C(ox+x*s,oy+y*s,3.5,f(x,y)<0?"af":"n");
  return o};

/* Bruit de valeur lissé, pour les octaves. */
const vn=seed=>{const r=rng(seed),v=[];for(let i=0;i<64;i++)v.push(r()*2-1);
  return x=>{const i=Math.floor(x),t=x-i,u=(1-Math.cos(Math.PI*t))/2;return v[i%64]*(1-u)+v[(i+1)%64]*u}};
const N1=vn(3);
const oct=(k,amp)=>x=>amp*N1(x*k+k*7);
const curve=(fn,x0,x1,y0,sx)=>{let d="";for(let x=x0;x<=x1;x+=2)d+=(d?" L":"M")+x+" "+F(y0-fn((x-x0)/sx));return d};
const O1=oct(1,20),O2=oct(2,10),O3=oct(4,5),OS=x=>O1(x)+O2(x)+O3(x);

/* Points : hasard pur contre Poisson-disk (distance minimale 17). */
const pts=()=>{const r=rng(8);let o=R(50,24,190,104,"n")+R(290,24,190,104,"n");
  for(let i=0;i<56;i++)o+=C(F(56+r()*178),F(30+r()*92),2.5,"f");
  const ps=[];let tries=0;while(tries<4000){tries++;const x=296+r()*178,y=30+r()*92;if(ps.every(p=>Math.hypot(p[0]-x,p[1]-y)>=17))ps.push([x,y])}
  let best=ps[0];for(const p of ps)if(Math.hypot(p[0]-385,p[1]-76)<Math.hypot(best[0]-385,best[1]-76))best=p;
  o+=C(F(best[0]),F(best[1]),17,"hs");
  for(const p of ps)o+=C(F(p[0]),F(p[1]),2.5,p===best?"af":"f");return o};

/* Voronoï par découpe de demi-plans, Delaunay par cercle circonscrit vide. */
const vor=()=>{const r=rng(21),S=[],X0=20,Y0=12,X1=330,Y1=148;
  let t=0;while(S.length<11&&t<3000){t++;const x=X0+18+r()*(X1-X0-36),y=Y0+14+r()*(Y1-Y0-28);if(S.every(p=>Math.hypot(p[0]-x,p[1]-y)>=46))S.push([x,y])}
  let o="";
  for(const p of S){let poly=[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1]];
    for(const q of S){if(q===p)continue;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,nx=q[0]-p[0],ny=q[1]-p[1],
      side=a=>(a[0]-mx)*nx+(a[1]-my)*ny,out=[];
      for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],sa=side(a),sb=side(b);
        if(sa<=0)out.push(a);if((sa<0&&sb>0)||(sa>0&&sb<0)){const k=sa/(sa-sb);out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}}
      poly=out}
    o+=PG(poly.map(a=>F(a[0])+","+F(a[1])).join(" "),"n")}
  const E=new Set();
  for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++){const[a,b,c]=[S[i],S[j],S[k]],
    d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));if(Math.abs(d)<1e-9)continue;
    const A=a[0]**2+a[1]**2,B=b[0]**2+b[1]**2,Cc=c[0]**2+c[1]**2,
      ux=(A*(b[1]-c[1])+B*(c[1]-a[1])+Cc*(a[1]-b[1]))/d,uy=(A*(c[0]-b[0])+B*(a[0]-c[0])+Cc*(b[0]-a[0]))/d,rr=Math.hypot(a[0]-ux,a[1]-uy);
    if(S.every((p,m)=>m===i||m===j||m===k||Math.hypot(p[0]-ux,p[1]-uy)>rr)){E.add(i+"-"+j);E.add(j+"-"+k);E.add(i+"-"+k)}}
  for(const e of E){const[i,j]=e.split("-").map(Number);o+=L(F(S[i][0]),F(S[i][1]),F(S[j][0]),F(S[j][1]),"a d","")}
  for(const p of S)o+=C(F(p[0]),F(p[1]),3,"f");return o};

/* Cube sphere en coupe : les points du carré poussés sur le cercle. */
const cs=()=>{const cx=260,cy=76,h=36,rad=62;let o=C(cx,cy,rad,"s a")+R(cx-h,cy-h,2*h,2*h,"s d");const q=[];
  for(let i=-3;i<3;i++){const t=i*h/3;q.push([t,-h],[h,t],[-t,h],[-h,-t])}
  for(const[x,y]of q){const n=Math.hypot(x,y),px=cx+x/n*rad,py=cy+y/n*rad;o+=L(cx+x,cy+y,F(px),F(py),"lm","")}
  for(const[x,y]of q){const n=Math.hypot(x,y);o+=C(cx+x,cy+y,2.5,"f")+C(F(cx+x/n*rad),F(cy+y/n*rad),3,"af")}
  return o};

/* LOD de terrain : quadtree à gauche, clipmaps à droite. */
const lod=()=>{let o="";const cam=[104,96];
  const sub=(x,y,s,d)=>{o+=R(x,y,s,s,"n");const cx=Math.max(x,Math.min(cam[0],x+s)),cy=Math.max(y,Math.min(cam[1],y+s));
    if(d<4&&Math.hypot(cx-cam[0],cy-cam[1])<s*0.6){const h=s/2;sub(x,y,h,d+1);sub(x+h,y,h,d+1);sub(x,y+h,h,d+1);sub(x+h,y+h,h,d+1)}};
  sub(60,10,128,0);o+=C(cam[0],cam[1],4,"af");
  const X=396,Y=74;
  for(const[half,step]of[[64,16],[32,8],[16,4]]){o+=R(X-half,Y-half,2*half,2*half,"n");
    for(let v=-half+step;v<half;v+=step)o+=L(X+v,Y-half,X+v,Y+half,"","")+L(X-half,Y+v,X+half,Y+v,"","")}
  return o+C(X,Y,4,"af")};

/* Hexagones pointe en haut, coordonnées axiales. */
const hex=()=>{const s=26,w=Math.sqrt(3)*s,cx=130,cy=82;let o="",tx="";
  for(const[q,r]of[[0,0],[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]]){const x=cx+w*(q+r/2),y=cy+1.5*s*r,p=[];
    for(let i=0;i<6;i++){const a=Math.PI/180*(60*i-30);p.push(F(x+s*Math.cos(a))+","+F(y+s*Math.sin(a)))}
    o+=PG(p.join(" "),q||r?"n":"hs");const sg=v=>v>0?"+"+v:""+v;tx+=T(F(x),F(y+4),q||r?sg(q)+","+sg(r):"0,0",q||r?"":"ta")}
  return o+tx};

/* SDF : union dure (min) et union adoucie (smin polynomial). */
const sdf=()=>{const blob=(ox,k)=>{const a=[ox-34,76,34],b=[ox+34,76,34],d=(x,y)=>{const da=Math.hypot(x-a[0],y-a[1])-a[2],db=Math.hypot(x-b[0],y-b[1])-b[2];
      if(!k)return Math.min(da,db);const h=Math.max(k-Math.abs(da-db),0)/k;return Math.min(da,db)-h*h*k/4},p=[];
    for(let i=0;i<120;i++){const an=i*Math.PI/60;let lo=0,hi=110;for(let n=0;n<24;n++){const m=(lo+hi)/2;d(ox+m*Math.cos(an),76+m*Math.sin(an))<0?lo=m:hi=m}
      p.push(F(ox+lo*Math.cos(an))+","+F(76+lo*Math.sin(an)))}return p.join(" ")};
  return PG(blob(140,0),"n")+C(140-34,76,2,"f")+C(140+34,76,2,"f")
    +PG(blob(380,40),"hs")+C(380-34,76,34,"s d")+C(380+34,76,34,"s d")};

/* Domain warping : une grille droite, puis la même lue à travers un décalage lisse. */
const warp=()=>{let o="";const NA=vn(9),NB=vn(14),wx=(x,y)=>14*NA(x/40+y/55+3),wy=(x,y)=>12*NB(y/38+x/60+9);
  for(let i=0;i<=8;i++){const x=50+i*22;o+=L(x,38,x,138,"","");let d="";for(let y=38;y<=138;y+=4)d+=(d?" L":"M")+F(x+244+wx(x,y))+" "+F(y+wy(x,y));o+=P(d,"a","")}
  for(let j=0;j<=5;j++){const y=38+j*20;o+=L(50,y,226,y,"","");let d="";for(let x=50;x<=226;x+=4)d+=(d?" L":"M")+F(x+244+wx(x,y))+" "+F(y+wy(x,y));o+=P(d,"a","")}
  return o};

export default {
"bsp dungeon generation":[150,
  R(60,14,400,110,"n")+L(230,14,230,124,"d lm","")+L(60,74,230,74,"d lm","")+L(350,14,350,124,"d lm","")+L(350,64,460,64,"d lm","")
  +L(140,58,140,88,"w3","")+L(173,50,252,50,"w3","")+L(318,45,372,45,"w3","")+L(410,50,410,80,"w3","")
  +R(85,26,90,34,"hs")+R(110,86,80,26,"hs")+R(250,36,70,60,"hs")+R(370,24,60,28,"hs")+R(385,78,55,34,"hs")
  +T(60,142,"pointillés : découpes","tm","start")+T(460,142,"une salle par zone","ta","end"),
  `Le rectangle est coupé en deux, puis chaque moitié à son tour. Chaque zone finale reçoit une salle, et les couloirs relient les zones sœurs.`],
"cellular automata caves":[146,
  caves()+T(136,14,"départ : 45 % de murs","tm")+T(384,14,"après 4 passes","ta")+L(240,74,280,74)+T(260,140,"mur si au moins 5 des 9 cases autour","tm"),
  `Un bruit de murs tiré au hasard, puis la même grille après quatre passes de la règle de majorité : les murs se regroupent et des poches de grotte apparaissent.`],
"drunkard's walk":[142,
  walk()+T(80,136,"● départ","","start")+T(440,136,"● marcheur","ta","end")+T(260,136,"clair : creusé","tm"),
  `Le marcheur part du centre d'une carte pleine et creuse chaque case traversée. Tout ce qui est ouvert est donc relié.`],
"greedy meshing":[146,
  gmesh()+L(222,76,298,76)+T(130,16,`${GN} carrés, un par face`,"tm")+T(390,16,`${GQ.length} rectangles`,"ta")+T(260,140,"mêmes faces, même surface","tm"),
  `Les faces voisines de même type sont fusionnées en rectangles aussi grands que possible : la surface est la même, avec bien moins de géométrie.`],
"marching cubes":[156,
  msq()+T(20,60,"● coin dedans","ta","start")+T(20,82,"○ coin dehors","","start")+T(20,104,"— surface","ta","start"),
  `Le principe vu en coupe 2D : chaque case regarde lesquels de ses coins sont dans la matière et trace le morceau de surface correspondant, placé par interpolation sur les arêtes.`],
"autotiling (bitmasking)":[150,
  R(74,20,34,34,"hs")+R(108,54,34,34,"hs")+R(74,88,34,34,"n")+R(40,54,34,34,"n")+R(74,54,34,34,"n")
  +T(91,42,"1","ta")+T(125,76,"2","ta")+T(91,110,"4","tm")+T(57,76,"8","tm")+T(91,76,"?")
  +L(160,71,208,71)+T(262,66,"1 + 2 = 3","ta")+T(262,84,"indice de tuile")+L(318,71,366,71)
  +R(380,41,60,60,"n")+L(380,41,380,101,"w","")+L(380,101,440,101,"w","")+T(410,126,"tuile n° 3"),
  `Chaque voisine de même terrain allume un bit (haut 1, droite 2, bas 4, gauche 8). Ici haut et droite sont pris : la tuile n° 3 porte un bord en bas et à gauche.`],
"heightmap":[150,
  (()=>{const H=[[2,3,4,3,2,1],[3,5,7,6,3,2],[4,7,9,8,5,2],[2,4,6,5,3,1]];let o="";
    for(let y=0;y<4;y++)for(let x=0;x<6;x++)o+=R(40+x*24,22+y*24,24,24,"n")+OP(40+x*24,22+y*24,24,24,(1-H[y][x]/10).toFixed(2));
    o+=R(40,70,144,24,"s a w3");let d="";H[2].forEach((v,i)=>{d+=(i?" L":"M")+(320+i*32)+" "+(124-v*10)});
    o+=AX(300,124,500,20)+P(d,"a w3","");H[2].forEach((v,i)=>{o+=C(320+i*32,124-v*10,3,"af")});return o})()
  +L(196,82,284,82)+T(112,138,"image : clair = haut","tm")+T(400,142,"la ligne encadrée, en relief","ta")+T(294,26,"altitude","tm","end"),
  `Chaque pixel de l'image code une altitude. La ligne encadrée, lue de gauche à droite, donne le profil du terrain (valeurs illustratives).`],
"fractal brownian motion (fbm) / octaves":[150,
  T(20,38,"octave 1","","start")+T(20,82,"octave 2","","start")+T(20,118,"octave 3","","start")
  +P(curve(O1,100,250,34,50),"","")+P(curve(O2,100,250,78,50),"","")+P(curve(O3,100,250,114,50),"","")
  +T(175,142,"fréquence × 2, amplitude ÷ 2","tm")+L(264,74,304,74)+P(curve(OS,320,500,74,60),"a w3","")+T(410,142,"somme","ta"),
  `Chaque octave oscille deux fois plus vite et deux fois moins fort que la précédente. Leur somme a de grandes formes et du détail.`],
"domain warping":[156,
  warp()+L(236,88,272,88)+T(138,14,"bruit(p)","tm")+T(382,14,"bruit(p + décalage)","ta"),
  `La grille de gauche représente l'espace lu tel quel. À droite, chaque point est décalé par un autre bruit avant la lecture : tout ce qu'on y dessine se tord de la même façon.`],
"poisson-disk sampling":[146,
  pts()+T(145,16,"tirage au hasard","tm")+T(385,16,"Poisson-disk","ta")+T(385,142,"disque : aucun voisin plus près","ta"),
  `À gauche, des points tirés au hasard : des paquets et des trous. À droite, aucun point n'a de voisin à l'intérieur de son disque, et la répartition est régulière sans être alignée.`],
"voronoi diagram / delaunay triangulation":[160,
  vor()+T(342,60,"— cellules de Voronoï","","start")+T(342,84,"- - triangles de","ta","start")+T(342,100,"    Delaunay","ta","start"),
  `Chaque cellule de Voronoï réunit ce qui est plus proche de son point que de tout autre. Relier les points dont les cellules se touchent donne la triangulation de Delaunay.`],
"cube sphere":[152,
  cs()+T(20,60,"● grille du cube","","start")+T(20,82,"● poussée sur","ta","start")+T(20,98,"  la sphère","ta","start")+T(500,80,"vue en coupe","tm","end"),
  `Chaque sommet de la grille du cube est poussé à la même distance du centre. Les points réguliers sur le cube se resserrent sur la sphère près des coins.`],
"terrain lod (clipmaps / cdlod / quadtree)":[164,
  lod()+T(124,156,"quadtree")+T(396,156,"clipmaps")+T(260,80,"● caméra","ta"),
  `Deux façons de mettre les petits triangles près de la caméra : subdiviser un quadtree autour d'elle, ou emboîter des grilles centrées sur elle, chacune deux fois plus grossière.`],
"hex grid coordinates (cube / axial)":[164,
  hex()+T(262,52,"axial : (q, r)","","start")+T(262,76,"cube : s = −q − r","","start")+T(262,100,"q + r + s = 0","ta","start")+T(262,124,"distance = max(|q|,|r|,|s|)","","start"),
  `La case centrale et ses six voisines en coordonnées axiales (q, r). La troisième coordonnée s se déduit des deux autres, et la distance à l'origine se lit directement.`],
"signed distance field (sdf) modelling":[150,
  sdf()+T(140,138,"min(a, b) : union")+T(380,138,"smin(a, b) : union adoucie","ta"),
  `Deux sphères décrites par leur distance. Le minimum des deux distances donne l'union, avec un pli à la jonction ; un minimum adouci fond les deux formes.`],
};
