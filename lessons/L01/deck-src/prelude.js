const ID='L01',N=46;
// Moda vẽ đa giác nội tiếp trong khung: nới khung tam giác, lục giác để hình đầy đúng khung ghi trong mã
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
// PPTX vẽ đầu nét phẳng: kéo dài hai đoạn ở mỗi khúc gãy để không hở góc
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// ga: 0 tủy sống, 1 hành não, 2 cầu não, 3 não giữa, 4 tiểu não, 5 các nhân sâu, 6 vỏ não, 7 ngoại biên
const CG=['#8A5A2B','#C2312F','#F08A2C','#F7CB3B','#1F7A4A','#2563C9','#7B3FA8','#B4C4CB'],TC=[W,W,I,I,W,W,W,I],TEN=['Tủy sống','Hành não','Cầu não','Não giữa','Tiểu não','Các nhân sâu','Vỏ não','Ngoại biên'];
// tuyến chất dẫn truyền: S serotonin, N noradrenaline, D dopamine, A acetylcholine
const HC=['#F29BC1','#5CC8E6','#B5D94C','#E3CDA4'];
const X1='#0B6E75',X2='#A8256E',X3='#46545E',X4='#66651A',C1='CHƯƠNG 1 · Tóm tắt và nền tảng',C2='CHƯƠNG 2 · Đọc và nhìn bản đồ não',C3='CHƯƠNG 3 · Thân não và tiểu não',C4='CHƯƠNG 4 · Tầng trên và điều cần nhớ';
const KEM='#F1F5F2',D1='#0A2C33',D2='#32102A',D3='#1A232B',D4='#26260C';
// đường ray có viền; nhà ga; biển ga; toa tàu; dải "bạn đang ở đây" góc trên phải
const tu=(p,c,w,q=I)=>{PP(p,q,w+10);PP(p,c,w)};
const ga=(x,y,s,i,t)=>{E(x-s/2,y-s/2,s,s,W,{w:s>60?7:4});E(x-s*.33,y-s*.33,s*.66,s*.66,CG[i],{s:0});if(t)T(x-s/2,y-s/2,s,s,''+t,s*.38,TC[i],{b:1,c:1})};
const bi=(x,y,w,h,i,t,z=32,o)=>B(x,y,w,h,CG[i],t,z,TC[i],o);
const tau=(x,y,s,c=W,m=I)=>{const u=s/100,w=s>90?5:3;for(const a of [-30,14])E(x+a*u,y+16*u,18*u,18*u,m,{s:0});R(x-50*u,y-28*u,100*u,48*u,c,{r:12*u,w,s:m});for(const a of [-40,-13,14])R(x+a*u,y-18*u,20*u,18*u,m,{r:3*u,s:0})};
const tok=(x,y,k)=>tau(x,y+4,58,k?'#FFD84D':W,k?'#5E8C92':I);
const day=(k,...h)=>{const m=k?W:I,X=j=>1500+j*58;L(X(0),58,X(5),58,m,8);L(X(2),58,X(2)+38,26,m,8);[0,1,2,3,5,6,4].forEach((a,j)=>{const t=h.includes(a),z=t?40:20,x=a==4?X(2)+38:X(j),y=a==4?26:58;E(x-z/2,y-z/2,z,z,t?W:m,{w:4,s:m});if(t)E(x-13,y-13,26,26,CG[a],{s:0})});T(1200,36,270,44,'Bạn đang ở đây',28,m,{b:1,r:1})};
// bản đồ nhỏ: x tuyến chính, y ga dưới cùng, g khoảng cách, i ga đang ở
const map=(x,y,g,i,k)=>{const m=k?W:I;L(x,y,x,y-5*g,m,10);PP([x,y-2*g,x+g*.9,y-2.9*g],m,10);[0,1,2,3,5,6].forEach((a,j)=>ga(x,y-j*g,a==i?46:26,a));ga(x+g*.9,y-2.9*g,i==4?46:26,4)};
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,z+16,a,z+4,c,{b:1,c:o.c});T(x+22,y+z+34,w-44,h-z-46,b,z,c,{t:1,c:o.c})};
const ng=(x,y,s,c,m=I)=>{const u=s/100;R(x-24*u,y-20*u,48*u,70*u,c,{r:20*u,s:m,w:4});E(x-18*u,y-58*u,36*u,36*u,'#F6D3B3',{s:m,w:4})};
// não nhìn nghiêng, mặt quay sang trái; s chiều rộng
const nao=(x,y,s,c,m=I,q1)=>{const u=s/100;for(const [f,g] of [[m,2.2],[0,0]])for(const [a,b,w,h,q] of [[53,50,13,36,q1||CG[2]],[64,44,30,24,q1||CG[4]],[0,12,50,38,c],[14,0,56,46,c],[44,4,54,46,c],[20,34,44,24,c]])E(x+(a-g)*u,y+(b-g)*u,(w+2*g)*u,(h+2*g)*u,f||q,{s:0})};
