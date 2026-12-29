const ID='F05',N=28;
const GI='#FF9E7A',CH='#8FA8F0',LO='#FFD24D',NE='#FBF3E4',DE='#33203F',DK='#4E3560',DO='#B8243A',DA='#F3CDA9',TO='#2B1B22',CA='#FFD24D',GO='#B9794A',MO='#8FD0A8',XA='#D3CEDD',TI='#E3C7F0';
const X=['','#A8431E','#3A4FA8','#7A5200','#2B6B45','#4A4458','#7A3F95'],TC=['','Giằng','Che','Ló','Mở hé cánh tủ','Đứng vững tới đâu','Nhìn lại'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const Q=(n,c,k,t,f,s)=>S('PAGE',n,k?DE:NE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
const tay=(x,y,u,f,s,o)=>{const p=s*40,g=s<0?o.l:o.r,q=g||[s*72,-124],c=x+q[0]*u,e=y+q[1]*u;L(x+p*u,y-222*u,c,e,I,34*u);L(x+p*u,y-222*u,c,e,f,24*u);E(c-17*u,e-17*u,34*u,34*u,DA,{w:5*u})};
// người cao 370u: k tóc (1 dài,3 búi,4 hói), m (0 ngang,1 há,2 cười,3 buồn), g hướng nhìn, l r tay, h màu tóc
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-38,4].forEach(p=>{r(p,-120,34,112,'#4A4358',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,148,f,34);[-1,1].forEach(s=>tay(x,y,u,f,s,o));
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);if(o.V){r(-50,-372,100,44,CA,18);r(-62+g,-336,124,16,CA,8)}
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.m==1)e(-10+g,-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?-288:-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{const q=c=>c==I?0:14/Math.hypot(a-m,b-n);go=(c,g)=>[-16,-5,5,16].forEach(j=>L(m+j,n,a+(m-a)*q(c),b+(n-b)*q(c),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
// điện thoại: n nứt, t chữ
const dt=(x,y,u,n,t,s)=>{const [r]=U(x,y,u);r(-36,-64,72,128,I,14);r(-29,-54,58,100,n?'#A9B7BF':'#BDF0FF',6,1);if(n)PL([x-24*u,y-40*u,x+4*u,y-8*u,x-10*u,y+12*u,x+24*u,y+40*u],I,5*u);else if(s){L(x-60*u,y-70*u,x-76*u,y-86*u,CA,8*u);L(x+60*u,y-70*u,x+76*u,y-86*u,CA,8*u)}if(t)D(x-29*u,y-54*u,58*u,100*u,t,30*u)};
const NH=(x,y,s,f='#F3D9B1')=>{R(x-s*.45,y-s*.6,s*.9,s*.6,f,{r:4});G(x-s*.75,y-s*1.25,s*1.5,s*.9,3,TH);R(x-s*.12,y-s*.34,s*.24,s*.34,'#8E5A2C',{r:4,w:4})};
const han=(x,y,u,o={})=>{ng(x,y,u,'#F27BA5',Object.assign({k:3},o));R(x-34*u,y-192*u,68*u,88*u,W,{r:12*u,w:4*u})};
const na=mk('#FFFFFF',{k:1,h:'#4A2C20'}),me=mk('#A98BD0',{k:3,h:'#8A8590'}),ban=mk('#5DBB8A',{k:1}),tam=mk('#5B8DEF',{h:'#8A8590'}),con=mk('#F2A93B',{});
// áo: thân s rộng
const AO=(x,y,s,f=GI)=>{L(x-s*.3,y-s*.3,x-s*.75,y+s*.1,I,s*.36);L(x+s*.3,y-s*.3,x+s*.75,y+s*.1,I,s*.36);R(x-s*.42,y-s*.5,s*.84,s,f,{r:s*.12});L(x-s*.32,y-s*.31,x-s*.71,y+s*.06,f,s*.25);L(x+s*.32,y-s*.31,x+s*.71,y+s*.06,f,s*.25);E(x-s*.17,y-s*.58,s*.34,s*.24,NE,{w:4})};
// tủ: x y góc trên trái; m mở, a tay áo ló, n số áo trong tủ
const TU=(x,y,w,h,o={})=>{R(x+w*.08,y+h-6,w*.12,h*.07,'#7E4E2C',{r:4});R(x+w*.8,y+h-6,w*.12,h*.07,'#7E4E2C',{r:4});R(x,y,w,h,GO,{r:14,w:7});R(x-w*.05,y-h*.04,w*1.1,h*.08,'#D79B62',{r:8});
if(o.m){R(x+w*.08,y+h*.1,w*.84,h*.82,'#4A2E1E',{r:8});L(x+w*.1,y+h*.18,x+w*.9,y+h*.18,'#C9C2D3',8);[GI,CH,MO].slice(0,o.n===undefined?3:o.n).forEach((f,i)=>AO(x+w*(.26+i*.24),y+h*.42,w*.2,f));R(x-w*.36,y+h*.06,w*.36,h*.9,'#D79B62',{r:8});R(x+w,y+h*.06,w*.36,h*.9,'#D79B62',{r:8})}
else{[.07,.52].forEach(k=>R(x+w*k,y+h*.09,w*.41,h*.84,'#D79B62',{r:8}));if(o.a){const s=o.a,c=x+w*.5,b=y+h*.55;L(c,b,c+s,b+s*.42,I,s*.44);L(c+3,b+1,c+s*.97,b+s*.41,GI,s*.33);E(c+s*.86,b+s*.26,s*.34,s*.34,W,{w:4})}[.41,.55].forEach(k=>E(x+w*k,y+h*.46,w*.05,w*.05,CA,{w:3}))}};
const TM=(x,y,s,f='#F0607F')=>{const d=(g,c)=>{E(x-s*.5-g,y-s*.45-g,s*.55+2*g,s*.55+2*g,c,{s:0});E(x-s*.05-g,y-s*.45-g,s*.55+2*g,s*.55+2*g,c,{s:0})};d(6,I);L(x-s*.42,y+s*.02,x,y+s*.46,I,s*.2+12);L(x+s*.42,y+s*.02,x,y+s*.46,I,s*.2+12);d(0,f);L(x-s*.38,y,x,y+s*.42,f,s*.24);L(x+s*.38,y,x,y+s*.42,f,s*.24);E(x-s*.25,y-s*.25,s*.5,s*.5,f,{s:0})};
// tia sét: ức
const ST=(x,y,s,c=CA)=>{const p=[x+s*.2,y-s*.5,x-s*.18,y+s*.05,x+s*.16,y-s*.03,x-s*.16,y+s*.5];PL(p,I,s*.26);PL(p,c,s*.14)};
const BA=(x,y,s)=>{[[1,.36],[.72,.32],[.44,.28]].reduce((b,[w,h],i)=>{R(x-s*w/2,b-s*h,s*w,s*h,['#FFF6E8','#FFD3DF','#FFF6E8'][i],{r:s*.05});R(x-s*w/2,b-s*h,s*w,s*.09,'#F27BA5',{r:s*.04,w:4});return b-s*h},y);E(x-s*.07,y-s*1.09,s*.14,s*.14,DO,{w:4})};
const HQ=(x,y,s,f=CH)=>{R(x-s*.5,y-s*.7,s,s*.7,f,{r:8});R(x-s*.08,y-s*.7,s*.16,s*.7,CA,{r:0,w:4});E(x-s*.3,y-s*.95,s*.3,s*.26,CA,{w:4});E(x,y-s*.95,s*.3,s*.26,CA,{w:4})};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=n<7?GI:n<13?CH:n<16?LO:n<20?MO:n<23?XA:TI;E(x-20,y-20,40,40,c,{w:4});L(x-9,y,x+5,y,I,5,{a:1,z:13})};
