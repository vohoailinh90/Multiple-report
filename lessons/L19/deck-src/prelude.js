const ID='L19',N=19,O='#F47B20',D='#1F5FE0',U='#0A7F57',Y='#FFD23F',Q='#6B3FC9',F='#C2185B',Z='#55606B',X='#7A4F35',GY='#CFD8DA',CL={B:O,G:O,C:D,D:D,E:U,S:U};
const tok=(x,y,k)=>{const s=k?W:I;L(x,y,x,y-14,s,5);R(x-13,y-20,26,9,O,{s:0,r:4});R(x-30,y-3,24,20,D,{w:3,s,r:2});R(x+6,y-3,24,20,U,{w:3,s,r:2});E(x-11,y-4,22,22,W,{w:3,s})};
// round pin badge
const BG=(x,y,l,r=22)=>{E(x-r,y-r,2*r,2*r,CL[l],{w:3});T(x-r,y-r,2*r,2*r,l,r*1.15,CL[l]===O?I:W,{b:1,c:1})};
// valve: centre x,y, size s; o.off closed, o.n/o.m pipe lengths, o.l/o.r pipe colours
const V=(x,y,s,o={})=>{const n=(o.n||2.6)*s,m=(o.m||2.6)*s,z=o.w||5;L(x,y,x,y-1.8*s,I,.24*s);R(x-1.1*s,y-2.1*s,2.2*s,.5*s,O,{r:.25*s,w:z});
R(x-n-.7*s,y-.6*s,n,1.2*s,o.l||D,{r:0,w:z});R(x+.7*s,y-.6*s,m,1.2*s,o.off?W:o.r||U,{r:0,w:z,d:o.off&&1});E(x-s,y-s,2*s,2*s,W,{w:z});
if(o.off)R(x-.2*s,y-.9*s,.4*s,1.8*s,I,{s:0,r:3});else{L(x-.6*s,y+.15*s,x+.4*s,y+.15*s,D,.24*s,{a:1,z:.6*s})}};
// circuit symbol: kind b|m|j + n|p, centre x,y, unit s; t = badge radius. p types are drawn upside down (E/S on top)
const SY=(k,x,y,s,t)=>{const f=k[1]=='p'?-1:1,n=f>0,q=Math.max(4,s*.07),a={a:1,z:s*.32},g=(a,b,c,d,l,w,o)=>L(x+a*s,y+b*s*f,x+c*s,y+d*s*f,l,w||q,o),v=k[0]=='b'?.72:.42;
g(.65,-v,.65,-1.25,D);g(.65,v,.65,1.25,U);
if(k[0]=='b'){g(0,-.5,0,.5,I,q*1.6);g(-1.15,0,0,0,O);g(0,-.22,.65,-.72,D);n?g(0,.22,.48,.59,U,q,a):g(.62,.7,.19,.37,U,q,a);n||g(.19,.37,0,.22,U);n&&g(.48,.59,.65,.72,U)}
else{g(0,-.42,.65,-.42,D);g(0,.42,.65,.42,U);
if(k[0]=='m'){g(-1.15,0,-.24,0,O);g(-.24,-.5,-.24,.5,O,q*1.4);for(const i of[-.42,0,.42])g(0,i-.13,0,i+.13,I,q*1.5);g(.65,0,.65,.42,U);n?g(.65,0,.24,0,U,q,a):g(0,0,.36,0,U,q,a);g(n?.2:.4,0,n?0:.65,0,U)}
else{g(0,-.62,0,.62,I,q*1.6);n?g(-1.15,0,-.22,0,O,q,a):g(0,0,-.5,0,O,q,a);n||g(-.5,0,-1.15,0,O)}}
if(t){const e=k[0]=='b';BG(x-1.15*s-t,y,e?'B':'G',t);BG(x+.65*s+t*1.5,y-1.1*s*f,e?'C':'D',t);BG(x+.65*s+t*1.5,y+1.1*s*f,e?'E':'S',t)}};
const GD=(x,y,s=30)=>{for(const i of[0,1,2])L(x-s+i*s*.33,y+i*s*.4,x+s-i*s*.33,y+i*s*.4,I,5)};
const LP=(x,y,r,on)=>{if(on)for(let i=0;i<8;i++){const t=(i+.5)*Math.PI/4,c=Math.cos(t),s=Math.sin(t);L(x+c*r*1.25,y+s*r*1.25,x+c*r*1.6,y+s*r*1.6,'#C78A00',6)}E(x-r,y-r,2*r,2*r,on?Y:GY);const d=r*.68;L(x-d,y-d,x+d,y+d,I,5);L(x-d,y+d,x+d,y-d,I,5)};
// switch circuit: n = load above (low-side), p = load below (high-side)
const CK=(k,x,y,s,on,t=22)=>{const c=x+.65*s,h=1.25*s,r=.4*s,n=k[1]=='n',a=n?y-h-.35*s-2*r:y-h-.2*s,b=n?y+h+.12*s:y+h+.5*s+2*r,l=n?y-h-.2*s-r:y+h+.2*s+r;L(c,a,c,y-h,I,5);L(c,y+h,c,b,I,5);LP(c,l,r,on);L(c-.5*s,a,c+.5*s,a,I,7);T(c-.5*s-82,a-24,72,48,'+V',30,I,{b:1,r:1});GD(c,b,.3*s);
SY(k,x,y,s);const g=x-1.15*s;L(g-1.1*s,y,g,y,O,5);R(g-.8*s,y-.15*s,.6*s,.3*s,W,{r:4});if(t){const e=k[0]=='b';BG(c+t*1.7,y-s,n?(e?'C':'D'):(e?'E':'S'),t);BG(c+t*1.7,y+s,n?(e?'E':'S'):(e?'C':'D'),t);BG(x-.55*s,y-t*1.6,e?'B':'G',t)}};
const CH=(x,y,w,t,f,c=W,z=28)=>B(x,y,w,52,f,t,z,c,{r:26,w:4,x:{}});
