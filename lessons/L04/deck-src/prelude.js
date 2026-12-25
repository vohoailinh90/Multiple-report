const ID='L04',N=50;
// GG, PP, AA: chép từ L15 (bù đa giác Moda; nối kín khúc gãy trong PPTX)
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// màu cố định: trước trán, vận động, Broca, bán cầu trái, phải, thể chai, ức chế; NH nhớ, LH linh hoạt
const TR='#F5B82E',TN='#FFF0C4',MO='#EE7F3B',MN='#FBD0AE',BR='#7E3FA6',LE='#1F5FC4',LN='#D3E2FB',RI='#22A79A',RN='#CDEFEA',CC='#F7A1BC',IN='#C62F2F',NH='#7B5233',LH='#B7D957',BE='#E9E0CF',DA='#F6D3B3',NO='#E3E0EE',KEM='#F8F4E9',SAN='#0E3B2C',S2='#1D5A45',CO='#DDEFD9',X1='#33475B',X2='#6B3A4B',X3='#4A4A8A';
const C1='CHƯƠNG 1 · Thùy trán và vỏ não trước trán',C2='CHƯƠNG 2 · Điều hành và kiểm soát bản thân',C3='CHƯƠNG 3 · Não trái, não phải';
const ball=(x,y,d)=>{const r=d/2;E(x-r,y-r,d,d,W,{w:Math.max(2,d/16)});for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180;L(x+r*.4*Math.cos(a),y+r*.4*Math.sin(a),x+r*.85*Math.cos(a),y+r*.85*Math.sin(a),I,Math.max(2,d/18))}G(x-r*.48,y-r*.48,d*.48,d*.48,5,I,{s:0})};
const tok=(x,y,k)=>ball(x,y,40);
const mat=(x,y,u)=>{E(x-19*u,y,38*u,40*u,DA,{w:Math.max(3,3*u)});E(x-10*u,y+17*u,5*u,7*u,I,{s:0});E(x+5*u,y+17*u,5*u,7*u,I,{s:0});L(x-5*u,y+31*u,x+5*u,y+31*u,I,2.5*u)};
// huấn luyện viên: tâm x, đỉnh y, cao s
const hlv=(x,y,s)=>{const u=s/100,w=Math.max(3,3*u);R(x-27*u,y+45*u,54*u,55*u,TR,{r:14*u,w});L(x-8*u,y+48*u,x,y+64*u,I,2*u);L(x+8*u,y+48*u,x,y+64*u,I,2*u);E(x-6*u,y+62*u,12*u,12*u,W,{w});mat(x,y+8*u,u);R(x-20*u,y+2*u,40*u,17*u,TR,{r:8*u,w});R(x-32*u,y+15*u,34*u,6*u,TR,{r:3*u,w})};
// cầu thủ: tâm x, đỉnh y, cao s, màu áo f, chữ áo t
const ct=(x,y,s,f,t,c=W,g=I)=>{const u=s/100,w=Math.max(3,3*u);L(x-10*u,y+74*u,x-10*u,y+97*u,g,7*u);L(x+10*u,y+74*u,x+10*u,y+97*u,g,7*u);R(x-32*u,y+42*u,64*u,15*u,f,{r:7*u,w});R(x-20*u,y+40*u,40*u,38*u,f,{r:7*u,w});if(t)T(x-24*u,y+42*u,48*u,34*u,t,24*u,c,{b:1,c:1});mat(x,y,u)};
// còi, biển dừng, dấu gạch, dấu đúng, số
const coi=(x,y,s,f=IN)=>{const u=s/100;R(x-46*u,y-26*u,62*u,24*u,f,{r:4,w:4});E(x-14*u,y-26*u,58*u,58*u,f,{w:4});E(x+4*u,y-8*u,22*u,22*u,W,{w:4})};
const bien=(x,y,s,t='DỪNG')=>{G(x-s/2,y-s/2,s,s,8,IN,{s:W,w:5,a:22.5});if(t)T(x-s/2,y-s/2,s,s,t,s*.22,W,{b:1,c:1})};
const xx=(x,y,s,c=IN,w=14)=>{L(x,y,x+s,y+s,c,w);L(x+s,y,x,y+s,c,w)};
const ok=(x,y,s,c=I,w=12)=>PP([x,y+s*.5,x+s*.35,y+s*.85,x+s,y+s*.1],c,w);
const so=(x,y,n,f=I,c=W,d=60)=>{E(x,y,d,d,f,{w:4});T(x,y,d,d,''+n,d*.55,c,{b:1,c:1})};
// não khối nhìn từ bên trái: trước ở bên trái
const nao=(x,y,w,h,o={})=>{const r=Math.min(.3*w,h/2),k=w>420?6:3;R(x,y,w,h,BE,{r,w:k});R(x,y,.62*w,h,TR,{r,w:k});R(x+.34*w,y,.1*w,h,MN,{r:0,w:k});R(x+.44*w,y,.1*w,h,MO,{r:0,w:k});R(x+.54*w,y,.16*w,h,BE,{r:0,w:k});R(x+.55*w,y+k/2,.2*w,h-k,BE,{r:0,s:0});R(x+.4*w,y+.74*h,.42*w,.36*h,BE,{r:.16*h,w:k});if(!o.n)E(x+.215*w,y+.6*h,.11*w,.22*h,BR,{w:k})};
// sân hai nửa: trái, phải, dải thể chai giữa
const san=(x,y,w,h,o={})=>{const k=w>600?6:3;R(x,y,w/2,h,LN,{r:0,w:k});R(x+w/2,y,w/2,h,RN,{r:0,w:k});R(x+k,y+h*.28,w*.09,h*.44,LN,{r:0,s:W,w:k});R(x+w*.91-k,y+h*.28,w*.09,h*.44,RN,{r:0,s:W,w:k});if(!o.n)R(x+w/2-w*.03,y+h*.1,w*.06,h*.8,CC,{r:w*.02,w:k})};
// thẻ: đầu đậm a (o.l dòng), thân b
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{const k=(z+4)*1.26*(o.l||1)+6;R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,k,a,z+4,c,{b:1,c:o.c});if(b)T(x+22,y+18+k,w-44,h-k-28,b,z,c,{t:1,c:o.c})};
const net=(x1,y1,x2,y2,c,w,o={})=>{const D=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.round(D/30)),a=(x2-x1)/n,b=(y2-y1)/n;for(let i=0;i<n;i++){const e=i==n-1;L(x1+a*i,y1+b*i,x1+a*(i+(e?1:.55)),y1+b*(i+(e?1:.55)),c,w,e?o:{})}};
