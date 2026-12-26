const ID='L11',N=49;
// GG, PP, AA: chép từ L15 (bù đa giác Moda; nối kín khúc gãy trong PPTX)
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// màu cố định: hải mã, hạnh nhân, vỏ trước trán, noradrenaline/căng thẳng, an toàn, sợ, vỏ não; đuôi 1 là bản nhạt
const HM='#F2A922',HN='#7A3FA8',VT='#0077A6',NA='#CF2E76',AT='#2F7F35',SO='#B3301E',VN='#E3CFA5',HM1='#FDEBC4',HN1='#E9DAF5',VT1='#CFE8F4',NA1='#FADCE8',AT1='#D5EBD2',SO1='#F8DAD3',VU='#EFE6D2',KEM='#FBF6EA',SAN='#1E4B53',X1='#56677A',X2='#8B5E34',X3='#1F7A78',X4='#5157B8';
const C1='CHƯƠNG 1 · Loại trí nhớ và củng cố',C2='CHƯƠNG 2 · Hạnh nhân và vỏ trước trán',C3='CHƯƠNG 3 · Ký ức sợ, tái củng cố, ký ức chói',C4='CHƯƠNG 4 · Căng thẳng, sang chấn và hiểu lầm';
// mảnh khảm: a trời, p cánh hoa, y nhụy, g lá, r sợ, s an toàn, m xám, q mảnh đã đổi, w trắng
const MK={a:'#BFE0EC',p:'#F2A3A0',y:'#FBE08A',g:'#A9CF9B',r:SO,s:AT,m:'#C3C8C9',q:'#33454A',w:W},HOA='apppa/apypa/apppa/aagaa/ggggg';
const kh=(x,y,d,s,g=5)=>s.split('/').forEach((q,j)=>[...q].forEach((c,i)=>{if(MK[c])R(x+i*(d+g),y+j*(d+g),d,d,MK[c],{r:d/8,w:d>50?4:3})}));
// tranh có khung: kh cộng nền vữa
const kg=(x,y,d,s,o={})=>{const q=s.split('/'),g=d>50?8:5,k=d>50?16:10;R(x,y,q[0].length*(d+g)-g+2*k,q.length*(d+g)-g+2*k,VU,Object.assign({r:8,w:5},o));kh(x+k,y+k,d,s,g)};
const tok=(x,y,k)=>{R(x-20,y-20,40,40,VU,{r:5,w:3,s:k?'#B9D3D1':I});[[0,0,'a'],[1,0,'p'],[0,1,'y'],[1,1,'g']].forEach(([i,j,c])=>R(x-15+i*16,y-15+j*16,14,14,MK[c],{r:2,s:0}))};
// ba người thợ: k 0 hải mã, 1 hạnh nhân, 2 vỏ trước trán; tâm x, chân y, cao s; o.t=0 không đồ nghề, o.m=-1 quay trái, o.g màu chân
const tho=(k,x,y,s,o={})=>{const u=s/100,m=o.m||1,g=o.g||I,w=Math.max(3,3*u),q=(a,b,c,d,f,p={})=>R(m>0?x+a*u:x-(a+c)*u,y+b*u,c*u,d*u,f,Object.assign({r:4*u,w},p)),l=(a,b,c,d,v)=>L(x+m*a*u,y+b*u,x+m*c*u,y+d*u,g,v*u);
l(-12,-16,-12,0,7);l(12,-16,12,0,7);if(o.t!==0)l(18,-38,40,-38,6);
if(k==1)E(x-34*u,y-94*u,68*u,82*u,HN,{w});else R(x-(k?33:27)*u,y-94*u,(k?66:54)*u,82*u,k?VT:HM,{r:(k?14:27)*u,w});
E(x-20*u,y-78*u,18*u,20*u,W,{w});E(x+2*u,y-78*u,18*u,20*u,W,{w});E(x+(m*3-14)*u,y-71*u,7*u,8*u,I,{s:0});E(x+(m*3+8)*u,y-71*u,7*u,8*u,I,{s:0});L(x-7*u,y-46*u,x+7*u,y-46*u,k?W:I,3*u);
if(o.t===0)return;
if(k==0){q(38,-52,22,22,MK.a);q(62,-52,22,22,MK.p);q(54,-46,14,10,HM,{r:2})}
if(k==1){l(56,-46,68,-80,5);q(38,-52,32,36,HN1);q(38,-42,32,14,W,{r:0})}
if(k==2){q(30,-42,68,8,VT,{r:2,s:g,w:Math.max(3,1.5*u)});q(39,-60,16,16,MK.a);q(59,-60,16,16,MK.p);q(79,-60,16,16,MK.y)}};
const chuot=(x,y,s,m=1)=>{const u=s/100,w=Math.max(3,3*u),e=(a,b,c,d,f,p)=>E(m>0?x+a*u:x-(a+c)*u,y+b*u,c*u,d*u,f,p||{w});L(x-m*26*u,y-12*u,x-m*56*u,y-30*u,I,4*u);e(-32,-44,62,44,'#C9C1B2');e(12,-50,38,32,'#C9C1B2');e(8,-66,24,24,'#F0D3CB');e(34,-41,6,7,I,{s:0})};
const nguoi=(x,y,s,c='#8FA8AC')=>{const u=s/100,w=Math.max(3,3*u);R(x-36*u,y-42*u,72*u,42*u,c,{r:18*u,w});E(x-24*u,y-94*u,48*u,54*u,'#F0CBA8',{w});E(x-12*u,y-73*u,6*u,8*u,I,{s:0});E(x+6*u,y-73*u,6*u,8*u,I,{s:0});L(x-6*u,y-54*u,x+6*u,y-54*u,I,3*u)};
// con dấu bằng chứng: k 0 ở động vật, 1 ở người, 2 suy luận hoặc ví dụ của người viết, 3 giả thuyết, tranh luận
const dau=(x,y,k,t)=>{R(x,y,t.length*15.5+84,48,['#E4D7BC',W,'#FFF1A0','#D3DCE0'][k],{r:24,w:4});T(x+58,y,t.length*15.5+22,48,t,24,I,{b:1});
if(k==0){E(x+14,y+8,14,14,'#F0D3CB',{w:3});E(x+34,y+8,14,14,'#F0D3CB',{w:3});E(x+18,y+14,26,26,'#C9C1B2',{w:3})}
if(k==1){R(x+16,y+25,32,15,'#8FA8AC',{r:7,w:3});E(x+22,y+7,20,21,'#F0CBA8',{w:3})}
if(k==2){E(x+15,y+8,32,32,W,{w:3});T(x+15,y+8,32,32,'?',24,I,{b:1,c:1})}
if(k==3){L(x+12,y+17,x+36,y+17,I,4,{a:1,z:12});L(x+50,y+32,x+26,y+32,I,4,{a:1,z:12})}};
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{const k=(z+4)*1.26*(o.l||1)+6;R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,k,a,z+4,c,{b:1,c:o.c});if(b)T(x+22,y+18+k,w-44,h-k-28,b,z,c,{t:1,c:o.c})};
const xx=(x,y,s,c=SO,w=12)=>{L(x,y,x+s,y+s,c,w);L(x+s,y,x,y+s,c,w)},ok=(x,y,s,c=AT,w=12)=>{PL([x,y+s*.5,x+s*.35,y+s*.85,x+s,y+s*.1],c,w);E(x+s*.35-w/2,y+s*.85-w/2,w,w,c,{s:0})};
const so=(x,y,n,f=I,c=W,d=60)=>{E(x,y,d,d,f,{w:4});T(x,y,d,d,''+n,d*.55,c,{b:1,c:1})};
const net=(x1,y1,x2,y2,c,w,o={})=>{const D=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.round(D/32)),a=(x2-x1)/n,b=(y2-y1)/n;for(let i=0;i<n;i++){const e=i==n-1;L(x1+a*i,y1+b*i,x1+a*(i+(e?1:.55)),y1+b*(i+(e?1:.55)),c,w,e?o:{})}};
