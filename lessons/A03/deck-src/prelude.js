const ID='A03',N=28;
const VA='#FFC857',XA='#8CCBF5',LU='#93D48C',DE='#22385C',SA='#182947',KE='#F6F1E6',GO='#C98A55',GD='#8A5530',SG='#E3C79E',DA='#F3CDA9',TO='#2B2230',DO='#C4283C',XL='#1F7A3D',CA='#F08A4B',TI='#9B87DB',HO='#F49AB5';
const X=['','#8A4B12','#1D5E8C','#8C2F5A','#4A5568','#2C6A39'],TC=['','Buổi sáng ở kho','Đo, đọc, đi','Thử với Thu','Đứng vững tới đâu','Nhìn lại'],BC=[['ĐO',VA],['ĐỌC',XA],['ĐI',LU]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f,r=36,c=W)=>{E(x-r,y-r,2*r,2*r,f);D(x-r,y-r,2*r,2*r,''+n,r,c)};
const X2=(x,y,s)=>{L(x-s,y-s,x+s,y+s,DO,14);L(x+s,y-s,x-s,y+s,DO,14)},V2=(x,y,s,c=XL)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,14);
const san=(y,c)=>{R(0,y,1920,1080-y,c,{s:0,r:0});L(0,y,1920,y,I,6)};
const Q=(n,c,b,t,f,g)=>{P='PAGE';if(b==1)san(860,SA);if(b==2)san(860,SG);S('PAGE',n,b==1?DE:b==2||!b?KE:b,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k:b==1});if(g)BC.forEach(([a,k],i)=>{const v=g.includes(i+1);R(1272+i*188,26,176,42,v?k:b==1?DE:KE,{r:21,w:3,s:v?I:b==1?'#B9C9DD':'#8A979A'});D(1272+i*188,26,176,42,a,23,v?I:b==1?'#D5E0EE':'#5B6B6E')})};
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
// người cao 370u: x giữa, y chân; k tóc (0 ngắn,1 dài,3 búi,4 hói), m (1 há,2 cười,3 buồn), q kính, u râu, l r bàn tay, g liếc, n nửa người, f áo
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;
if(!o.n)[-38,4].forEach(p=>{r(p,-120,34,112,o.p||'#3D3A55',8);r(p-8,-24,46,24,I,10,1)});
if(o.k==1)r(-60,-354,120,168,h,48);
r(-54,-252,108,o.n?252:148,f,34);if(o.v){r(-54,-190,108,18,'#FFF3B0',2,1)}
[[-40,o.l||[-72,-124]],[40,o.r||[72,-124]]].forEach(([p,[c,d]])=>{L(x+p*u,y-222*u,x+c*u,y+d*u,I,34*u);L(x+p*u,y-222*u,x+c*u,y+d*u,f,24*u);e(c-17,d-17,34,34,DA)});
if(o.k==3)e(-27,-398,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);
if(o.q)[-32,2].forEach(p=>e(p+g/2,-320,30,30,W));e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.u)r(-24+g,-287,48,12,h,6,1);
if(o.m==1)e(-10+g,o.u?-273:-284,22,o.u?15:20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?(o.u?-276:-288):(o.u?-256:-264))*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,o.u?-267:-274,20,6,'#7A2B2B',3,1)};
const bi=(x,y,u,o={})=>ng(x,y,u,CA,Object.assign({u:1,v:1},o)),kh=(x,y,u,o={})=>ng(x,y,u,TI,Object.assign({h:'#5A3A22'},o));
// em bé cao 210u: đầu to
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO;[-30,4].forEach(p=>{r(p,-60,26,56,'#3D3A55',6);r(p-4,-16,34,16,I,8,1)});r(-40,-122,80,76,f,24);
[[-28,o.l||[-58,-60]],[28,o.r||[58,-60]]].forEach(([p,[c,d]])=>{L(x+p*u,y-106*u,x+c*u,y+d*u,I,28*u);L(x+p*u,y-106*u,x+c*u,y+d*u,f,18*u);e(c-13,d-13,26,26,DA)});
if(o.b)[-66,34].forEach(p=>e(p,-196,32,46,h));e(-50,-214,100,100,h);e(-44,-200,88,86,DA);e(-38,-208,76,34,h,1);const g=o.g||0,t=o.t||0;e(-20+g,-164-t,10,13,I,1);e(12+g,-164-t,10,13,I,1);o.m==3?A(x+g*u,y-124*u,11*u,200,340,'#7A2B2B',5*u):o.m==1?e(-8+g,-142,18,16,'#7A2B2B',1):A(x+g*u,y-142*u,12*u,20,160,'#7A2B2B',5*u)};
// bong bóng: p điểm đuôi, i nghĩ, n nhãn
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),v=Math.max(y+50,Math.min(y+h-50,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.2,.52,.82].forEach((s,i)=>{const r=19-5*i,s0=20*(1-s),X0=m+(a-m)*s+(k?(a>x?s0:-s0):0),Y0=n+(b-n)*s+(k?0:b>y?s0:-s0);E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{const e=9/Math.hypot(a-m,b-n);go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j:0),a-(c==I?0:(a-m)*e),b-(c==I?0:(b-n)*e),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50),sh:o.sh});go(f,11);D(x+22,y+8,w-44,h-16,t,z)};
// máy quét: màn hình đỏ hay xanh
const mq=(x,y,u,k)=>{const [r]=U(x,y,u);r(-16,0,32,60,'#4A5568',8);r(-34,-52,68,70,'#4A5568',12);r(-24,-42,48,46,k?'#7DE08A':'#FF6B6B',6,1);k?PL([x-14*u,y-20*u,x-4*u,y-8*u,x+16*u,y-34*u],XL,8*u):(L(x-12*u,y-32*u,x+12*u,y-8*u,W,8*u),L(x+12*u,y-32*u,x-12*u,y-8*u,W,8*u))};
const cm=(x,y,u,v,k)=>{mq(x,y-40*u,v,k);E(x-17*u,y-17*u,34*u,34*u,DA,{w:5*u})};
// kệ hàng 3 x 3, n thùng đã quét
const ke=(x,y,w,h,n)=>{[0,w-22].forEach(p=>R(x+p,y,22,h,'#5B6B86',{r:4}));for(let i=0;i<3;i++){const b=y+h/3*(i+1)-26;R(x,b,w,18,'#7C8DA8',{r:4});for(let j=0;j<3;j++){const q=(w-60)/3,a=x+30+j*q,k=i*3+j<n;R(a,b-h/3+46,q-12,h/3-46,k?'#CFEFC9':'#D9A86C',{r:6,w:4});k?V2(a+q/2-6,b-h/6+24,22):0}}};
// trụ cửa có vạch: v = [[y, chữ, màu]]
const tr=(x,y,h,v,o={})=>{const w=o.w||64;R(x,y,w,h,GO,{r:6,w:6});R(x+12,y+4,8,h-8,'#DDA672',{s:0,r:4});v.forEach(([a,t,c,b])=>{L(x+(o.f?w:0),a,x+(o.f?-34:w+34),a,c||I,8);if(t)Z(x+w+46,a-30,o.t||330,60,t,o.z||34,o.c||I)})};
const tok=(x,y,k)=>{R(x-14,y-20,18,40,GO,{r:3,w:3,s:k?W:I});[-12,0,12].forEach(d=>L(x+4,y+d,x+18,y+d,k?W:I,4))};
