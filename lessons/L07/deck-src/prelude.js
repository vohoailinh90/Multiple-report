const ID='L07',N=46;
const GG=(x,y,w,h,n,f,o={})=>{if(n==3){const V=w/.8660254,U=h/.75,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/15)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// bảy ga: 0 hạnh nhân, 1 hải mã, 2 đồi thị, 3 vùng dưới đồi, 4 hạch nền, 5 thùy đảo, 6 vòng đai trước
const M7=['#D9343F','#7C3FC0','#1F66D1','#0B7D73','#F08A24','#F49AC1','#FFD23F'],T7=[W,W,W,W,I,I,I],N7=['Hạnh nhân','Hải mã','Đồi thị','Vùng dưới đồi','Hạch nền','Thùy đảo','Vỏ vòng đai trước'],
L7=['#FDECEC','#F1E9FB','#E7F0FD','#E2F4F1','#FEF0DF','#FDEBF3','#FFF7D6'],D7=['#3A0F16','#271341','#0E2350','#07332F','#3D2008','#3F1328','#3A2F05'];
const c1='#8C1D5E',c2='#34408F',c3='#8A4B12',c4='#3A6B1E',KEM='#F4F1E8',GR='#D5DEDC',CC=[c1,c2,c3,c4],CH=['Hệ viền, hạnh nhân và hải mã','Đồi thị, vùng dưới đồi và hạch nền','Thùy đảo và hồi đai','Làm việc cùng nhau'].map((t,i)=>`CHƯƠNG ${i+1} · ${t.toUpperCase()}`);
// ga(k,x,y,s): biển ga tròn, tâm x,y, đường kính s; hình trong ga gợi tên
const ga=(k,x,y,s,o={})=>{const u=s/100,c=M7[k],w=Math.max(2,3*u),e=(a,b,p,q,f,r={})=>E(x+a*u,y+b*u,p*u,q*u,f,Object.assign({w},r)),l=(a,b,p,q,f,z)=>L(x+a*u,y+b*u,x+p*u,y+q*u,f,z*u);
if(!o.n)E(x-s/2,y-s/2,s,s,W,{s:c,w:9*u,d:o.d});if(o.q)return T(x-s/2,y-s/2,s,s,'?',56*u,I,{b:1,c:1});
if(k==0){e(-31,-19,62,38,c,{a:-42});l(-13,17,10,-11,W,3.5);l(-4,20,19,-7,W,3.5)}
if(k==1){E(x-25*u,y+9*u,26*u,26*u,W,{s:c,w:7*u});GG(x+10*u,y-14*u,20*u,14*u,3,'#B58AE6',{s:0,a:90});GG(x-8*u,y-41*u,12*u,10*u,3,c,{s:0});e(-10,-17,28,42,c,{s:0,a:-8});R(x-30*u,y-24*u,26*u,8*u,c,{s:0,r:4*u,a:-14});e(-14,-35,24,22,c,{s:0});e(-9,-29,6,6,W,{s:0});l(-2,-4,12,-6,W,3);l(-2,6,12,4,W,3)}
if(k==2||k==3){const z=k==2?1:.75;const g=k==2?6:-11;e(-29*z,g-32*z,58*z,54*z,k==2?c:'#B9D0F3');R(x-31*u,y+g*u,62*u,26*u,W,{s:0,r:3*u});l(-32,g,32,g,I,3.5);
if(k==2){L(x-10*u,y+26*u,x-10*u,y-6*u,'#8FB8F5',6*u,{a:1,z:13*u});L(x+10*u,y-8*u,x+10*u,y+24*u,I,6*u,{a:1,z:13*u})}else{GG(x-10*u,y-5*u,20*u,20*u,3,c,{s:0});e(-13,8,26,26,c,{s:0})}}
if(k==4){l(0,33,0,4,I,8);l(0,6,-19,-20,'#B9C4C3',8);L(x,y+6*u,x+15*u,y-15*u,c,11*u,{a:1,z:24*u})}
if(k==5){e(-26,4,52,32,'#F3D9A4');R(x-29*u,y+20*u,58*u,18*u,W,{s:0,r:4*u});l(-30,20,30,20,'#2F8FB5',6);l(-18,30,18,30,'#2F8FB5',5);R(x-11*u,y-20*u,22*u,22*u,c,{s:0,r:2,a:45});e(-19,-28,22,22,c,{s:0});e(-3,-28,22,22,c,{s:0})}
if(k==6){e(-23,-23,46,46,W,{w:17*u});e(-23,-23,46,46,W,{s:c,w:11*u});R(x-10*u,y+14*u,20*u,18*u,W,{r:3*u,w:4*u})}};
const tau=(x,y,w,f,o={})=>{const h=w*.5,i=o.i||I;R(x,y,w,h,f,{r:w*.12,w:o.w||5,s:i});for(let j=0;j<3;j++)R(x+w*(.12+j*.27),y+h*.2,w*.2,h*.34,W,{r:w*.03,w:(o.w||5)*.7,s:i});[.2,.66].forEach(q=>E(x+w*q,y+h*.84,w*.14,w*.14,i,{s:0}))};
const tok=(x,y,k)=>tau(x-29,y-19,58,'#8FD9A8',{w:3,i:k?'#061A1D':I});
// vé: mức chắc chắn của bằng chứng; nét liền là giáo khoa, nét đứt là chưa chắc
const ve=(x,y,t,w)=>{const g=t[0]=='G'&&t[5]=='K';w=w||t.length*17+44;R(x,y,w,46,g?I:W,{r:10,w:4,s:g?W:I,d:!g});T(x,y,w,46,t,23,g?W:I,{b:1,c:1})};
const X=(x,y,s,c=I,w=9)=>{L(x-s,y-s,x+s,y+s,c,w);L(x+s,y-s,x-s,y+s,c,w)};
const nham=(x,y,w,t,h=76,m)=>{R(x,y,w,h,W,{r:h/2});E(x+10,y+10,h-20,h-20,I,{s:0});m?T(x+10,y+10,h-20,h-20,m,h*.5,W,{b:1,c:1}):X(x+h/2,y+h/2,h*.15,W,8);T(x+h+10,y,w-h-34,h,t,28,I,{b:1})};
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,z+16,a,z+4,c,{b:1,c:o.c});T(x+22,y+z+34,w-44,h-z-44,b,z,c,{t:1,c:o.c})};
const ng=(x,y,s,f=W)=>{R(x-s*.24,y+s*.4,s*.48,s*.6,f,{r:s*.2,w:4});E(x-s*.21,y,s*.42,s*.42,'#F6D3B3',{w:4})};
const chuot=(x,y,s,f='#C9CFD6')=>{L(x+s*.05,y+s*.4,x-s*.2,y+s*.2,I,6);E(x+s*.58,y-s*.02,s*.24,s*.24,f,{w:4});E(x,y+s*.12,s*.84,s*.46,f,{w:4});E(x+s*.72,y+s*.24,s*.07,s*.07,I,{s:0});E(x+s*.8,y+s*.32,s*.08,s*.08,I,{s:0})};
// não nhìn nghiêng, trán bên trái, rộng w
const nao=(x,y,w,f='#F3C9BE',m=I)=>{const p=[[0,.04,.62,.54],[.3,0,.66,.56],[.2,.4,.42,.27],[.62,.47,.3,.2]];R(x+w*.52,y+w*.5,w*.11,w*.3,f,{r:w*.04,s:m});for(const [a,b,c,d] of p)E(x+a*w,y+b*w,c*w,d*w,f,{s:m,w:10});for(const [a,b,c,d] of p)E(x+a*w,y+b*w,c*w,d*w,f,{s:0})};
const tg=(x,y,w,k,t,z=30,h=88,f=W)=>{R(x,y,w,h,f,{r:h/2});ga(k,x+h/2,y+h/2,h+10);T(x+h+18,y,w-h-34,h,t,z,I,{b:1})};
const MM=(x,y,w,h,f)=>{R(x,y,w,h,W,{r:16});M(x,y,w,h,f)};
const cr=(x,y,w,t,k)=>T(x,y,w,56,'Ảnh: '+t,22,k?'#CFE3E0':'#3E565A',{t:1});
