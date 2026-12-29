const ID='F08',N=28;
const DA='#F3CDA9',TO='#2B1B22',NE='#FBF3E4',DE='#17384A',DK='#24526A',TR='#D9ECF2',CO='#8CC084',GO='#B9794A',DO='#B8243A',C1='#FF9E7A',HG='#F9B3C8',O2='#FFD24D',DI='#8FD0A8',LU='#8FB8F0',XA='#D3CEDD',TI='#E3C7F0';
const X=['','#A8431E','#A12F5C','#7A5200','#2B6B45','#6B6480','#7A3F95'],TC=['','Chiếc ghế','Thương','Giành','Buông','Đứng vững tới đâu','Nhìn lại'],CM=['',C1,HG,O2,DI,XA,TI];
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
const lan=mk('#F2A93B',{k:1}),bo=mk('#5B8DEF',{}),co=mk('#A98BD0',{k:3}),hung=mk('#6FA8A0',{}),vo=mk('#F27BA5',{k:3}),meH=mk('#A98BD0',{k:3,h:'#A7A2AD'}),bin=(x,y,u,o)=>be(x,y,u,'#5DBB8A',o);
// bé cao 280u: k bím tóc, m g l r như ng
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-32,6].forEach(p=>{r(p,-66,26,56,'#6B7FA8',8);r(p-4,-18,32,18,I,8,1)});if(o.k)[-98,54].forEach(p=>e(p,-250,46,56,h));r(-44,-156,88,104,f,32);
[-1,1].forEach(s=>{const q=(s<0?o.l:o.r)||[s*66,-76];L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,I,30*u);L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,f,20*u);E(x+q[0]*u-15*u,y+q[1]*u-15*u,30*u,30*u,DA,{w:5*u})});
e(-66,-284,132,122,h);e(-59,-266,118,112,DA);e(-52,-278,104,44,h,1);e(-28+g,-216,12,16,I,1);e(16+g,-216,12,16,I,1);if(o.m==1)e(-12+g,-190,24,22,'#7A2B2B',1);else A(x+g*u,y+(o.m==2?-194:-168)*u,16*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u)};
// em bé quấn khăn
const em=(x,y,s,o={})=>{E(x-s*.45,y-s*.28,s,s*.56,o.f||'#BDF0FF');E(x-s*.72,y-s*.27,s*.52,s*.52,DA);[-.58,-.42].forEach(a=>L(x+s*a,y-s*.02,x+s*(a+.09),y-s*.02,I,5));E(x-s*.49,y+s*.07,s*.07,s*.07,'#7A2B2B',{s:0})};
// ghế nhìn thẳng: chân giữa x,y cao 1.2s
const ghe=(x,y,s,f=O2,o={})=>{[-.3,.3].forEach(k=>L(x+k*s,y-s*1.15,x+k*s,y,I,10));R(x-s*.34,y-s*1.2,s*.68,s*.5,f,{r:s*.1,d:o.d});R(x-s*.4,y-s*.56,s*.8,s*.16,f,{r:s*.06,d:o.d})};
// lưng ghế sau bàn, tâm x, mép trên y
const lung=(x,y,w,h,f=O2)=>{[-1,1].forEach(k=>L(x+k*w*.4,y-14,x+k*w*.4,y+h,I,14));R(x-w/2,y,w,h,f,{r:22})};
// bàn ăn phủ khăn: mép trên y
const ban=(x,y,w,h,n=2)=>{R(x,y,w,h,'#F6E3C0',{r:6});R(x-16,y-16,w+32,34,GO,{r:14});for(let i=0;i<n;i++){const c=x+w*(i+.5)/n;R(c-36,y-50,72,34,W,{r:14})}};
// trái tim
const tim=(x,y,s,c=DO)=>{const d=s*.5;G(x-d,y-d,2*d,2*d,4,c,{s:0});[-1,1].forEach(k=>E(x+k*d/2-d*.707,y-d/2-d*.707,d*1.414,d*1.414,c,{s:0}))};
// vương miện: giữa đáy x,y
const vm=(x,y,s)=>{[-.5,-.17,.16].forEach(k=>G(x+k*s,y-s*.62,s*.34,s*.6,3,O2,{w:4}));R(x-s*.5,y-s*.22,s,s*.24,O2,{r:4,w:4})};
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=50)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=CM[n<8?1:n<10?2:n<12?3:n<16?4:n<21?5:6];E(x-20,y-20,40,40,c,{w:4});L(x-7,y-12,x-7,y+12,I,4);L(x-7,y+1,x+8,y+1,I,4);L(x+7,y+1,x+7,y+12,I,4)};
const san=(x,y,w,h,f='#E8D3B0')=>{R(x,y,w,h,f,{r:28});R(x+3,y,w-6,h-30,f,{r:0,s:0});L(x,y,x+w,y,I,5)};
