const ID='L17',N=18,U='#D016B2',BI='#177A17',CA='#7B1FA2',AM='#E60000',WA='#1F6FE0',GS='#6B727B',NV='#24407A',ST='#C3CCCE',DN='#17404A';
const LU='#FF8FEC',LB='#5FDB78',LC='#CDA0FF',LA='#FF8576',YE='#FFC83D',FL='#F2643A';
const Z1='#FFE08A',Z2=FL,Z3='#FFB86B',Z4='#A9DCE8';
const CH=['','#0B6E77','#9A4A0C','#5E6412','#3F5561'],BG=['','#E4F2F2','#FFF1E2','#F4F4DE','#EAEFF2'],NM=['','Bối cảnh và cách đọc biểu đồ','Các mốc và điểm ngoặt','Rủi ro đóng cặn và ứng dụng','Tóm tắt, câu hỏi và lưu ý'];
const Z=(p,n,k,t,s,f,d)=>S(p,n,d?I:BG[k],`CHƯƠNG ${k} · ${NM[k]}`,CH[k],t,s,f,{k:d?1:0});
const GG=(x,y,w,h,n,f,o={})=>{const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;G(x+w/2-s*Math.sin(a)-V/2,y+h/2+s*Math.cos(a)-U/2,V,U,n,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
// cốc nung: miệng cốc ở y, cao h = 100% khối lượng ban đầu; v=[urea,biuret,ammelide,cyanuric]; o.k nền tối, o.d nét đứt (ước tính)
const cup=(x,y,w,h,v,o={})=>{const q=o.k?W:I;let b=y+h;R(x,y,w,h,o.k?DN:W,{s:0,r:0});[[3,CA],[2,AM],[1,BI],[0,U]].forEach(([i,c])=>{const z=(v[i]||0)*h/100;if(z){b-=z;R(x,b,w,z,c,{s:0,r:0,op:o.d?.5:0})}});for(let i=1;i<4;i++)L(x+w*.86,y+h*i/4,x+w,y+h*i/4,q,4);PP([x,y-14,x,y+h,x+w,y+h,x+w,y-14],q,8,{d:o.d});L(x-14,y-14,x+3,y-14,q,8);L(x+w-3,y-14,x+w+14,y-14,q,8)};
// ngọn lửa: chân ở y, cao s
const lua=(x,y,s)=>{const d=(a,z,c)=>{GG(a-.25*z,y-z,.5*z,.62*z,3,c,{s:0});E(a-.33*z,y-.66*z,.66*z,.66*z,c,{s:0})};d(x-.42*s,.62*s,FL);d(x+.42*s,.62*s,FL);d(x,s,FL);d(x,.55*s,YE)};
const drop=(x,y,s,f=WA,q=I)=>{const d=(z,c)=>{G(x-.287*z,y-.5*z,.574*z,.52*z,3,c,{s:0});E(x-.33*z,y-.16*z,.66*z,.66*z,c,{s:0})};if(q)d(s+10,q);d(s,f)};
// chất: U tròn, B hai tròn, C lục giác, A lục giác có nhánh, N khí
const mol=(k,x,y,s,t,q=I)=>{const o={s:q,w:5},e=(a,b,z,f)=>E(a-z/2,b-z/2,z,z,f,o);if(k=='U')e(x,y,s,U);if(k=='B'){e(x-.32*s,y,.8*s,BI);e(x+.32*s,y,.8*s,BI)}if(k=='A')e(x,y-.56*s,.34*s,AM);if(k=='C'||k=='A')G(x-.46*s,y-s/2,.92*s,s,6,k=='C'?CA:AM,o);if(k=='N')e(x,y,s,GS);if(t)T(x-s,y-s*.3,2*s,s*.6,t,Math.max(24,s*.26),W,{b:1,c:1})};
const tag=(x,y,w,t,f=W,z=34)=>B(x-w/2,y,w,62,f,t,z,I,{r:12,w:4});
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*17)+1,c=CH[n<6?1:n<13?2:n<15?3:4],q=k?W:I,h=36*(1-(n-1)/20);R(x-17,y-20,34,38,k?DN:W,{s:0,r:0});R(x-17,y+18-h,34,h,k?YE:c,{s:0,r:0});PP([x-17,y-22,x-17,y+18,x+17,y+18,x+17,y-22],q,5)};
