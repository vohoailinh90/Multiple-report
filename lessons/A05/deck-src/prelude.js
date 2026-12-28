const ID='A05',N=28;
const LE='#FF9F43',KE='#62BDF0',KO='#86D66A',DE='#2A2D5E',KM='#FFF7E8',G1='#CDBFA6',G2='#4B4A80',DA='#F3CDA9',TO='#2B2230',DO='#C4283C',XL='#2C6E2A',SN='#F58F7C',TG='#EADDC5',GO='#E0B070',XA='#D5D3E8';
const X=['','#A8432A','#1F6A8C','#7A4FA3','#9A3F6B','#4A5568','#3B6B2E'],TC=['','Cái thang rung','Leo, kê, kéo','Hỏi lại, kê lại','Thử với Lan','Đứng vững tới đâu','Nhìn lại'],BC=[['LEO',LE],['KÊ',KE],['KÉO',KO]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c-(c-a)/l*z/2,d-(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f,r=36,c=W)=>{E(x-r,y-r,2*r,2*r,f);D(x-r,y-r,2*r,2*r,''+n,r,c)};
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)},V2=(x,y,s,c=XL)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,14);
const pil=(x,y,w,h,t,z=40,f=W,c=I)=>{R(x,y,w,h,f,{r:Math.min(h/2,44)});D(x+20,y,w-40,h,t,z,c)};
// nền đất từ y tới 958, k nền tối; Q: đầu trang và ba nhãn, g các nhãn sáng
const dat=(y,k)=>{R(0,y,1920,958-y,k?G2:G1,{r:0,s:0});[y,958].forEach(v=>L(0,v,1920,v,I,6))};
const Q=(n,c,k,y,t,f,g)=>{P='PAGE';if(y)dat(y,k);S('PAGE',n,k?DE:KM,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k});if(g)BC.forEach(([a,q],i)=>{const v=g.includes(i+1),x=1328+i*168;R(x,26,156,42,v?q:k?DE:KM,{r:21,w:3,s:v?I:'#8A8FB0'});D(x,26,156,42,a,22,v?I:k?'#D9DBF2':'#5A5F78')})};
// thang: chân trái x,y; đỉnh trái a,b; rộng w; n bậc. trả về r(k) giữa bậc k, x(y,phải) thanh dọc
const TH=(x,y,a,b,w,n,z=16)=>{const f=k=>[x+(a-x)*k/(n+1)+w/2,y+(b-y)*k/(n+1)];for(let k=1;k<=n;k++){const [p,q]=f(k);L(p-w/2,q,p+w/2,q,I,z+8);L(p-w/2,q,p+w/2,q,GO,z-2)}[0,w].forEach(d=>{L(x+d,y,a+d,b,I,z+10);L(x+d,y,a+d,b,GO,z)});return{r:k=>{const [p,q]=f(k);return[p,q-z/2]},x:(v,s)=>x+(a-x)*(v-y)/(b-y)+(s?w:0)}};
// tường nhà nhìn nghiêng: mép trái x, mái ở y, chân ở g; p: [từ,tới] phần đã sơn
const NH=(x,y,w,g,p,c=SN)=>{R(x,y,w,g-y,TG,{r:0});if(p){R(x,p[0],w,p[1]-p[0],c,{r:0,s:0})}PL([x+w,g,x,g,x,y,x+w,y],I,6);R(x-44,y-42,w+44,48,'#B5532F',{r:6})};
// con lăn: tay h, đầu lăn r (thẳng đứng)
const CL=(a,b,x,y,u=1,c=SN)=>{L(a,b+20*u,a,b-20*u,I,16*u);PL([a,b-18*u,a,y,x,y],I,7*u);R(x-14*u,y-44*u,28*u,88*u,c,{r:10*u,w:5*u})};
const XO=(x,y,u,c=SN)=>{A(x,y-70*u,40*u,190,350,I,5*u);R(x-42*u,y-72*u,84*u,72*u,'#B9C8D1',{r:8*u,w:5*u});E(x-42*u,y-86*u,84*u,28*u,c,{w:5*u})};
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
// tay tuyệt đối: o.L, o.R là toạ độ trang; o.l, o.r theo người
const tay=(x,y,u,f,s,d,q,o,W1)=>{const p=s*d,h=s<0?o.L:o.R,g=s<0?o.l:o.r,[c,e]=h?h:[x+(g||[s*q[0],q[1]])[0]*u,y+(g||[s*q[0],q[1]])[1]*u];L(x+p*u,y+q[2]*u,c,e,I,(W1+10)*u);L(x+p*u,y+q[2]*u,c,e,f,W1*u);E(c-W1*.7*u,e-W1*.7*u,W1*1.4*u,W1*1.4*u,DA,{w:5*u})};
// người cao 370u: x giữa, y chân; k tóc (1 dài,3 búi,4 hói), m (1 há,2 cười,3 buồn), q kính, u râu, v mũ lưỡi trai, V nón lá, e tai đỏ, n nửa người, B tay vẽ sau
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;
if(!o.n)[-38,4].forEach(p=>{r(p,-120,34,112,o.p||'#3D3A55',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,o.n?252:148,f,34);
[-1,1].forEach(s=>tay(x,y,u,f,s,40,[72,-124,-222],o,24));
if(o.k==3)e(-27,-398,54,54,h);if(o.e)[-66,42].forEach(p=>e(p,-326,24,38,'#E8322E'));e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);
if(o.v){r(-54,-378,108,50,o.v,26);r(g<0?-86:-14,-342,100,16,o.v,8)}if(o.V)G(x-108*u,y-446*u,216*u,136*u,3,'#F0DCA4',{w:5*u});
if(o.q)[-32,2].forEach(p=>e(p+g/2,-320,30,30,W));e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.u)r(-24+g,-287,48,12,h,6,1);
if(o.m==1)e(-10+g,o.u?-273:-284,22,o.u?15:20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?(o.u?-276:-288):(o.u?-256:-264))*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,o.u?-267:-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
const vi=mk('#FFD23F',{v:'#D9402F'}),na=mk('#2FA39A',{v:'#17635E'}),ba=mk('#94704C',{V:1,h:'#A9A29A',u:1}),cn=mk('#9C78D0',{k:1,h:'#5A3A22'}),lan=mk('#E77FA3',{k:3,h:'#3A2A1E'}),ad=mk('#5A6078',{k:4,h:'#7A6A62',q:1,u:1});
// em bé cao 210u, đầu to; b tóc hai bên, K khăn đỏ
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-30,4].forEach(p=>{r(p,-60,26,56,'#3D3A55',6);r(p-4,-16,34,16,I,8,1)});r(-40,-122,80,76,f,24);
[-1,1].forEach(s=>tay(x,y,u,f,s,28,[58,-60,-106],o,18));if(o.b)[-66,34].forEach(p=>e(p,-196,32,46,h));if(o.K)G(x-22*u,y-120*u,44*u,56*u,3,DO,{a:180,w:4*u});
e(-50,-214,100,100,h);e(-44,-200,88,86,DA);e(-38,-208,76,34,h,1);e(-20+g,-164,10,13,I,1);e(12+g,-164,10,13,I,1);o.m==3?A(x+g*u,y-124*u,11*u,200,340,'#7A2B2B',5*u):o.m==1?e(-8+g,-142,18,16,'#7A2B2B',1):A(x+g*u,y-142*u,12*u,20,160,'#7A2B2B',5*u)};
const gai=(x,y,u,o={})=>be(x,y,u,W,Object.assign({b:1,K:1},o));
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),v=Math.max(y+50,Math.min(y+h-50,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i,X0=m+(a-m)*s,Y0=n+(b-n)*s;E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{const e=9/Math.hypot(a-m,b-n);go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j:0),a-(c==I?0:(a-m)*e),b-(c==I?0:(b-n)*e),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);D(x+22,y+8,w-44,h-16,t,z)};
const giay=(x,y,u,t)=>{const [r]=U(x,y,u);r(-26,-34,52,68,W,4);if(t)D(x-26*u,y-34*u,52*u,68*u,t,38*u,DO);else[-18,-4,10].forEach(d=>r(-16,d,32,5,'#7C8A90',0,1))};
const dau=(x,y,u,h,o={})=>{const [r,e]=U(x,y,u);r(-52,-14,104,70,o.f||'#8FA3B0',30);if(o.k)r(-54,-104,108,112,h,40);e(-46,-104,92,98,h,o.k)};
const run=(x,y,s=1)=>[0,26].forEach(d=>L(x-d*.4*s,y+d,x+34*s-d*.4*s,y+d-12,DO,8));
const tok=(x,y,k)=>{const c=k?W:I,t=Math.min(1,(x-116)/380);[0,14].forEach(d=>L(x-14+d,y+18,x-2+d,y-24,c,4));[.2,.45,.7].forEach(s=>L(x-14+12*s,y+18-42*s,x+12*s,y+18-42*s,c,3));E(x-15+12*t,y+4-34*t,16,16,LE,{w:3,s:c})};
