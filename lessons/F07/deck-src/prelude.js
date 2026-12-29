const ID='F07',N=28;
const DA='#F3CDA9',TO='#2B1B22',NE='#FBF3E4',DE='#17384A',DK='#24526A',TR='#D9ECF2',CO='#8CC084',GO='#B9794A',DO='#B8243A',C1='#FF9E7A',DI='#8FD0A8',O2='#FFD24D',LU='#8FB8F0',XA='#D3CEDD',TI='#E3C7F0';
const X=['','#A8431E','#2B6B45','#7A5200','#2F5596','#6B6480','#7A3F95'],TC=['','Đoàn người','Đi','Ở','Lùi','Đứng vững tới đâu','Nhìn lại'];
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
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{const q=c=>c==I?0:5/Math.hypot(a-m,b-n);go=(c,g)=>[-16,-5,5,16].forEach(j=>L(m+j,n,a+(m-a)*q(c),b+(n-b)*q(c),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
const mai=mk('#5DBB8A',{k:3}),ba=mk('#A98BD0',{k:3,h:'#A7A2AD'}),chu=mk('#F2A93B',{}),kien=mk('#6C8FD9',{}),meK=mk('#4FA6A0',{k:1,h:'#8A8590'});
// bé cao 280u: k bím tóc, m g l r như ng
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-32,6].forEach(p=>{r(p,-66,26,56,'#6B7FA8',8);r(p-4,-18,32,18,I,8,1)});if(o.k)[-98,54].forEach(p=>e(p,-250,46,56,h));r(-44,-156,88,104,f,32);
[-1,1].forEach(s=>{const q=(s<0?o.l:o.r)||[s*66,-76];L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,I,30*u);L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,f,20*u);E(x+q[0]*u-15*u,y+q[1]*u-15*u,30*u,30*u,DA,{w:5*u})});
e(-66,-284,132,122,h);e(-59,-266,118,112,DA);e(-52,-278,104,44,h,1);e(-28+g,-216,12,16,I,1);e(16+g,-216,12,16,I,1);if(o.m==1)e(-12+g,-190,24,22,'#7A2B2B',1);else A(x+g*u,y+(o.m==2?-194:-168)*u,16*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u)};
// em bé quấn khăn
const em=(x,y,s,o={})=>{E(x-s*.45,y-s*.28,s,s*.56,o.f||'#BDF0FF');E(x-s*.72,y-s*.27,s*.52,s*.52,DA);[-.58,-.42].forEach(a=>L(x+s*a,y-s*.02,x+s*(a+.09),y-s*.02,I,5));E(x-s*.49,y+s*.07,s*.07,s*.07,'#7A2B2B',{s:0})};
// bình sữa
const bi=(x,y,s,a=0)=>{E(x-s*.09,y-s*.72,s*.18,s*.26,'#F3B58A',{w:4});R(x-s*.25,y-s*.54,s*.5,s*.16,C1,{r:6,w:4});R(x-s*.21,y-s*.4,s*.42,s*.8,'#EAF7FB',{r:s*.1});R(x-s*.21+4,y,s*.42-8,s*.4-5,W,{r:s*.07,s:0});[-.24,-.08].forEach(k=>L(x-s*.02,y+s*k,x+s*.12,y+s*k,'#7FA9B8',4))};
// người trong đoàn cao s: d hướng, e giặc
const dn=(x,y,s,f,o={})=>{const d=o.d||1;if(o.e)L(x+d*s*.34,y,x+d*s*.34,y-s*1.05,I,7);else if(!o.n)E(x-d*s*.34-s*.15,y-s*.62,s*.3,s*.36,GO,{w:4});R(x-s*.2,y-s*.56,s*.4,s*.54,f,{r:s*.12,w:4});E(x-s*.21,y-s*.96,s*.42,s*.44,DA,{w:4});[-.02,.12].forEach(k=>E(x+d*s*k-s*.025+(d<0?0:0),y-s*.77,s*.05,s*.07,I,{s:0}));if(o.e){L(x-s*.13,y-s*.86,x-s*.02,y-s*.81,I,5);L(x+s*.13,y-s*.86,x+s*.02,y-s*.81,I,5)}};
const DM=['#5B8DEF','#5DBB8A','#F2A93B','#A98BD0','#F27BA5','#4FA6A0'];
const doan=(x,y,s,n,o={})=>{for(let i=0;i<n;i++)dn(x+i*s*(o.p||.8),y,s,o.e?'#D9482B':DM[(i+(o.c||0))%6],o)};
// lều trạm: chân giữa x,y rộng 1.2s
const leu=(x,y,s,f,t)=>{L(x,y-s,x,y-s*1.35,I,6);G(x-s*.115,y-s*1.36,s*.34,s*.22,3,DO,{a:90,w:4});G(x-s*.6,y-s,s*1.2,s*1.333,3,f);G(x-s*.2,y-s*.5,s*.4,s*.667,3,'#3B2A22',{w:4});if(t)D(x-s*.9,y+8,s*1.8,60,t,36)};
const DG=(x,y,w,c=GO)=>L(x,y,x+w,y,c,16);
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=50)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=n<7?C1:n<10?DI:n<12?O2:n<16?LU:n<20?XA:TI;E(x-20,y-20,40,40,c,{w:4});G(x-10,y-11,20,19,3,I,{s:0})};
