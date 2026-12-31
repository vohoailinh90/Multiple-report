const ID='F14',N=28;
const DA='#F3CDA9',TO='#2B1B22',NE='#FBF3E4',DE='#23403A',TR='#DDEBF0',DO='#C8243A',DI='#FFE066',C1='#D3C2F5',GO='#E3AE74',CH='#A6D98A',CX='#86D3CC',CD='#EFD67A',QU='#FFA98C',XA='#D3CEDD',GB='#B5CBFA',NAU='#8A5A32',DAT='#B98A5A',SA='#E6D3B3',LA='#5E9E4A',GH='#C98A5A';
const X=['','#5A3FA0','#7A4315','#2F6B1F','#0F6360','#A8351A','#5F5A75','#2F4E9E'],TC=['','Căn phòng lạ','Gốc','Cành gần','Cành xa','Quả','Thử và kiểm lại','Nhớ và đọc thêm'],CM=['',C1,GO,CH,CX,QU,XA,GB];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const vv=(x,y,s,c='#2E7D32',w=16)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,w);
const Q=(n,c,k,t,f,s)=>S('PAGE',n,k?DE:NE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?(f[0]=='['?'Nguồn: ':'')+f:'',{k});
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=46)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
// phòng: nền tường và sàn
const san=(x,y,w,h,f=SA)=>{R(x+3,y,w-6,h-3,f,{r:25,s:0});R(x+3,y,w-6,h/2,f,{r:0,s:0});L(x,y,x+w,y,I,5)},PH=(x,y,w,h,f=TR,g=110)=>{R(x,y,w,h,f,{r:28});san(x,y+h-g,w,g)};
const gian=(x,y,r)=>{E(x-r,y-r,2*r,2*r,'#F0705A',{w:4});[-1,1].forEach(k=>{L(x+k*r*.55,y-r*.4,x+k*r*.15,y-r*.15,I,r*.13);E(x+k*r*.35-r*.1,y-r*.1,r*.2,r*.2,I,{s:0})});PL([x-r*.35,y+r*.5,x,y+r*.3,x+r*.35,y+r*.5],I,r*.13)};
const o3=f=>[0,1,2].forEach(i=>f(96+i*592,i));
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
// người: o.n = ngồi ghế (màu ghế), o.m miệng, o.g hướng nhìn, o.l/o.r tay, o.z hoạ tiết áo, o.be râu
const ng=(x,y,u,f,o={})=>{if(o.n)y+=42*u;const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0,V='#8A86A0';
if(o.n){r(-80,-262,160,190,o.n,34);r(-86,-124,172,60,o.n,16)}
[-38,4].forEach(p=>{o.n?r(p,-100,34,48,V,8):r(p,-120,34,112,V,8);r(p-6,o.n?-62:-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,150,h,48);r(-54,-252,108,148,f,34);if(o.z)o.z(r,e);if(o.n)[-46,4].forEach(p=>r(p,-122,42,44,V,16));
[-1,1].forEach(s=>{const q=(s<0?o.l:o.r)||(o.n?[s*46,-128]:[s*72,-124]),a=x+s*40*u,b=y-222*u,c=x+q[0]*u,d=y+q[1]*u;L(a,b,c,d,I,34*u);L(a,b,c,d,f,24*u);E(c-17*u,d-17*u,34*u,34*u,DA,{w:5*u})});
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,-350,92,98,DA);e(-42,-360,84,42,h,1);if(o.be)e(g-30,-292,60,54,'#E6E2EC');
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);const M='#7A2B2B';if(o.m==1)e(-10+g,-284,22,20,M,1);else if(o.m>1){const s=o.m==2?1:-1,c=y-(s>0?284:270)*u;PL([-14,0,-7,8,0,10,7,8,14,0].map((v,i)=>i%2?c+s*v*u:x+(g+v)*u),M,5*u)}else r(-10+g,-276,20,6,M,3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
const nga=mk('#8E63BD',{k:1,z:r=>{r(-32,-250,12,100,DI,4,1);r(20,-250,12,76,DI,4,1)}}),mai=mk('#3F9B78',{k:3,h:'#7A4B2A',z:r=>[-190,-150].forEach(p=>r(-50,p,100,10,'#CDEBD9',4,1))}),beck=mk('#3C6E9E',{h:'#E9E6EE',z:r=>{r(-15,-250,30,60,W,4,1);r(-20,-246,40,16,DO,6,1)}}),fr=mk('#6E6A7C',{h:'#A7A2AD',be:1}),kh=mk('#D9793D',{}),yen=mk('#D25F8D',{k:3}),tu=mk('#7C95B8',{h:'#A7A2AD'});
// người nằm ghế dài: x mép trái, y sàn, rộng 470u
const nam=(x,y,u,f='#D9793D',c='#A9503F')=>{const [r,e]=U(x,y,u);[40,404].forEach(p=>r(p,-52,22,52,NAU,4));r(0,-200,60,140,c,24);r(10,-112,450,66,c,20);r(50,-142,130,36,W,16);r(290,-156,150,46,'#8A86A0',14);r(428,-182,28,74,I,10,1);r(160,-176,150,70,f,30);e(56,-212,100,98,TO);e(116,-228,22,26,DA);e(70,-218,96,94,DA);e(60,-196,46,82,TO,1);e(112,-200,15,12,I,1);r(148,-198,8,18,'#7A2B2B',3,1);r(196,-152,96,26,f,13);e(280,-156,34,34,DA)};
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{go=(c,g)=>[-14,0,14].forEach(j=>L(m+j,n,a,b,c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
// cây: x thân, y mặt đất; l = phần sáng (g gốc, c cành, q quả); m = 3 màu tán
const qua=(x,y,r,c='#E5533A')=>{L(x,y-r*.8,x+r*.3,y-r*1.6,NAU,r*.22+2);E(x-r,y-r,2*r,2*r,c,{w:Math.max(3,r*.13)})};
const cay=(x,y,u,l='gcq',m)=>{const G='#DAD5CF',t=l.includes('g')?'#A8682F':G,a=l.includes('c'),F=m||[CH,CH,CH],P=(p,k)=>p.forEach(q=>L(x+q[0]*u,y+q[1]*u,x+q[2]*u,y+q[3]*u,k?t:I,(q[4]-(k?10:0))*u));
const rr=[[0,-20,-160,70,38],[0,-20,-66,104,38],[0,-20,66,104,38],[0,-20,160,70,38]],br=[[0,-130,-140,-270,34],[0,-130,150,-260,34],[0,-130,0,-340,40]];P(br);P(br,1);[[-262,-370,230,170],[-118,-500,236,180],[36,-362,230,170]].forEach((q,i)=>E(x+q[0]*u,y+q[1]*u,q[2]*u,q[3]*u,a?F[i]:G,{w:5*u+1}));
P(rr);R(x-34*u,y-210*u,68*u,226*u,t,{r:14*u,w:5*u+1});P(rr,1);if(l.includes('q'))[[-200,-262],[-100,-300],[-40,-400],[52,-430],[110,-282],[200,-252]].forEach(q=>qua(x+q[0]*u,y+q[1]*u,22*u))};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=CM[n<6?1:n<8?2:n<11?3:n<15?4:n<18?5:n<23?6:7],r=11+9*n/N;R(x-4,y,8,22,k?'#D9A066':NAU,{s:0,r:2});E(x-r,y+6-2*r,2*r,2*r,c,{w:3,s:k?W:I})};
const am=(x,y,u)=>{E(x+34*u,y-82*u,62*u,62*u,W,{w:10*u});L(x-50*u,y-46*u,x-98*u,y-84*u,I,24*u);L(x-50*u,y-46*u,x-98*u,y-84*u,'#6FB0C9',14*u);const [r,e]=U(x,y,u);e(-66,-96,132,96,'#6FB0C9');r(-34,-106,68,16,'#6FB0C9',8);e(-9,-122,18,18,'#6FB0C9')};
const ban=(x,y,w,h=150)=>{[x+30,x+w-54].forEach(a=>R(a,y,24,h,NAU,{r:4}));R(x,y-26,w,34,'#C98F5B',{r:10})};
// áo: x giữa, y mép trên, đường may lệch màu đỏ (k)
const ao=(x,y,u,c='#F6C9D6',k=1)=>{const [r]=U(x,y,u);R(x-104*u,y+18*u,64*u,120*u,c,{r:14*u,w:5*u,a:24});R(x+40*u,y+18*u,64*u,120*u,c,{r:14*u,w:5*u,a:-24});r(-66,0,132,220,c,16);R(x-62*u,y+20*u,124*u,90*u,c,{s:0,r:0});r(-28,-6,56,26,W,12);if(k)[[0,30,0,108],[26,126,26,206]].forEach(q=>L(x+q[0]*u,y+q[1]*u,x+q[2]*u,y+q[3]*u,DO,8*u,{d:u>.5}))};
const lich=(x,y,n,c,s=44)=>{for(let i=0;i<7;i++)R(x+i*(s+8),y,s,s,i<n?c:W,{r:8,w:4})};
const giay=(x,y,w,h,k=1)=>{R(x,y,w,h,'#FFFDF5',{r:10,sh:8});for(let i=k;i*64<h-40;i++)L(x+24,y+i*64+30,x+w-24,y+i*64+30,'#C9D6E3',4)};
const cua=(x,y,u,c='#6B7FC2')=>{const [r,e]=U(x,y,u);r(-70,-230,140,230,NAU,6);r(-54,-214,108,214,c,4);e(26,-116,18,18,DI)};
const ghe=(x,y,u,c=GH)=>{const [r]=U(x,y,u);[-74,58].forEach(p=>r(p,-28,16,28,NAU,3));r(-80,-220,160,190,c,34);r(-90,-82,180,60,c,16)};
const tim=(x,y,s,c='#E5533A')=>{const d=s*.5;G(x-d,y-d,2*d,2*d,4,c,{s:0});[-1,1].forEach(k=>E(x+k*d/2-d*.707,y-d/2-d*.707,d*1.414,d*1.414,c,{s:0}))};
