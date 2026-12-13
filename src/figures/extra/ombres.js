import { T, L, P, C, box, R, PG, AX, ND } from "../kit.js";
const r1=v=>Math.round(v*10)/10;
const RAD=Math.PI/180;
const EL=(cx,cy,rx,ry,c="n",o="")=>`<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${o?` opacity="${o}"`:""}/>`;
/* Pages d'une shadow map virtuelle touchées par le champ de la caméra (triangle A, B, D). */
const inTri=(x,y)=>{const s=(ax,ay,bx,by)=>(bx-ax)*(y-ay)-(by-ay)*(x-ax);const a=s(100,126,320,24),b=s(320,24,320,96),c=s(320,96,100,126);return (a<=0&&b<=0&&c<=0)||(a>=0&&b>=0&&c>=0);};
let pages="";for(let i=0;i<10;i++)for(let j=0;j<4;j++){let hit=false;for(let u=0;u<=4;u++)for(let v=0;v<=4;v++)if(inTri(80+24*i+6*u,14+24*j+6*v))hit=true;if(hit)pages+=R(80+24*i,14+24*j,24,24,"hs");}
/* Capsule : rectangle arrondi allant de (x1,y1) à (x2,y2). */
const cap=(x1,y1,x2,y2,w)=>{const l=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)/RAD;return `<rect class="hs" x="${-w/2}" y="${-w/2}" width="${r1(l+w)}" height="${w}" rx="${w/2}" transform="translate(${x1} ${y1}) rotate(${r1(a)})"/>`;};
const LIMBS=[[0,84,-14,122],[0,84,14,122],[0,48,-22,78],[0,48,22,78],[0,40,0,84]];

export default {
"virtual shadow maps": [158,
  pages+Array.from({length:11},(_,i)=>L(80+24*i,14,80+24*i,110,"lm","")).join("")+Array.from({length:5},(_,j)=>L(80,14+24*j,320,14+24*j,"lm","")).join("")
  +L(100,126,320,24,"","")+L(100,126,320,96,"","")+C(100,126,5,"f")
  +T(92,130,"caméra","tm","end")+T(230,148,"shadow map découpée en pages","tm")
  +T(338,50,"pages vues : calculées","ta","start")+T(338,66,"et gardées en cache","ta","start")+T(338,98,"autres pages : vides","tm","start"),
  `La shadow map est immense, mais découpée en pages. Seules celles que le champ de la caméra recouvre sont calculées, puis gardées en cache.`],
"ray-traced shadows": [160,
  L(30,130,490,130,"","")+L(45,130,161,130,"a w3","")+L(222,130,338,130,"a w3","")+L(161,130,222,130,"w","")
  +L(200,130,200,78,"","")+L(200,130,254.7,78,"","")+L(260,130,232.6,78,"","")
  +L(260,130,319,18,"a","a")+L(400,130,202,18,"a","a")+L(400,130,320,18,"a","a")
  +R(200,8,120,8,"hs")+R(180,70,90,8,"f")+C(200,130,4,"f")+C(260,130,4,"af")+C(400,130,4,"n")
  +T(344,20,"lumière étendue","tm","start")+T(170,80,"obstacle","tm","end")
  +T(192,150,"ombre","tm")+T(280,150,"pénombre","ta")+T(400,150,"éclairé","tm"),
  `De chaque point, des rayons partent vers la lumière. Tous arrêtés : ombre. Tous passés : éclairé. Une partie seulement : pénombre.`],
"contact shadows": [150,
  L(30,120,490,120,"","")+L(200,120,250,120,"w","")+L(220,120,432,28,"d lm","")+L(80,120,292,28,"d lm","")
  +L(80,120,117,104,"","k")+L(220,120,248,108,"a","a")+R(250,104,26,16,"f")+C(440,24,8,"hs")+C(80,120,3,"f")+C(220,120,3,"af")
  +T(440,50,"lumière","tm")+T(80,140,"libre","tm")+T(270,140,"rayon court : touche le caillou","ta"),
  `Depuis chaque point, un rayon très court part vers la lumière. S'il bute sur un petit objet tout proche, le point reçoit l'ombre de contact que la shadow map avait manquée.`],
"shadow bias / acne / peter-panning": [150,
  L(40,100,240,100,"","")+[0,1,2,3,4].map(k=>L(40+40*k,100,60+40*k,100,"a w","")).join("")
  +[0,1,2,3,4].map(k=>L(40+40*k,86,80+40*k,114,"","")+(k?L(40+40*k,114,40+40*k,86,"lm",""):"")).join("")
  +L(62,24,46,66)+T(72,36,"lumière","tm","start")+T(190,60,"shadow map","tm")
  +L(290,110,490,110,"","")+R(330,60,40,50,"n")+L(392,110,470,110,"w","")+L(370,120,392,120,"a","")+L(370,114,370,126,"a","")+L(392,114,392,126,"a","")
  +T(140,140,"sans biais : acné","tm")+T(388,140,"trop de biais : ombre décollée","ta"),
  `À gauche, la profondeur enregistrée par la shadow map forme des marches : la surface passe tantôt devant, tantôt derrière, d'où des rayures d'ombre. À droite, un décalage trop fort détache l'ombre de l'objet.`],
"specular occlusion": [140,
  P("M40 60 H180 V120 H300 V60 H480","w3","")
  +L(270,14,182,93,"","k")+L(180,95,206,118,"a","a")+C(270,14,4,"f")
  +T(282,18,"œil","tm","start")+T(316,84,"direction du reflet","ta","start")+T(316,100,"bouchée par le creux","ta","start")+T(110,84,"creux","tm"),
  `Depuis la paroi du creux, la direction du reflet bute sur le fond : il n'y a pas de ciel à refléter, donc le reflet doit être atténué.`],
"bent normals": [150,
  `<path class="as" d="M250 120 L300 57.6 A80 80 0 0 0 170 120 Z"/>`
  +L(60,120,460,120,"","")+L(330,120,330,20,"w3","")+L(250,120,330,20,"d lm","")
  +L(250,120,250,48,"","k")+L(250,120,217.5,52.4,"a","a")+C(250,120,4,"f")
  +T(256,40,"normale","tm","start")+T(208,44,"bent normal","ta","end")+T(110,84,"ciel dégagé","tm")+T(340,60,"mur","tm","start"),
  `Près du mur, le point ne voit le ciel que d'un côté (zone orangée). La bent normal pointe vers le milieu de cette ouverture, au lieu de rester perpendiculaire au sol.`],
"capsule shadows (characters)": [160,
  L(40,128,480,128,"","")
  +C(130,28,9,"n")+LIMBS.map(([a,b,c,d])=>L(130+a,b,130+c,d+(b===84?6:0),"w3","")).join("")
  +L(200,80,290,80)
  +EL(370,131,56,7,"as","0.6")+EL(370,131,34,4,"as")
  +LIMBS.map(([a,b,c,d],i)=>cap(370+a,b,370+c,d,i===4?20:i<2?12:10)).join("")+C(370,28,9,"hs")
  +T(130,150,"personnage","tm")+T(370,150,"capsules : ombre douce","ta"),
  `Pour l'ombre, le personnage est remplacé par quelques capsules, bien plus simples à calculer. Elles suffisent à poser une ombre douce sous lui.`],
};
