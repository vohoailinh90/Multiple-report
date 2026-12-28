const ID='J02',N=27;
const NG='#FF9A85',NH='#FFD35A',HO='#6FD6C4',DE='#3B2350',SA='#29173A',KE='#F3F7EE',GO='#C98A55',SG='#E5C9A2',VY='#4C6FD0',DA='#F3CDA9',TO='#2B1B2E',DO='#C4283C',XL='#1F7A4D',KH=['#A99BB8','#8FA79B','#B8A08C','#9AA8B8'];
const X=['','#5A3A8C','#A33A2A','#0F6B62','#4A5568','#7A4A12'],TC=['','Giấc mơ của Vy','Nghiêng rồi Nhắc','Hỏi','Đứng vững tới đâu','Nhìn lại'],BC=[['NGHIÊNG',NG],['NHẮC',NH],['HỎI',HO]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f,r=36,c=W)=>{E(x-r,y-r,2*r,2*r,f);D(x-r,y-r,2*r,2*r,''+n,r,c)};
const X2=(x,y,s)=>{L(x-s,y-s,x+s,y+s,DO,14);L(x+s,y-s,x-s,y+s,DO,14)},V2=(x,y,s,c=XL)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,14);
const san=(y,c)=>{R(0,y,1920,1080-y,c,{s:0,r:0});L(0,y,1920,y,I,6)};
// n trang, c chương, b nền: 1 đêm, 0 sáng, 2 sáng có sàn, 3 ấm có sàn, mã màu; g bước đang ở (chuỗi số)
const Q=(n,c,b,t,f,g)=>{P='PAGE';if(b==1)san(860,SA);if(b>1)san(860,SG);S('PAGE',n,b==1?DE:b==3?'#FBE8CF':b==2||!b?KE:b,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k:b==1});if(g)BC.forEach(([a,k],i)=>{const v=g.includes(i+1);R(1272+i*188,26,176,42,v?k:b==1?DE:KE,{r:21,w:3,s:v?I:b==1?'#B9D3D1':'#8A979A'});D(1272+i*188,26,176,42,a,23,v?I:b==1?'#B9D3D1':'#5B6B6E')})};
// đơn vị vẽ: x giữa, y chân, u tỷ lệ
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
// ghế cao 250u; d nét đứt màu d trên nền b, c màu gỗ
const gh=(x,y,u,o={})=>[[-64,-250,128,180],[-62,-74,22,74],[40,-74,22,74],[-78,-98,156,32]].forEach(([a,b,w,h])=>R(x+a*u,y+b*u,w*u,h*u,o.d?o.b||DE:o.c||GO,{r:12*u,w:6*Math.max(u,.7),s:o.d||I,d:o.d?1:0}));
// người cao 370u; z ngồi (tự vẽ ghế, z = màu ghế), t bưng khay, h tóc, k tóc (1 dài, 3 búi, 4 hói), m miệng (1 há, 2 cười, 3 buồn), q kính, u râu, l r bàn tay, g mắt liếc
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),v=o.z?40*u:0,Y=y+v,[a,b]=U(x,Y,u),h=o.h||TO,g=o.g||0,tay=()=>[[-40,o.l||(o.t?[-74,-168]:o.z?[-34,-140]:[-72,-124])],[40,o.r||(o.t?[74,-168]:o.z?[34,-140]:[72,-124])]].forEach(([p,[c,d]])=>{L(x+p*u,Y-222*u,x+c*u,Y+d*u,I,34*u);L(x+p*u,Y-222*u,x+c*u,Y+d*u,f,24*u);b(c-17,d-17,34,34,DA)});
if(o.z)gh(x,y,u*1.06,{c:o.z});else[-38,4].forEach(p=>{r(p,-120,34,112,'#3D3A55',8);r(p-8,-24,46,24,I,10,1)});
if(o.k==1)a(-60,-354,120,168,h,48);if(!o.t&&!o.z)tay();a(-54,-252,108,148,f,34);
if(o.z){[-46,10].forEach(p=>{r(p,-90,36,76,'#3D3A55',8);r(p-6,-24,46,24,I,10,1)});r(-54,-122,108,44,'#3D3A55',20)}
if(o.k==3)b(-27,-398,54,54,h);b(-52,-366,104,106,h);b(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)b(-42,-360,84,42,h,1);
if(o.q)[-32,2].forEach(p=>b(p+g/2,-320,30,30,W));b(-22+g,-312,11,14,I,1);b(11+g,-312,11,14,I,1);if(o.u)a(-26+g,-287,52,14,h,6,1);
if(o.m==1)b(-10+g,-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,Y+(o.m==2?-288:-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else a(-10+g,o.u?-267:-274,20,6,'#7A2B2B',3,1);
if(o.t||o.z)tay();if(o.t)khay(x,Y-160*u,u)};
const ly=(x,y,u)=>{const [r,e]=U(x,y,u);e(14,-28,22,20,W);r(-20,-34,40,34,W,8)};
const khay=(x,y,u)=>{[-60,0,60].forEach(p=>ly(x+p*u,y-12*u,u*.95));R(x-100*u,y-14*u,200*u,18*u,'#8A4B2A',{r:8*u,w:5*u})};
const vy=(x,y,u,o={})=>ng(x,y,u,VY,Object.assign({k:1},o));
// bong bóng: p điểm đuôi (gần miệng), i nghĩ, n nhãn, d nét đứt
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),v=Math.max(y+50,Math.min(y+h-50,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.2,.52,.82].forEach((s,i)=>{const r=19-5*i,s0=20*(1-s),X0=m+(a-m)*s+(k?(a>x?s0:-s0):0),Y0=n+(b-n)*s+(k?0:b>y?s0:-s0);E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j:0),a,b,c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50),sh:o.sh,d:o.d});go(f,11);D(x+22,y+(o.n?26:8),w-44,h-(o.n?32:16),t,z);if(o.n){const k=o.n.length*22+56;R(x+w/2-k/2,y-28,k,56,W,{r:28});D(x+w/2-k/2,y-28,k,56,o.n,32)}};
// ba điều bị gạt đi: quả bóng vàng có mặt
const qb=(x,y,r,t,z)=>{E(x-r,y-r,2*r,2*r,NH);[-.32,.18].forEach(a=>E(x+a*r,y-r*.58,r*.16,r*.24,I,{s:0}));if(t)D(x-r,y-r*.28,2*r,r*.8,t,z||r*.46)};
const BO=['mệt','bực','“không”'];
const tok=(x,y,k)=>{R(x-12,y-20,24,28,NH,{r:4,w:3});R(x-17,y+2,34,8,NH,{r:3,w:3});[-14,8].forEach(a=>R(x+a,y+10,6,11,I,{s:0,r:1}))};
