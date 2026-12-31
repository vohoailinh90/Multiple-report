const ID='L19',N=27,O='#F47B20',BL='#1F5FE0',U='#0A7F57',Y='#FFD23F',DK='#12303A',GY='#CFD8DA',DO='#D42A20',NU='#8CD3FF',DE='#2B3338',SOI='#8A5A3B',LA='#7DBE3C';
const X=['','#6B3FC9','#7A4F35','#4CC9C0','#B3261E','#55606B'],BG=['','#F1EBFC','#F7ECE2','#E2F5F4','#FDE9E5','#EDF1F2'],TC=['','Cái van','Vật liệu và kích thước','Điều khiển','Hư hỏng','Ôn lại'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const Q=(n,c,k,t,s,f)=>S('PAGE',n,k?DK:BG[c],'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k,cx:c==3?I:W});
const AR=(a,b,c,d,k=I,w=12)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=16)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const SO=(x,y,n,f=I,c=W)=>{E(x-30,y-30,60,60,f,{w:4});D(x-30,y-30,60,60,''+n,36,c)};
// van ngang: tâm x,y; cỡ s; o.off khóa; o.n o.m dài ống trái, phải
const V=(x,y,s,o={})=>{const n=(o.n||2.4)*s,m=(o.m||2.4)*s,z=o.w||5,f=o.off;L(x,y,x,y-1.8*s,o.s||I,.24*s);R(x-1.1*s,y-2.1*s,2.2*s,.5*s,O,{r:.25*s,w:z});
R(x-n-.7*s,y-.6*s,n,1.2*s,BL,{r:0,w:z});R(x+.7*s,y-.6*s,m,1.2*s,f?W:U,{r:0,w:z,d:f&&1});E(x-s,y-s,2*s,2*s,W,{w:z});
if(f)R(x-.2*s,y-.9*s,.4*s,1.8*s,DO,{s:0,r:3});else L(x-.6*s,y,x+.35*s,y,BL,.26*s,{a:1,z:.65*s})};
// van đứng: vào ở trên, ra ở dưới, điều khiển bên trái
const VV=(x,y,s)=>{L(x,y,x-1.8*s,y,I,.24*s);R(x-2.2*s,y-1.1*s,.5*s,2.2*s,O,{r:.25*s});R(x-.6*s,y-2.1*s,1.2*s,1.4*s,BL,{r:0});R(x-.6*s,y+.7*s,1.2*s,1.4*s,U,{r:0});E(x-s,y-s,2*s,2*s,W);L(x,y-.6*s,x,y+.35*s,BL,.26*s,{a:1,z:.65*s})};
const LP=(x,y,r,on)=>{if(on)for(let i=0;i<8;i++){const t=(i+.5)*Math.PI/4,c=Math.cos(t),s=Math.sin(t);L(x+c*r*1.25,y+s*r*1.25,x+c*r*1.6,y+s*r*1.6,'#E5A100',8)}E(x-r,y-r,2*r,2*r,on?Y:GY);const d=r*.68;L(x-d,y-d,x+d,y+d,I,5);L(x-d,y+d,x+d,y-d,I,5)};
const TAY=(x,y,u,f,s,q)=>{const a=x+s*44*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,'#F3CDA9',{w:4*u})};
// Minh, chân ở y, cao 350u; m 1 hoảng; g ông thợ
const MI=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),g=o.g,f=g?'#93A4AE':'#F7A8A0',h=g?'#E3E7E8':'#33211C';
r(-36,-60,30,60,'#4A5A78',6);r(6,-60,30,60,'#4A5A78',6);TAY(x,y,u,f,-1,o.l||[-82,-80]);TAY(x,y,u,f,1,o.r||[82,-80]);r(-50,-196,100,146,f,30);
e(-52,-306,104,112,h);e(-44,-290,88,98,'#F3CDA9');if(g)r(-24,-232,48,13,h,6,1);
e(-23,-256,12,16,I,1);e(11,-256,12,16,I,1);if(o.m)e(-10,-226,20,20,'#7A2B2B',1);else PL([-15,-219,-6,-211,6,-211,15,-219].map((v,i)=>i%2?y+v*u:x+v*u),'#7A2B2B',5*u);
r(-40,-336,80,56,g?'#55606B':'#F2D28B',24);r(-68,-292,136,16,g?'#55606B':'#F2D28B',8)};
// bo mạch biết ra lệnh: góc x,y; rộng w, cao .7w
const BO=(x,y,w,t,m)=>{const h=w*.7,c=x+w/2;R(x,y,w,h,'#2C5F7C',{r:w*.06});for(const i of[0,1])for(const j of[0,1])E(x+w*(.05+i*.82),y+h*(.07+j*.74),w*.08,w*.08,Y,{w:3});R(x+w*.2,y+h*.14,w*.6,h*.44,DE,{r:10,w:4});for(const i of[-1,1])E(c+i*w*.12-w*.035,y+h*.24,w*.07,w*.09,'#BDF5FF',{s:0});m?E(c-w*.03,y+h*.42,w*.06,w*.06,O,{s:0}):R(c-w*.06,y+h*.44,w*.12,w*.03,'#BDF5FF',{s:0,r:4});D(x+w*.14,y+h*.6,w*.72,h*.36,t||'Bo mạch',w*.115,W)};
// máy bơm: tâm x,y; cỡ s
const MB=(x,y,s,on)=>{R(x+.22*s,y-.8*s,.26*s,.6*s,'#7E95A3',{r:4});R(x+.22*s,y-.96*s,.62*s,.26*s,'#7E95A3',{r:.08*s});R(x-.46*s,y+.34*s,.92*s,.16*s,DE,{r:6});R(x-.64*s,y-.42*s,1.28*s,.8*s,'#A9BECA',{r:.28*s});
for(const i of[-1,1]){const a=x+i*.2*s;on?E(a-.05*s,y-.16*s,.1*s,.14*s,I,{s:0}):L(a-.07*s,y-.06*s,a+.07*s,y-.06*s,I,.045*s)}on==1?PL([x-.12*s,y+.1*s,x-.05*s,y+.17*s,x+.05*s,y+.17*s,x+.12*s,y+.1*s],I,.045*s):E(x-.05*s,y+.08*s,.1*s,.1*s,I,{s:0});
if(on)for(const [a,b] of[[.94,-.84],[1.08,-.72],[1.18,-.54],[1.24,-.32],[1.28,-.08]])E(x+a*s,y+b*s,.12*s,.15*s,NU,{w:3})};
// luống rau; k héo
const LU=(x,y,w,k)=>{const n=Math.round(w/80);for(let i=0;i<n;i++){const a=x+w*(i+.5)/n;L(a,y+6,a,y-22,k?'#9A7B3A':'#3D7A1E',7);for(const j of[-1,1])E(a+j*16-17,y-(k?24:42),34,20,k?'#C9A94E':LA,{w:3,a:j*(k?40:-30)})}R(x,y,w,44,SOI,{r:14})};
const PI=(x,y,w,h,t='PIN')=>{const v=h>w;v?R(x+w*.3,y-20,w*.4,24,GY,{r:5}):R(x+w-4,y+h*.3,24,h*.4,GY,{r:5});R(x,y,w,h,'#F3E3A0',{r:14});v?R(x,y,w,h*.22,'#D9A441',{r:14}):R(x+w*.78,y,w*.22,h,'#D9A441',{r:14});D(v?x:x+w*.78,y,v?w:w*.22,v?h*.22:h,'+',46);D(v?x:x+4,v?y+h*.8:y,v?w:w*.2,v?h*.2:h,'−',46);D(v?x:x+w*.18,v?y+h*.3:y,v?w:w*.6,v?h*.4:h,t,38)};
const RS=(x,y,w)=>{R(x-w/2,y-24,w,48,'#EBCB9A',{r:18});['#7A4F35',I,DO].forEach((c,i)=>R(x-w*.26+i*w*.2,y-22,w*.08,44,c,{s:0,r:0}))};
// transistor vỏ nhựa nhỏ: giữa x, đỉnh y, rộng s; c màu ba chân
const TO=(x,y,s,c,t,z)=>{c.forEach((k,i)=>{const a=x+(i-1)*.3*s;L(a,y+.8*s,a,y+1.65*s,I,.13*s);L(a,y+.8*s,a,y+1.63*s,k,.08*s)});R(x-s/2,y,s,s*.88,DE,{r:s*.1});if(t)D(x-s/2,y+s*.08,s,s*.72,t,z||s*.2,W)};
const KH=(x,y,s)=>[[0,0,1],[.5,-.5,.8],[-.2,-1,.7],[.4,-1.5,.5]].forEach(([a,b,r])=>E(x+a*s-r*s/2,y+b*s-r*s/2,r*s,r*s,'#9BA5A9',{w:3}));
const tok=(x,y,k)=>{const s=k?W:I;L(x,y,x,y-14,s,5);R(x-13,y-20,26,9,O,{s:0,r:4});R(x-30,y-3,24,20,BL,{w:3,s,r:2});R(x+6,y-3,24,20,U,{w:3,s,r:2});E(x-11,y-4,22,22,W,{w:3,s})};
