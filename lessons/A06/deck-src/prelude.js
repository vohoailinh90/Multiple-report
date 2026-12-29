const ID='A06',N=28;
const HU='#BBA8F7',BU='#8ED35B',LO='#FF8573',CA='#FFA21F',DE='#3A2348',KM='#F3F7E0',G1='#C6D29A',G2='#583A6E',TH='#B7C6CF',QS='#52607A',GO='#D79B62',DA='#F3CDA9',TO='#2B1B22',DO='#B8243A',XL='#2F6B2C';
const X=['','#8A4B12','#6A3FA0','#2F6B2C','#1F6A8C','#4A5568','#9A2F55'],TC=['','Sáng cam đổ','Hụt, bù, lố','Nhấc quả cân','Thử với ông Hải','Đứng vững tới đâu','Nhìn lại'],BC=[['HỤT',HU,15],['BÙ',BU,0],['LỐ',LO,-15]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c-(c-a)/l*z/2,d-(d-b)/l*z/2,k,w,{a:1,z})};
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const pil=(x,y,w,h,t,z=40,f=W,c=I)=>{R(x,y,w,h,f,{r:Math.min(h/2,44)});D(x+16,y,w-32,h,t,z,c)};
// cân nhỏ: g độ nghiêng (dương là trái thấp)
const MI=(x,y,s,g,c=I,w=4)=>{L(x,y+s*.8,x,y-s*.7,c,w);L(x-s*.5,y+s*.8,x+s*.5,y+s*.8,c,w);[-1,1].forEach(d=>{const e=y-s*.7-d*g*s/30;L(x,y-s*.7,x+d*s,e,c,w);L(x+d*s,e,x+d*s,e+s*.6,c,w);L(x+d*s*1.4,e+s*.6,x+d*s*.6,e+s*.6,c,w+2)})};
const dat=(y,k)=>{R(0,y,1920,958-y,k?G2:G1,{r:0,s:0});[y,958].forEach(v=>L(0,v,1920,v,I,6))};
// đầu trang; y mặt đất, g nhãn sáng
const Q=(n,c,k,y,t,f,g)=>{P='PAGE';if(y)dat(y,k);S('PAGE',n,k?DE:KM,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k});if(g)BC.forEach(([a,q,e],i)=>{const v=g.includes(i+1),x=1304+i*176,o=v?I:k?'#D9CBE6':'#5F6B4A';R(x,24,164,48,v?q:k?DE:KM,{r:10,w:3,s:v?I:'#8D8398'});MI(x+36,50,18,e*1.2,o);D(x+62,24,98,48,a,24,o)})};
// cái cân: x trụ, y chân, g px trái chìm; trả mặt đĩa l, r. c màu đĩa phải, k nền tối
const CN=(x,y,u,g,o={})=>{const q=210*u,t=y-340*u,d=g*u,p=Math.sqrt(q*q-d*d),h=(o.h||180)*u,s=o.k?'#E6DAF0':I,z={};R(x-60*u,y-24*u,120*u,24*u,TH,{r:8*u,w:5*u});R(x-11*u,t,22*u,340*u-24*u,TH,{r:4,w:5*u});
[[-1,'l',d,HU],[1,'r',-d,o.c||BU]].forEach(([e,n,v,c])=>{const a=x+e*p,b=t+v;[-1,1].forEach(j=>L(a,b,a+j*88*u,b+h,s,5*u));R(a-104*u,b+h,208*u,24*u,c,{r:12*u,w:5*u});z[n]=[a,b+h]});
L(x-p,t+d,x+p,t-d,I,28*u);L(x-p,t+d,x+p,t-d,TH,17*u);E(x-20*u,t-20*u,40*u,40*u,CA,{w:5*u});return z};
// quả cân: x giữa, y đáy
const QC=(x,y,w,h,t,z,f=QS,c=W)=>{const r=Math.min(h*.42,34);E(x-r*.8,y-h-r*1.35,r*1.6,r*1.6,f,{w:4});R(x-w/2,y-h,w,h,f,{r:12});if(t)D(x-w/2,y-h,w,h,''+t,z,c)};
const CM=(x,y,r)=>{E(x-r,y-r,2*r,2*r,CA,{w:Math.max(3,r*.13)});E(x-r*.1,y-r*1.28,r*.75,r*.42,'#4E9A3B',{w:Math.max(2,r*.08),a:-20})};
// đống cam trên mặt y: hàng dưới n quả
const CD=(x,y,r,n)=>{for(let i=0;i<n;i++)for(let j=0;j<n-i;j++)CM(x+(2*j-(n-i-1))*r,y-r-i*r*1.72,r)};
const LA=(x,y,r,s=-1)=>{CM(x,y,r);[-.45,.45].forEach(d=>L(x+d*r,y-1.55*r,x+d*r,y-2.4*r,'#FFD08A',6))};
const RO=(x,y,u)=>{[-60,0,60].forEach(d=>CM(x+d*u,y-88*u,34*u));CM(x-30*u,y-128*u,34*u);CM(x+32*u,y-128*u,34*u);R(x-104*u,y-80*u,208*u,80*u,GO,{r:22*u,w:5*u});[-52,-28].forEach(d=>L(x-98*u,y+d*u,x+98*u,y+d*u,'#8E5A2C',4*u))};
// mái bạt n sọc; quầy
const MB=(x,y,w,h,n)=>{const a=w/n;for(let i=0;i<n;i++){const c=i%2?W:CA;E(x+i*a,y+h-a/2,a,a,c);R(x+i*a,y,a,h,c,{r:0})}};
const QU=(x,y,w,h)=>{R(x+14,y,w-28,h,GO,{r:0});for(let i=1;i*56<h;i++)L(x+14,y+i*56,x+w-14,y+i*56,'#8E5A2C',5);R(x,y-14,w,34,'#E9B988',{r:8})};
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
const tay=(x,y,u,f,s,o)=>{const p=s*40,h=s<0?o.L:o.R,g=s<0?o.l:o.r,q=g||[s*72,-124],[c,e]=h||[x+q[0]*u,y+q[1]*u];L(x+p*u,y-222*u,c,e,I,34*u);L(x+p*u,y-222*u,c,e,f,24*u);E(c-17*u,e-17*u,34*u,34*u,DA,{w:5*u})};
// người cao 370u: k tóc (1 dài,3 búi,4 hói), m (1 há,2 cười,3 buồn), q kính, u râu, a tạp dề, V nón lá, e má đỏ, g hướng nhìn; tay l,r theo người, L,R theo trang
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;
[-38,4].forEach(p=>{r(p,-120,34,112,o.p||'#4A4358',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,148,f,34);if(o.a){r(-40,-196,80,112,o.a,14);r(-24,-160,48,34,W,6)}
[-1,1].forEach(s=>tay(x,y,u,f,s,o));
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);
if(o.V)G(x-108*u,y-446*u,216*u,136*u,3,'#F0DCA4',{w:5*u});
if(o.e)[-34,12].forEach(p=>e(p+g/2,-300,22,16,'#F0605A',1));
if(o.q)[-32,2].forEach(p=>e(p+g/2,-320,30,30,W));e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.u)r(-24+g,-287,48,12,h,6,1);
if(o.m==1)e(-10+g,o.u?-273:-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?(o.u?-276:-288):-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,o.u?-267:-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
const ta=mk('#1FB3AC',{k:3,a:'#FFE08A'}),sa=mk('#5B8DEF',{V:1,h:'#4A3A35'}),ha=mk('#C08552',{k:4,h:'#D9D9E2'}),ga=mk('#F2B3C8',{k:1,h:'#4A2C20'}),kh=mk('#A9B0BD',{k:3,h:'#8B8792'}),ad=mk('#6B7088',{k:4,h:'#7A6A62',q:1,u:1});
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),e5=Math.min(50,h/2),v=Math.max(y+e5,Math.min(y+h-e5,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i,X0=m+(a-m)*s,Y0=n+(b-n)*s;E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{const e=9/Math.hypot(a-m,b-n);go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j*Math.min(1,h/100):0),a-(c==I?0:(a-m)*e),b-(c==I?0:(b-n)*e),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);D(x+20,y+8,w-40,h-16,t,z)};
const gi=(x,y,u)=>{const [r]=U(x,y,u);r(-26,-34,52,68,W,4);[-18,-4,10].forEach(d=>r(-16,d,32,5,'#7C8A90',0,1))};
const dt=(x,y,u,t)=>{const [r]=U(x,y,u);r(-32,-56,64,112,I,12);r(-25,-46,50,88,'#DFF3FB',4,1);if(t)D(x-25*u,y-44*u,50*u,84*u,t,24*u)};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1;MI(x,y+2,20,n<8?14:n<11?0:n<13||n==18?-14:0,k?W:I,4)};
