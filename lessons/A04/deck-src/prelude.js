const ID='A04',N=27;
const TI='#FF9DB5',TR='#FFC24D',HE='#B9A6F7',RA='#6FDBA2',DE='#134A45',KE='#EAF5F2',G1='#DD8A6C',G2='#8E4634',DA='#F3CDA9',TO='#2B2230',DO='#C4283C',XL='#1B7048',AO='#3F86D1',CO='#EE6A3C',GO='#C98A55';
const X=['','#9A3B22','#8A2F5C','#1B7048','#2A5C99','#4A5568','#6B4BA8'],TC=['','Vòng phấn ở sân trường','Tin, tránh, hẹp','Bước ra','Thử với Long','Đứng vững tới đâu','Nhìn lại'],BC=[['TIN',TI],['TRÁNH',TR],['HẸP',HE],['BƯỚC RA',RA]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f,r=36,c=W)=>{E(x-r,y-r,2*r,2*r,f);D(x-r,y-r,2*r,2*r,''+n,r,c)};
const X2=(x,y,s)=>{L(x-s,y-s,x+s,y+s,DO,14);L(x+s,y-s,x-s,y+s,DO,14)},V2=(x,y,s,c=XL)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,14);
// sân gạch từ y tới 958, k nền tối
const san=(y,k)=>{R(0,y,1920,958-y,k?G2:G1,{r:0,s:0});[y,958].forEach(v=>L(0,v,1920,v,I,6))};
const Q=(n,c,k,y,t,f,g)=>{P='PAGE';if(y)san(y,k);S('PAGE',n,k?DE:KE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k});if(g)BC.forEach(([a,q],i)=>{const v=g.includes(i+1),x=1160+i*168;R(x,26,156,42,v?q:k?DE:KE,{r:21,w:3,s:v?I:k?'#9CC4BE':'#8A979A'});D(x,26,156,42,a,22,v?I:k?'#D5EAE6':'#55676A')})};
// vòng phấn: tâm x,y, bề ngang w; o.d nét đứt, o.f màu trong, o.c màu phấn
const vp=(x,y,w,o={})=>{const h=w*(o.h||.3);E(x-w/2,y-h/2,w,h,o.f||(o.k?'#A55844':'#E9A386'),{s:o.c||W,w:o.w||11,d:o.d})};
// cung dày, khớp tròn (PPTX cắt phẳng đầu nét)
const AT=(x,y,r,a,b,c,w)=>{const n=Math.ceil((b-a)/6);let q;for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180,X=x+r*Math.cos(t),Y=y+r*Math.sin(t);if(q)L(...q,X,Y,c,w);E(X-w/2,Y-w/2,w,w,c,{s:0});q=[X,Y]}};
const pil=(x,y,w,h,t,z=40,f=W,c=I)=>{R(x,y,w,h,f,{r:Math.min(h/2,44)});D(x+20,y,w-40,h,t,z,c)};
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
// người cao 370u: x giữa, y chân; k tóc (0 ngắn,1 dài,3 búi,4 hói), m (1 há,2 cười,3 buồn), q kính, u râu, l r bàn tay, g liếc, n nửa người, f áo, t tạp dề và mũ bếp
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;
if(!o.n)[-38,4].forEach(p=>{r(p,-120,34,112,o.p||'#3D3A55',8);r(p-8,-24,46,24,I,10,1)});
if(o.k==1)r(-60,-354,120,168,h,48);
r(-54,-252,108,o.n?252:148,f,34);if(o.t){r(-34,-206,68,120,W,8);r(-20,-150,40,30,'#DDE8EE',5)}
[[-40,o.l||[-72,-124]],[40,o.r||[72,-124]]].forEach(([p,[c,d]])=>{L(x+p*u,y-222*u,x+c*u,y+d*u,I,34*u);L(x+p*u,y-222*u,x+c*u,y+d*u,f,24*u);e(c-17,d-17,34,34,DA)});
if(o.k==3)e(-27,-398,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);
if(o.t){e(-60,-436,120,80,W);r(-48,-378,96,30,W,8)}
if(o.q)[-32,2].forEach(p=>e(p+g/2,-320,30,30,W));e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.u)r(-24+g,-287,48,12,h,6,1);
if(o.m==1)e(-10+g,o.u?-273:-284,22,o.u?15:20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?(o.u?-276:-288):(o.u?-256:-264))*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,o.u?-267:-274,20,6,'#7A2B2B',3,1)};
const han=(x,y,u,o={})=>ng(x,y,u,AO,Object.assign({t:1},o)),hs=(x,y,u,o={})=>ng(x,y,u,'#A9475B',Object.assign({k:3,q:1,h:'#5A4A52'},o));
// em bé cao 210u: đầu to
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO;[-30,4].forEach(p=>{r(p,-60,26,56,'#3D3A55',6);r(p-4,-16,34,16,I,8,1)});r(-40,-122,80,76,f,24);
[[-28,o.l||[-58,-60]],[28,o.r||[58,-60]]].forEach(([p,[c,d]])=>{L(x+p*u,y-106*u,x+c*u,y+d*u,I,28*u);L(x+p*u,y-106*u,x+c*u,y+d*u,f,18*u);e(c-13,d-13,26,26,DA)});
if(o.b)[-66,34].forEach(p=>e(p,-196,32,46,h));e(-50,-214,100,100,h);e(-44,-200,88,86,DA);e(-38,-208,76,34,h,1);const g=o.g||0,t=o.t||0;e(-20+g,-164-t,10,13,I,1);e(12+g,-164-t,10,13,I,1);o.m==3?A(x+g*u,y-124*u,11*u,200,340,'#7A2B2B',5*u):o.m==1?e(-8+g,-142,18,16,'#7A2B2B',1):A(x+g*u,y-142*u,12*u,20,160,'#7A2B2B',5*u)};
const com=(x,y,u,o={})=>be(x,y,u,CO,Object.assign({b:1},o));
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),v=Math.max(y+50,Math.min(y+h-50,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.2,.52,.82].forEach((s,i)=>{const r=19-5*i,s0=20*(1-s),X0=m+(a-m)*s+(k?(a>x?s0:-s0):0),Y0=n+(b-n)*s+(k?0:b>y?s0:-s0);E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{const e=9/Math.hypot(a-m,b-n);go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j:0),a-(c==I?0:(a-m)*e),b-(c==I?0:(b-n)*e),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50),sh:o.sh});go(f,11);D(x+22,y+8,w-44,h-16,t,z)};
const giay=(x,y,u)=>{const [r]=U(x,y,u);r(-26,-34,52,68,W,4);[-18,-4,10].forEach(d=>r(-16,d,32,5,'#7C8A90',0,1))};
const phan=(x,y,a=0)=>R(x-22,y-7,44,14,W,{r:4,w:4,a});
const noi=(x,y,u)=>{const [r,e]=U(x,y,u);r(-92,-66,184,20,'#5B6B78',8);r(-70,-90,140,90,'#8FA3B0',14);r(-80,-104,160,22,'#B9C8D1',10);e(-12,-124,24,24,'#5B6B78')};
const dau=(x,y,u,h,o={})=>{const [r,e]=U(x,y,u);r(-52,-14,104,70,o.f||'#8FA3B0',30);if(o.k)r(-54,-104,108,112,h,40);e(-46,-104,92,98,h,o.k)};
// Long gục trên bàn
const long=(x,y,u)=>{const [r,e]=U(x,y,u);r(-120,-230,190,108,W,54);e(40,-262,110,108,TO);e(52,-236,88,84,DA);r(56,-262,80,38,TO,18,1);r(78,-196,16,6,I,2,1);r(110,-196,16,6,I,2,1);r(-6,-166,190,34,W,16);e(164,-168,38,38,DA);r(-210,-136,440,26,GO,6);r(-190,-110,26,110,GO,4);r(184,-110,26,110,GO,4)};
const tok=(x,y,k)=>{const w=[52,46,40,34,28,24,28,34,42,52][Math.min(9,Math.floor((x-116)/38.1))];E(x-w/2,y-2,w,w*.36,k?'#A55844':G1,{s:k?W:I,w:4});R(x-9,y-22,7,26,k?W:I,{s:0,r:2});R(x+2,y-22,7,26,k?W:I,{s:0,r:2})};
