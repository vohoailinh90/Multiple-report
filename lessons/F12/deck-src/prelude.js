const ID='F12',N=29;
const DA='#F3CDA9',TO='#2B1B22',NE='#FBF3E4',DE='#1F3A4D',TR='#DDE8F3',GO='#E8B98A',DO='#C8243A',C1='#CDBDF7',GB='#AFC6FF',HG='#8FD8D2',O2='#FFB27A',DI='#FFE066',XA='#D3CEDD',TI='#B5DE98',HO='#F9BBD0',NAU='#6B4A2E',SP='#EBCF9C',LA='#B8CCD6';
const X=['','#5A3FA0','#9A430C','#0F6B66','#2F4E9E','#A0305E','#5F5A75','#3B6B1F'],TC=['','Tiếng gõ bàn','Cất','Dán','Nhìn','Phía người giúp','Thử và kiểm lại','Nhớ và đọc thêm'],CM=['',C1,O2,HG,GB,HO,XA,TI];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const Q=(n,c,k,t,f,s)=>S('PAGE',n,k?DE:NE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
const tay=(x,y,u,f,s,o)=>{const p=s*40,g=s<0?o.l:o.r,q=g||[s*72,-124],c=x+q[0]*u,e=y+q[1]*u;L(x+p*u,y-222*u,c,e,I,34*u);L(x+p*u,y-222*u,c,e,f,24*u);E(c-17*u,e-17*u,34*u,34*u,DA,{w:5*u})};
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-38,4].forEach(p=>{r(p,-120,34,112,'#8A86A0',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,148,f,34);[-1,1].forEach(s=>tay(x,y,u,f,s,o));
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.m==1)e(-10+g,-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?-288:-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{const q=c=>0;go=(c,g)=>[-16,-5,5,16].forEach(j=>L(m+j,n,a+(m-a)*q(c),b+(n-b)*q(c),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
const hanh=mk('#3F9B78',{k:1}),bac=mk('#4F6D8F',{h:'#A7A2AD'}),van=mk('#B56BB0',{k:3}),dung=mk('#E0705A',{}),vo=mk('#C77DA8',{k:1}),cau=mk('#D9A441',{h:'#8A5A32'}),dn=mk('#7C95B8',{h:'#A7A2AD',k:1}),la=mk('#8E86B8',{}),bs=mk('#E3E8EF',{h:'#8A5A32'}),bo=(x,y,u,o)=>{ng(x,y,u,'#8C6A4A',o);R(x+((o&&o.g||0)-20)*u,y-290*u,40*u,9*u,TO,{r:4,s:0})};
const fr=(x,y,u,o={})=>{ng(x,y,u,'#6E6A7C',Object.assign({h:'#A7A2AD',m:0},o));const g=o.g||0;E(x+(g-30)*u,y-292*u,60*u,54*u,'#E6E2EC',{w:4*u});R(x+(g-11)*u,y-280*u,22*u,6*u,'#7A2B2B',{r:3,s:0})};
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-32,6].forEach(p=>{r(p,-66,26,56,'#6B7FA8',8);r(p-4,-18,32,18,I,8,1)});if(o.k)[-98,54].forEach(p=>e(p,-250,46,56,h));r(-44,-156,88,104,f,32);
[-1,1].forEach(s=>{const q=(s<0?o.l:o.r)||[s*66,-76];L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,I,30*u);L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,f,20*u);E(x+q[0]*u-15*u,y+q[1]*u-15*u,30*u,30*u,DA,{w:5*u})});
e(-66,-284,132,122,h);e(-59,-266,118,112,DA);e(-52,-278,104,44,h,1);e(-28+g,-216,12,16,I,1);e(16+g,-216,12,16,I,1);if(o.m==1)e(-12+g,-190,24,22,'#7A2B2B',1);else A(x+g*u,y+(o.m==2?-194:-168)*u,16*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u)};
const tim=(x,y,s,c=DO)=>{const d=s*.5;G(x-d,y-d,2*d,2*d,4,c,{s:0});[-1,1].forEach(k=>E(x+k*d/2-d*.707,y-d/2-d*.707,d*1.414,d*1.414,c,{s:0}))};
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=50)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
const san=(x,y,w,h,f='#E8D3B0')=>{R(x,y,w,h,f,{r:28});R(x+3,y,w-6,h-30,f,{r:0,s:0});L(x,y,x+w,y,I,5)};
const ban=(x,y,w,h=150)=>{[x+30,x+w-54].forEach(a=>R(a,y,24,h,NAU,{r:4}));R(x,y-26,w,34,'#B47A48',{r:10})};
const lup=(x,y,s)=>{L(x+s*.32,y+s*.32,x+s*.72,y+s*.72,I,s*.16);E(x-s*.45,y-s*.45,s*.9,s*.9,W)};
// ảnh cũ: tâm x, mép trên y, rộng w cao 1.2w; k tóc dài, b ria (bố), n mũ, m miệng, c nền, t băng dính
const pf=(x,y,w,o={})=>{const u=w/120,e=(a,b,c,d,f,z)=>E(x+a*u,y+b*u,c*u,d*u,f,{w:Math.max(3,4*u),s:z?0:I});R(x-w/2,y,w,w*1.2,W,{r:8*u,w:Math.max(4,5*u),d:o.d});R(x-49*u,y+10*u,98*u,104*u,o.c||SP,{r:5*u,w:3});if(o.q){D(x-49*u,y+10*u,98*u,104*u,'?',70*u);return}
if(o.k)R(x-36*u,y+30*u,72*u,76*u,TO,{r:24*u,s:0});e(-34,22,68,68,o.h||TO);e(-29,32,58,62,DA);if(o.n){R(x-36*u,y+22*u,72*u,20*u,'#5E8C4A',{r:9*u,w:3});}else e(-26,26,52,22,o.h||TO,1);
if(o.b){L(x-20*u,y+50*u,x-6*u,y+57*u,I,5*u);L(x+20*u,y+50*u,x+6*u,y+57*u,I,5*u);R(x-13*u,y+73*u,26*u,7*u,TO,{r:3*u,s:0})}e(-16,59,8,10,I,1);e(8,59,8,10,I,1);A(x,y+(o.m==2?74:91)*u,9*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',4*u);if(o.t)R(x-24*u,y-9*u,48*u,20*u,DI,{r:3,w:3})};
const PB={b:1,c:LA},PA={k:1,m:2,c:SP};
const coc=(x,y,t='Cộc, cộc, cộc',z=40,c=I)=>{[22,42].forEach(r=>A(x,y,r,200,340,c,6));if(t)T(x-220,y-112,440,60,t,z,c,{b:1,c:1})};
const vv=(x,y,s,c='#2E7D32',w=16)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,w);
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=CM[n<6?1:n<7?2:n<10?3:n<14?4:n<17?5:n<24?6:7];R(x-17,y-22,34,42,W,{r:4,w:4});R(x-12,y-17,24,28,c,{r:2,s:0});E(x-6,y-12,12,12,I,{s:0});E(x-9,y+1,18,10,I,{s:0})};
