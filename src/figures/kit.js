/* Aides de dessin partagées par les séries de planches de src/figures/extra/. */
import { T, L, P, C, box } from "./base.js";
const R=(x,y,w,h,c="n",rx=0)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:""}/>`;
const PG=(pts,c="hs")=>`<polygon class="${c}" points="${pts}"/>`;
const AX=(x0,y0,x1,y1)=>L(x0,y0,x1,y0,"","")+L(x0,y0,x0,y1,"","");
const ND=(x,y,t,hi)=>C(x,y,14,hi?"hs":"n")+T(x,y+4,t,hi?"ta":"");
export { T, L, P, C, box, R, PG, AX, ND };
