const ID='A02',N=27;
const NO='#4CCDB8',HU='#FFC93C',CN='#FF9DBA',DE='#3D2150',SA='#29143A',KE='#EFF4FA',DS='#5B8FEA',DA='#F2C6A0',TO='#2B2233',DO='#D8344A',XL='#2E7D4F',BL='#DCE9FF',GO='#B98352';
const P4=['#D3E4FF','#FFE2C4','#FFD3D3','#D6D0F5'],BU=[['NỐI',NO],['HƯỚNG',HU],['CẢNH',CN]];
const X=['','#2F55A4','#76308A','#9C4310','#44546A','#861F50'],TC=['','Bốn chuyện rời nhau','Ba bước nhìn một người','Tìm lối khác','Đứng vững tới đâu','Nhìn lại'];
const san=(y=860,c=SA)=>{R(0,y,1920,1080-y,c,{s:0,r:0});L(0,y,1920,y,I,6)};
const Q=(n,c,b,t,f,s,z)=>{P='PAGE';if(b==1&&!z)san();S('PAGE',n,b==1?DE:b||KE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s,f,{k:b==1})};
const AR=(a,b,c,d,k=I,w=13)=>{const z=w*2.9,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f=HU,r=34,c=I)=>{E(x-r,y-r,2*r,2*r,f);T(x-r,y-r,2*r,2*r,''+n,Math.round(r*1.06),c,{b:1,c:1})};
const X2=(x,y,s,c=DO,w=12)=>{L(x-s,y-s,x+s,y+s,c,w);L(x+s,y-s,x-s,y+s,c,w)};
const OK=(x,y,s,w=12)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],XL,w);
const tg=(x,y,i,w=220,z=34)=>{R(x,y,w,64,BU[i][1],{r:32});T(x,y,w,64,BU[i][0],z,I,{b:1,c:1})};
// vết xé từ a,b tới c,d; w bề rộng khe (0: đã dán liền), k màu nền lộ ra
const xe=(a,b,c,d,w,k)=>{const l=Math.hypot(c-a,d-b),n=Math.round(l/80),u=(c-a)/l,v=(d-b)/l,z=e=>{const p=[];for(let i=0;i<=n;i++){const t=l*i/n+(i?i==n?e:0:-e),s=i%2?14:-14;p.push(a+u*t-v*s,b+v*t+u*s)}return p};if(!w)return PL(z(0),I,6);PL(z(0),I,w+12);PL(z(16),k,w)};
const U=(x,y,u,s=I)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:s}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:s})];
// người: x giữa, y chân, cao 380u; k tóc (0 vểnh, 1 dài, 2 hai bím, 3 Adler, 4 mũ bảo hiểm), q kính, m miệng (1 há 2 cười 3 mếu), n nửa người, l r bàn tay
const ng=(x,y,u,f,o={})=>{const[r,e]=U(x,y,u),h=o.h||TO,g=o.g||0,k=o.k||0,p=o.p||'#D9B27A',m='#7A2B2B';
if(!o.n){r(-42,-122,38,110,p,8);r(4,-122,38,110,p,8);r(-52,-26,50,26,W,12);r(2,-26,50,26,W,12)}
if(k==1)r(-62,-364,124,176,h,50);if(k==2){r(-92,-312,34,96,h,16);r(58,-312,34,96,h,16)}
[[-42,o.l||[-76,-128]],[42,o.r||[76,-128]]].forEach(([a,[b,c]])=>{L(x+a*u,y-222*u,x+b*u,y+c*u,I,36*u);L(x+a*u,y-222*u,x+b*u,y+c*u,f,26*u);e(b-18,c-18,36,36,DA)});
r(-56,-250,112,o.n?250:146,f,30);if(k==3){r(-18,-250,36,70,W,4);r(-6,-244,12,58,DO,2,1)}
if(k==4)e(-62,-392,124,122,o.c||DO);if(!k)[[-40,-386,-24],[-4,-390,18]].forEach(([a,b,t])=>G(x+a*u,y+b*u,46*u,46*u,3,h,{a:t,w:5*u}));
if(k!=4)e(-54,-374,108,90,h);e(-50,-354,100,106,DA);if(k!=4)k==3?r(-40,-362,80,22,DA,10,1):r(-44,-362,88,30,h,14,1);
if(o.q){e(-41+g,-320,36,36,'#FFF1E4');e(5+g,-320,36,36,'#FFF1E4')}e(-30+g,-311,14,17,I,1);e(16+g,-311,14,17,I,1);
if(k==3)r(-24+g,-282,48,13,h,6,1);
if(o.m==1)e(-11+g,-280,24,22,m,1);else if(o.m>1)A(x+g*u,y+(o.m==2?-284:-260)*u,14*u,o.m==2?20:200,o.m==2?160:340,m,5*u);else if(k!=3)r(-10+g,-272,20,6,m,3,1)};
const du=(x,y,u,o={})=>ng(x,y,u,DS,Object.assign({q:1},o));
// lời nói có đuôi trỏ tới p
const nb=(x,y,w,h,f,t,z=38,o={})=>{if(o.p){const[a,b]=o.p,q=Math.max(x+50,Math.min(x+w-50,a)),v=Math.max(y+34,Math.min(y+h-34,b)),l=Math.hypot(a-q,b-v),H1=l/.75,c=(a-q)/l,s=(b-v)/l;G(a-c*H1/2-34,b-s*H1/2-H1/2,68,H1,3,f,{a:Math.atan2(s,c)*180/Math.PI+90})}
R(x,y,w,h,f,{r:Math.min(h/2,34),sh:o.sh,d:o.d});if(t)T(x+22,y+10,w-44,h-20,t,z,o.c||I,{b:1,c:1})};
const dt=(x,y,u,c=W)=>{const[r]=U(x,y,u);r(-24,-44,48,88,I,10);r(-17,-34,34,62,c,4,1)};
const dau=(x,y,u)=>[-1,1].forEach(s=>PL([x+s*70*u,y-40*u,x+s*96*u,y-22*u,x+s*74*u,y-4*u,x+s*100*u,y+16*u],DO,9*u));
const vang=(x,y,r,k)=>{E(x-r,y-r,2*r,2*r,'#FFE38A',{w:4});E(x-r*.2,y-r*1.1,r*1.7,r*1.7,k,{s:0})};
// bốn mảnh: 0 tin nhắn, 1 đau bụng, 2 cáu, 3 thức khuya
const mo=(i,x,y,u)=>{const[r,e]=U(x,y,u);if(!i){r(-50,-70,100,140,I,16);r(-38,-54,76,104,W,6,1);r(-20,-38,52,30,DS,8,1);r(-32,4,40,24,'#C9D3E0',8,1)}
if(i==1){r(-18,-92,36,44,DA,8);r(-56,-70,112,140,DS,30);e(-76,-6,34,34,DA);e(42,-6,34,34,DA);PL([-26,-8,-8,-30,8,4,28,-20].map((v,j)=>(j%2?y:x)+v*u),DO,10*u);PL([-26,30,-8,8,8,42,28,18].map((v,j)=>(j%2?y:x)+v*u),DO,10*u)}
if(i==2){r(-74,-60,148,106,W,34);G(x-50*u,y+26*u,46*u,60*u,3,W,{a:180,w:5*u});r(-50,20,60,22,W,0,1);T(x-74*u,y-60*u,148*u,106*u,'!!!',72*u,DO,{b:1,c:1})}
if(i==3){vang(x-24*u,y-18*u,48*u,P4[3]);dt(x+42*u,y+20*u,u)}};
const giuong=(x,y,u)=>{const[r]=U(x,y,u);r(-190,-190,24,190,GO,6);r(-170,-150,90,64,W,20);r(-176,-92,390,62,'#8E7CD6',18);r(200,-120,22,120,GO,6);r(-176,-34,390,18,GO,4)};
// khán giả quay lưng, giơ điện thoại; người đang quay
const kg=(x,y,u,f,h=TO,s=1)=>{const[r,e]=U(x,y,u);if(s){L(x+s*50*u,y-90*u,x+s*96*u,y-250*u,I,34*u);L(x+s*50*u,y-90*u,x+s*96*u,y-250*u,f,24*u);r(s*96-34,-338,68,104,I,12);r(s*96-26,-328,52,84,'#8FD5F0',4,1);e(s*96-10,-318,18,18,DO,1)}r(-66,-140,132,140,f,34);e(-50,-244,100,116,h)};
const mic=(x,y,u,k=1)=>{L(x,y,x-k*26*u,y+52*u,I,16*u);E(x-20*u,y-24*u,40*u,40*u,'#C9D3E0',{w:5*u})};
const tok=(x,y,k)=>{R(x-24,y-20,48,40,W,{r:5,w:3});E(x-7,y-14,14,14,DS,{w:2});R(x-11,y+1,22,16,DS,{w:2,r:5});L(x-24,y-6,x-13,y+2,I,3);L(x+24,y-4,x+13,y+3,I,3)};
const om=(x,y,u)=>[-1,1].forEach(s=>{const p=[x+s*50*u,y-214*u,x+s*84*u,y-152*u,x+s*22*u,y-112*u],c=(a,b,d,f,o)=>E(a-d*u/2,b-d*u/2,d*u,d*u,f,o);PL(p,I,36*u);c(p[0],p[1],36,I,{s:0});c(p[2],p[3],36,I,{s:0});PL(p,DS,26*u);c(p[0],p[1],26,DS,{s:0});c(p[2],p[3],26,DS,{s:0});c(p[4],p[5],36,DA,{w:5*u})});
