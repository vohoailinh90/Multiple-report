const ID='F11',N=29;
const DA='#F3CDA9',TO='#2B1B22',NE='#FBF3E4',DE='#43253F',TR='#DDE3F7',GO='#E8B98A',DO='#C8243A',C1='#CDBDF7',GB='#AFC6FF',HG='#8FD8D2',O2='#FFB27A',DI='#FFE066',XA='#D3CEDD',TI='#B5DE98',NAU='#6B4A2E';
const X=['','#5A3FA0','#9A430C','#0F6B66','#2F4E9E','#5F5A75','#3B6B1F'],TC=['','Tòa tháp','Đói','Gắn','Gỡ','Đứng vững tới đâu','Nhìn lại'],CM=['',C1,O2,HG,GB,XA,TI];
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
const lan=mk('#E0705A',{k:1}),khoa=mk('#5DAA7A',{}),anh=mk('#4F78B8',{}),ba=mk('#C98A5E',{h:'#A7A2AD',k:3}),ai=mk('#8E86B8',{}),bs=mk('#E3E8EF',{h:'#8A5A32'}),bo=(x,y,u,o)=>be(x,y,u,'#4FA3D9',o),fr=(x,y,u,o={})=>{ng(x,y,u,'#6E6A7C',Object.assign({h:'#A7A2AD',m:0},o));const g=o.g||0;E(x+(g-30)*u,y-292*u,60*u,54*u,'#E6E2EC',{w:4*u});R(x+(g-11)*u,y-280*u,22*u,6*u,'#7A2B2B',{r:3,s:0})};
// bé cao 280u: k bím tóc, m g l r như ng
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-32,6].forEach(p=>{r(p,-66,26,56,'#6B7FA8',8);r(p-4,-18,32,18,I,8,1)});if(o.k)[-98,54].forEach(p=>e(p,-250,46,56,h));r(-44,-156,88,104,f,32);
[-1,1].forEach(s=>{const q=(s<0?o.l:o.r)||[s*66,-76];L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,I,30*u);L(x+s*30*u,y-130*u,x+q[0]*u,y+q[1]*u,f,20*u);E(x+q[0]*u-15*u,y+q[1]*u-15*u,30*u,30*u,DA,{w:5*u})});
e(-66,-284,132,122,h);e(-59,-266,118,112,DA);e(-52,-278,104,44,h,1);e(-28+g,-216,12,16,I,1);e(16+g,-216,12,16,I,1);if(o.m==1)e(-12+g,-190,24,22,'#7A2B2B',1);else A(x+g*u,y+(o.m==2?-194:-168)*u,16*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u)};
// em bé quấn khăn
const em=(x,y,s,o={})=>{E(x-s*.45,y-s*.28,s,s*.56,o.f||'#BDF0FF');E(x-s*.72,y-s*.27,s*.52,s*.52,DA);[-.58,-.42].forEach(a=>L(x+s*a,y-s*.02,x+s*(a+.09),y-s*.02,I,5));E(x-s*.49,y+s*.07,s*.07,s*.07,'#7A2B2B',{s:0})};
// ghế nhìn thẳng: chân giữa x,y cao 1.2s
const ghe=(x,y,s,f=O2,o={})=>{[-.3,.3].forEach(k=>L(x+k*s,y-s*1.15,x+k*s,y,I,10));R(x-s*.34,y-s*1.2,s*.68,s*.5,f,{r:s*.1,d:o.d});R(x-s*.4,y-s*.56,s*.8,s*.16,f,{r:s*.06,d:o.d})};
// trái tim
const tim=(x,y,s,c=DO)=>{const d=s*.5;G(x-d,y-d,2*d,2*d,4,c,{s:0});[-1,1].forEach(k=>E(x+k*d/2-d*.707,y-d/2-d*.707,d*1.414,d*1.414,c,{s:0}))};
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=50)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=CM[n<6?1:n<10?2:n<12?3:n<18?4:n<23?5:6];[0,1,2].forEach(i=>R(x-15+[0,3,-2][i],y+2-i*18,28,18,i==2?c:W,{r:3,w:4}))};
const san=(x,y,w,h,f='#E8D3B0')=>{R(x,y,w,h,f,{r:28});R(x+3,y,w-6,h-30,f,{r:0,s:0});L(x,y,x+w,y,I,5)};

const may=(x,y,w,h,f=W)=>{const b=[[0,.28,.38,.5],[.16,.02,.4,.62],[.44,0,.36,.55],[.64,.2,.36,.56],[.12,.42,.42,.54],[.44,.44,.42,.54]];b.forEach(([a,c,d,e])=>E(x+a*w,y+c*h,d*w,e*h,f,{w:10}));b.forEach(([a,c,d,e])=>E(x+a*w+3,y+c*h+3,d*w-6,e*h-6,f,{s:0}));R(x+w*.2,y+h*.25,w*.6,h*.5,f,{s:0,r:30})};
// giường có người ngủ: góc trái dưới x,y
const gi=(x,y,w,o={})=>{[x+10,x+w-34].forEach(a=>R(a,y-30,24,30,NAU,{r:4,w:4}));R(x-14,y-210,36,190,NAU,{r:10});R(x,y-96,w,72,'#7C95B8',{r:14});R(x+34,y-150,170,64,W,{r:28});o.n?E(x+66,y-230,116,112,TO):E(x+62,y-222,128,128,o.h||TO);if(o.k)R(x+66,y-160,60,70,TO,{r:24});E(x+80,y-208,106,106,DA);[104,144].forEach(a=>o.w?E(x+a+2,y-170,15,20,I,{s:0}):L(x+a,y-158,x+a+20,y-158,I,6));A(x+136,y-(o.m?122:140),12,o.m?200:20,o.m?340:160,'#7A2B2B',5);R(x+176,y-168,w-196,108,o.f||'#8FB8F0',{r:44})};
const zz=(x,y,c)=>{D(x,y,60,60,'z',44,c);D(x+44,y-44,70,70,'z',58,c)};
const but=(x,y,l,a,w=22)=>{const c=Math.cos(a),s=Math.sin(a);L(x,y,x+c*l,y+s*l,I,w+10);L(x+c*5,y+s*5,x+c*(l-5),y+s*(l-5),DO,w);L(x+c*l,y+s*l,x+c*(l+w),y+s*(l+w),I,w*.45);L(x+c*l*.72,y+s*l*.72,x+c*l*.78,y+s*l*.78,W,w)};
// khối gỗ: tháp n khối đáy giữa x,y, khối rộng s cao .62s, k độ nghiêng; đống gỗ đổ
const KM=['#F2A93B','#5DAA7A','#E0705A','#5B8DEF','#B98CE0'];
const kh=(x,y,s,i=0)=>R(x-s/2,y-s*.62,s,s*.62,KM[i%5],{r:s*.08});
const thap=(x,y,s,n,k=0)=>{for(let i=0;i<n;i++)kh(x+k*i*i*s*.022+(i%2?s*.04:-s*.03),y-i*s*.62,s,i)};
const dong=(x,y,s)=>{[[-1.5,0,0],[-.35,0,1],[1.5,0,2],[-.95,.62,3]].forEach(([a,b,i])=>kh(x+a*s,y-b*s,s*.95,i));G(x+s*.22,y-s*.9,s*.9,s*.9,4,KM[4])};
// điện thoại, bát cơm, bàn ăn, đèn, hòn đá, cây, kính lúp
const dt=(x,y,s)=>{R(x-s*.3,y-s*.5,s*.6,s,I,{r:s*.1});R(x-s*.22,y-s*.38,s*.44,s*.7,'#CFEAF7',{r:s*.04,s:0})};
const bat=(x,y,s)=>{E(x-s*.42,y-s*.36,s*.84,s*.6,W);R(x-s*.5,y-s*.08,s,s*.42,'#5B8DEF',{r:s*.2});L(x+s*.1,y-s*.24,x+s*.62,y-s*.72,NAU,8);L(x+s*.22,y-s*.2,x+s*.74,y-s*.62,NAU,8)};
const ban=(x,y,w,h=150)=>{[x+30,x+w-54].forEach(a=>R(a,y,24,h,NAU,{r:4}));R(x,y-26,w,34,'#B47A48',{r:10})};
const den=(x,y,s,on)=>{R(x-s*.05,y-s*.6,s*.1,s*.6,NAU,{r:2,w:4});R(x-s*.24,y-s*.06,s*.48,s*.08,NAU,{r:4,w:4});R(x-s*.32,y-s,s*.64,s*.46,on?'#FFE066':'#8A8590',{r:s*.1})};
const da=(x,y,s,c='#A8A3B5')=>{E(x-s*.7,y-s*.5,s*.8,s*.52,c);E(x-s*.1,y-s*.72,s*.9,s*.74,c);E(x-s*.35,y-s*.3,s*.6,s*.32,'#C4C0CF')};
const cay=(x,y,s)=>{L(x,y,x,y-s*.7,'#3B7A3B',12);E(x-s*.42,y-s*.62,s*.42,s*.24,'#7CC47A');E(x,y-s*.78,s*.42,s*.24,'#7CC47A');E(x-s*.17,y-s*1.02,s*.34,s*.34,'#FF9DB5')};
const lup=(x,y,s)=>{L(x+s*.32,y+s*.32,x+s*.72,y+s*.72,I,s*.16);E(x-s*.45,y-s*.45,s*.9,s*.9,W)};
const ghi=(x,y,w,h,t,z=38)=>D(x,y,w,h,t,z);

const ong=mk('#8A9A5B',{h:'#A7A2AD'}),di=mk('#C77DA8',{k:1}),ban2=mk('#D9A441',{h:'#8A5A32'});
