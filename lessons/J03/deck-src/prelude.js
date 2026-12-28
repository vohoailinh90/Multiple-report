const ID='J03',N=28;
const SG='#FFE27A',TA='#FF9A85',NA='#8FA8E8',DE='#1E2147',SA='#14163A',KE='#F4F2FA',GO='#C98A55',GD='#8A5530',SN='#DCD3EE',DA='#F3CDA9',TO='#2B2230',DO='#C4283C',XL='#1F7A4D',LO='#2F9C95',BN='#F2B134',TU='#2B2F63';
const X=['','#7A4A12','#3D4AA3','#8C3A5A','#4A5568','#1F6B52'],TC=['','Buổi tối mất điện','Đèn, tôi, nhà','Rọi thêm một góc','Đứng vững tới đâu','Nhìn lại'],BC=[['ĐÈN',SG],['TÔI',TA],['NHÀ',NA]];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{const z=w*2.8,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f,r=36,c=W)=>{E(x-r,y-r,2*r,2*r,f);D(x-r,y-r,2*r,2*r,''+n,r,c)};
const X2=(x,y,s)=>{L(x-s,y-s,x+s,y+s,DO,14);L(x+s,y-s,x-s,y+s,DO,14)},V2=(x,y,s,c=XL)=>PL([x-s,y,x-s*.3,y+s*.7,x+s,y-s*.8],c,14);
const san=(y,c)=>{R(0,y,1920,1080-y,c,{s:0,r:0});L(0,y,1920,y,I,6)};
const Q=(n,c,b,t,f,g)=>{P='PAGE';if(b==1)san(860,SA);if(b==2)san(860,SN);S('PAGE',n,b==1?DE:b==2||!b?KE:b,'CHƯƠNG '+c+' · '+TC[c],X[c],t,'',f,{k:b==1});if(g)BC.forEach(([a,k],i)=>{const v=g.includes(i+1);R(1272+i*188,26,176,42,v?k:b==1?DE:KE,{r:21,w:3,s:v?I:b==1?'#B9BEE0':'#8A979A'});D(1272+i*188,26,176,42,a,23,v?I:b==1?'#D5E0EE':'#5B6B6E')})};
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
const lo=(x,y,u,o={})=>ng(x,y,u,LO,Object.assign({k:1},o)),sau=(x,y,u,o={})=>ng(x,y,u,'#8A9A5B',Object.assign({k:4,h:'#D9D9E3',u:1,q:1},o));
// em bé cao 210u: đầu to
const be=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO;[-30,4].forEach(p=>{r(p,-60,26,56,'#3D3A55',6);r(p-4,-16,34,16,I,8,1)});r(-40,-122,80,76,f,24);
[[-28,o.l||[-58,-60]],[28,o.r||[58,-60]]].forEach(([p,[c,d]])=>{L(x+p*u,y-106*u,x+c*u,y+d*u,I,28*u);L(x+p*u,y-106*u,x+c*u,y+d*u,f,18*u);e(c-13,d-13,26,26,DA)});
if(o.b)[-66,34].forEach(p=>e(p,-196,32,46,h));e(-50,-214,100,100,h);e(-44,-200,88,86,DA);e(-38,-208,76,34,h,1);const g=o.g||0,t=o.t||0;e(-20+g,-164-t,10,13,I,1);e(12+g,-164-t,10,13,I,1);o.m==3?A(x+g*u,y-124*u,11*u,200,340,'#7A2B2B',5*u):o.m==1?e(-8+g,-142,18,16,'#7A2B2B',1):A(x+g*u,y-142*u,12*u,20,160,'#7A2B2B',5*u)};
// bong bóng: p điểm đuôi, i nghĩ, n nhãn
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,q=Math.max(x+70,Math.min(x+w-70,a)),v=Math.max(y+50,Math.min(y+h-50,b)),k=b>y&&b<y+h,m=k?(a>x?x+w-14:x+14):q,n=k?v:b>y?y+h-14:y+14;if(o.i)[.2,.52,.82].forEach((s,i)=>{const r=19-5*i,s0=20*(1-s),X0=m+(a-m)*s+(k?(a>x?s0:-s0):0),Y0=n+(b-n)*s+(k?0:b>y?s0:-s0);E(X0-r,Y0-r,2*r,2*r,f,{w:4})});else{const e=9/Math.hypot(a-m,b-n);go=(c,g)=>[-20,-10,0,10,20].forEach(j=>L(m+(k?0:j),n+(k?j:0),a-(c==I?0:(a-m)*e),b-(c==I?0:(b-n)*e),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50),sh:o.sh});go(f,11);D(x+22,y+8,w-44,h-16,t,z)};
// đèn pin: x,y đầu đèn, a góc (độ), tia dài l toả w
const den=(x,y,a,u,l,w,c='#FFF3B8')=>{const t=a*Math.PI/180,p=Math.cos(t),q=Math.sin(t);if(l)tia(x,y,a,l,w,c);L(x-p*92*u,y-q*92*u,x,y,I,40*u);L(x-p*92*u,y-q*92*u,x-p*4*u,y-q*4*u,'#5B6B86',28*u);L(x-p*20*u,y-q*20*u,x+p*6*u,y+q*6*u,I,56*u);L(x-p*16*u,y-q*16*u,x+p*2*u,y+q*2*u,SG,42*u)};
// tia sáng: tam giác, đỉnh ở x,y, hướng a, dài l, góc toả w
const tia=(x,y,a,l,w,c='#FFF3B8')=>{const t=a*Math.PI/180,h=l/.75,b=2*l*Math.tan(w*Math.PI/360)/.866;G(x+Math.cos(t)*h/2-b/2,y+Math.sin(t)*h/2-h/2,b,h,3,c,{s:0,a:a-90})};
// căn nhà cắt ngang: mái, r x c phòng, s phòng sáng
const nha=(x,y,w,h,r,c,s,o={})=>{G(x-w*.08,y-h*.42,w*1.16,h*.56,3,o.m||'#A33F4F',{w:7});R(x,y,w,h,TU,{r:4,w:7});for(let i=0;i<r;i++)for(let j=0;j<c;j++){const k=i*c+j,W1=w/c,H1=h/r;R(x+j*W1+8,y+i*H1+8,W1-16,H1-16,s.includes(k)?'#FFF3B8':'#34396F',{r:4,w:4})}};
const nen=(x,y,u)=>{const [r,e]=U(x,y,u);r(-14,-70,28,70,W,4);e(-10,-106,20,34,BN)};
const xo=(x,y,u)=>{const [r,e]=U(x,y,u);r(-44,-70,88,70,'#7FB7E6',10);r(-52,-78,104,18,'#A9D3F2',8)};
const kho=(x,y,u,c='#6B5B53')=>{const [r,e]=U(x,y,u);[-1,1].forEach(s=>L(x+s*44*u,y-90*u,x+s*96*u,y-30*u,I,34*u));e(-70,-120,140,130,c);e(-48,-206,96,100,c);e(-34,-176,68,60,'#B7A79C');e(-22,-168,12,14,I,1);e(8,-168,12,14,I,1);r(-14,-140,28,6,I,3,1)};
const khoa=(x,y,u)=>{E(x-30*u,y-30*u,60*u,60*u,BN,{w:6*u});E(x-12*u,y-12*u,24*u,24*u,W,{w:5*u});R(x+26*u,y-9*u,80*u,18*u,BN,{r:4*u,w:5*u});R(x+66*u,y+6*u,14*u,22*u,BN,{r:3*u,w:4*u});R(x+90*u,y+6*u,14*u,22*u,BN,{r:3*u,w:4*u})};
const tok=(x,y,k)=>{L(x-26,y,x-4,y,k?W:I,12);R(x-6,y-14,10,28,k?W:I,{s:0,r:2});G(x+2,y-17,30,34,3,SG,{a:-90,w:3,s:k?W:I})};
