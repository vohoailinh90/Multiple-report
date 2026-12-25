const ID='L00',N=12;
// Moda vẽ tam giác nội tiếp trong khung: nới khung để hình đầy đúng khung ghi trong mã
const GG=(x,y,w,h,n,f,o={})=>{if(n==3){const V=w/.8660254,U=h/.75,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
// PPTX vẽ đầu nét phẳng: kéo dài hai đoạn ở mỗi khúc gãy để không hở góc
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// gấp khúc có chấm tròn ở khúc nối, liền nét cả trên Moda lẫn PPTX
const PJ=(p,c,w,o={})=>{PL(p,c,w,o);for(let i=2;i<p.length-2;i+=2)E(p[i]-w/2,p[i+1]-w/2,w,w,c,{s:0})};
// BÁO, MUỐN, BỎ CÔNG, THÍCH, dopamine; ba vùng của đồng hồ
const V1='#FFC53D',V2='#C2255C',V3='#1F6FB5',TH='#7FD1AE',DO='#FF8A3D',LO='#5F7379',JU='#8DB03A',MI='#D9D3C3',KEM='#F7F4EC',X1='#0B7672',X2='#5B3FB5',X3='#9A4A12',G1='#B9D3D1';
const C1='CHƯƠNG 1 · Tóm tắt và khái niệm',C2='CHƯƠNG 2 · Tín hiệu và cảm giác',C3='CHƯƠNG 3 · Nỗ lực, áp dụng và lưu ý';
// đồng hồ kim: tâm x,y; bán kính r; v từ -1 (tệ hơn dự đoán) tới 1 (tốt hơn)
const dh=(x,y,r,v,o={})=>{const q=o.q||[LO,MI,V1],k=Math.max(4,r*.045);E(x-r,y-r,2*r,2*r,o.f||W,{w:k,sh:o.sh});for(let i=0;i<12;i++){const d=(i-5.5)*18,t=(270+d)*Math.PI/180,g=r*.2,l=r*.23;R(x+r*.77*Math.cos(t)-g/2,y+r*.77*Math.sin(t)-l/2,g,l,q[i>>2],{s:0,r:r*.03,a:d})}const t=(270+v*92)*Math.PI/180;L(x,y,x+r*.66*Math.cos(t),y+r*.66*Math.sin(t),I,Math.max(5,r*.07));E(x-r*.12,y-r*.12,r*.24,r*.24,I,{s:0})};
const tok=(x,y)=>{const t=(270+((x-116)/190-1)*80)*Math.PI/180;E(x-20,y-20,40,40,V1,{w:4});L(x,y+4,x+13*Math.cos(t),y+4+13*Math.sin(t),I,5)};
// nam châm: tâm cung x,y; bán kính r; miệng quay về hướng a (độ)
const nc=(x,y,r,a,c=V2,k=I)=>{const u=a*Math.PI/180,X=Math.cos(u),Y=Math.sin(u),w=r*.62;const g=(q,z)=>{AA(x,y,r,a+90,a+270,q,z);for(const s of [-1,1])L(x-s*Y*r,y+s*X*r,x-s*Y*r+X*(r+(z-w)/2),y+s*X*r+Y*(r+(z-w)/2),q,z)};g(k,w+10);g(c,w);for(const s of [-1,1])L(x-s*Y*r+X*r*.66,y+s*X*r+Y*r*.66,x-s*Y*r+X*r,y+s*X*r+Y*r,W,w)};
const co=(x,y,h,c=DO,k=I)=>{L(x,y,x,y-h,k,6);GG(x+h*.02,y-h*.98,h*.42,h*.5,3,c,{a:90,w:4,s:k})};
// người: chân tại x,y; cao h; f màu áo
const ng=(x,y,h,f,o={})=>{const b=o.s||I;L(x-h*.1,y-h*.3,x-h*.14,y,b,h*.09);L(x+h*.1,y-h*.3,x+h*.14,y,b,h*.09);R(x-h*.19,y-h*.64,h*.38,h*.4,f,{r:h*.13,w:4,s:b});E(x-h*.17,y-h,h*.34,h*.34,'#F6D3B3',{w:4,s:b})};
// giọt nước
const gi=(x,y,s,f,o={})=>{GG(x-s*.34,y-s*.62,s*.68,s*.7,3,f,{s:0});E(x-s*.42,y-s*.24,s*.84,s*.84,f,{s:0})};
// ba hình nhớ: 0 đồng hồ, 1 nam châm, 2 bậc thang và cờ; tâm x,y; cỡ s
const ic=(i,x,y,s,k=I)=>{if(i<1)dh(x,y,s*.5,.75);else if(i<2)nc(x,y-s*.08,s*.29,90,V2,k);else{for(let i=0;i<3;i++)R(x-s*.5+i*s*.32,y+s*.46-(i+1)*s*.2,s*.35,(i+1)*s*.2,V3,{r:0,w:4,s:k});co(x+s*.3,y-s*.14,s*.36,DO,k)}};
