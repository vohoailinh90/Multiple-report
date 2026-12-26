const ID='L12',N=46;
// GG, PP, AA, net: bù đa giác Moda, nối kín khúc gãy, nét đứt bằng đoạn rời (chép từ L11)
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
const net=(x1,y1,x2,y2,c,w,o={})=>{const D=Math.hypot(x2-x1,y2-y1),n=Math.max(2,Math.round(D/32)),a=(x2-x1)/n,b=(y2-y1)/n;for(let i=0;i<n;i++){const e=i==n-1;L(x1+a*i,y1+b*i,x1+a*(i+(e?1:.55)),y1+b*(i+(e?1:.55)),c,w,e?o:{})}};
// màu cố định: hải mã, hạnh nhân, vỏ trước trán, noradrenaline, GABA, serotonin; đuôi 1 là bản nhạt
const HM='#F2A922',HN='#7A3FA8',VT='#0077A6',NA='#CF2E76',AT='#2F7F35',ST='#C9551B',HM1='#FDEBC4',HN1='#E9DAF5',VT1='#CFE8F4',NA1='#FADCE8',AT1='#D5EBD2',ST1='#FBE0D0',NEN='#E9F3F7',DEM='#15364A',SAN='#24546E',MAY='#C9DEE8',NG='#FFD45E',DAT='#A9CDB0',X1='#56677A',X2='#8B5E34',X3='#1F7A78',X4='#5157B8';
const C1='CHƯƠNG 1 · Rối loạn tâm lý ở mức cơ chế',C2='CHƯƠNG 2 · Trầm cảm và lưỡng cực',C3='CHƯƠNG 3 · Lo âu và PTSD',C4='CHƯƠNG 4 · Điều trị, hiểu lầm và lưu ý';
// mây (tâm x, đáy y, rộng 1,3s), nắng (tâm, bán kính)
const may=(x,y,s,f=W)=>{const u=s/100;[[-46,-62,56],[-20,-88,76],[24,-58,48]].forEach(([a,b,d])=>E(x+a*u,y+b*u,d*u,d*u,f,{s:0}));R(x-64*u,y-36*u,140*u,36*u,f,{s:0,r:18*u})};
const nang=(x,y,r)=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;L(x+r*1.3*Math.cos(a),y+r*1.3*Math.sin(a),x+r*1.62*Math.cos(a),y+r*1.62*Math.sin(a),NG,r/6)}E(x-r,y-r,2*r,2*r,NG,{s:0})};
const tok=(x,y,k)=>{E(x-2,y-22,28,28,'#F5B93A',{s:0});E(x-6,y-14,26,26,k?W:X1,{s:0});R(x-24,y+3,48,16,k?W:X1,{s:0,r:8})};
// chuông gió: tâm x, đỉnh y, cao s; k=1 đang kêu
const chg=(x,y,s,k,g=I)=>{const u=s/100;E(x-26*u,y,52*u,60*u,NG,{w:4,s:g});R(x-26*u,y+30*u,52*u,40*u,NG,{r:3,w:4,s:g});L(x-38*u,y+72*u,x+38*u,y+72*u,g,7*u);E(x-9*u,y+78*u,18*u,18*u,g,{s:0});if(k)[-1,1].forEach(m=>{L(x+m*46*u,y+30*u,x+m*62*u,y+20*u,NG,6*u);L(x+m*50*u,y+52*u,x+m*68*u,y+52*u,NG,6*u)})};
// ba người trực đài: k 0 hải mã (sổ), 1 hạnh nhân (chuông), 2 vỏ trước trán (cần chỉnh); tâm x, chân y, cao s; o.t=1 có đồ nghề, o.g màu viền
const nv=(k,x,y,s,o={})=>{const u=s/100,g=o.g||I,w=Math.max(3,3*u);L(x-12*u,y-16*u,x-12*u,y-2,g,7*u);L(x+12*u,y-16*u,x+12*u,y-2,g,7*u);
if(k==1)E(x-34*u,y-96*u,68*u,84*u,HN,{w,s:g});else R(x-(k?33:27)*u,y-96*u,(k?66:54)*u,84*u,k?VT:HM,{r:(k?14:27)*u,w,s:g});
[-20,2].forEach(a=>{E(x+a*u,y-78*u,18*u,20*u,W,{s:0});E(x+(a+6)*u,y-71*u,8*u,9*u,I,{s:0})});if(s>149)L(x-7*u,y-44*u,x+7*u,y-44*u,k?W:I,3*u);
if(!o.t)return;
if(k==0){R(x+34*u,y-62*u,36*u,46*u,W,{r:3*u,w,s:g});[0,1,2].forEach(i=>L(x+41*u,y-(50-i*11)*u,x+63*u,y-(50-i*11)*u,HM,3*u))}
if(k==1)chg(x+(o.t>1?69:58)*u,y-82*u,46*u,o.t>1,g);
if(k==2){R(x+40*u,y-52*u,50*u,36*u,VT1,{r:5*u,w,s:g});L(x+65*u,y-36*u,x+74*u,y-68*u,g,5*u);E(x+67*u,y-78*u,14*u,14*u,W,{w,s:g})}};
const nguoi=(x,y,s,c='#8FA8AC')=>{const u=s/100,w=Math.max(3,3*u);R(x-36*u,y-42*u,72*u,42*u,c,{r:18*u,w});E(x-24*u,y-94*u,48*u,54*u,'#F0CBA8',{w});E(x-12*u,y-73*u,6*u,8*u,I,{s:0});E(x+6*u,y-73*u,6*u,8*u,I,{s:0});if(s>149)L(x-6*u,y-54*u,x+6*u,y-54*u,I,3*u)};
// nhóm người: n người, d cách nhau, c cột
const nhom=(x,y,s,n,c,d,k=n)=>{for(let i=0;i<n;i++){const a=x+i%k*d,b=y+(i/k|0)*s*1.15,u=s/100;R(a,b+u*46,u*66,u*52,c,{r:u*22,w:3});E(a+u*12,b,u*42,u*48,'#F0CBA8',{w:3})}};
const chuot=(x,y,s,m=1)=>{const u=s/100,w=Math.max(3,3*u),e=(a,b,c,d,f,p)=>E(m>0?x+a*u:x-(a+c)*u,y+b*u,c*u,d*u,f,p||{w});L(x-m*26*u,y-12*u,x-m*56*u,y-30*u,I,4*u);e(-32,-44,62,44,'#C9C1B2');e(12,-50,38,32,'#C9C1B2');e(8,-66,24,24,'#F0D3CB');e(34,-41,6,7,I,{s:0})};
// cột đo: tâm x, đáy y, cao h, mức v 0-1, màu c
const nk=(x,y,h,v,c,g=I)=>{R(x-19,y-h,38,h-20,W,{r:19,w:4,s:g});R(x-9,y-40-(h-70)*v,18,(h-70)*v+20,c,{r:4,s:0});E(x-32,y-64,64,64,c,{w:4,s:g})};
// nhà: tâm x, đáy y, rộng s; đài quan sát: tâm x, đáy y, cao s
const nha=(x,y,s,f=W,m=ST)=>{R(x-s*.4,y-s*.6,s*.8,s*.6,f,{r:0});GG(x-s*.56,y-s,s*1.12,s*.44,3,m);R(x-s*.1,y-s*.32,s*.2,s*.32,I,{r:0,s:0})};
const dai=(x,y,s,g=I)=>{const u=s/100;L(x,y-70*u,x,y-104*u,g,3*u);L(x-14*u,y-100*u,x+14*u,y-100*u,g,2.5*u);E(x-20*u,y-105*u,10*u,10*u,ST,{w:3,s:g});E(x+10*u,y-105*u,10*u,10*u,NG,{w:3,s:g});E(x-30*u,y-84*u,60*u,60*u,MAY,{s:g});R(x-36*u,y-54*u,72*u,54*u,W,{r:3*u,s:g});R(x-42*u,y-58*u,84*u,9*u,VT,{r:3*u,w:4,s:g});R(x-9*u,y-28*u,18*u,28*u,I,{r:0,s:0});[-27,15].forEach(a=>R(x+a*u,y-40*u,12*u,14*u,NG,{r:2,w:3,s:g}))};
// tem mức chắc chắn (góc vuông): 0 giáo khoa, 1 giả thuyết, tranh luận, 2 suy luận; nhãn cách đo (bo tròn): 3 nhóm, 4 động vật, 5 so sánh
const TM=['GIÁO KHOA','GIẢ THUYẾT','SUY LUẬN CỦA NGƯỜI VIẾT','ĐO Ở NHÓM','Ở ĐỘNG VẬT','SO SÁNH'];
const tem=(x,y,k,t=TM[k])=>{R(x,y,t.length*16+80,48,[AT1,'#D3DCE0','#FFF1A0',W,'#E4D7BC',W][k],{r:k<3?3:24,w:4});T(x+56,y,t.length*16+20,48,t,24,I,{b:1});
if(k==0){R(x+13,y+12,15,24,W,{r:1,w:3});R(x+28,y+12,15,24,W,{r:1,w:3})}
if(k==1){L(x+12,y+17,x+34,y+17,I,4,{a:1,z:11});L(x+46,y+32,x+24,y+32,I,4,{a:1,z:11})}
if(k==2)T(x+12,y+3,34,42,'?',30,I,{b:1,c:1});
if(k==3)nhom(x+13,y+11,26,2,'#8FA8AC',17);
if(k==4){E(x+13,y+8,14,14,'#F0D3CB',{w:3});E(x+31,y+8,14,14,'#F0D3CB',{w:3});E(x+16,y+14,26,26,'#C9C1B2',{w:3})}
if(k==5){E(x+28,y+9,20,20,'#F5B93A',{s:0});E(x+16,y+16,20,20,X1,{s:0});R(x+13,y+26,34,13,X1,{s:0,r:6})}};
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{const k=(z+4)*1.26*(o.l||1)+6;R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,k,a,z+4,c,{b:1,c:o.c});if(b)T(x+22,y+18+k,w-44,h-k-28,b,z,c,{t:1,c:o.c})};
const xx=(x,y,s,c='#B3301E',w=12)=>{L(x,y,x+s,y+s,c,w);L(x+s,y,x,y+s,c,w)};
const so=(x,y,n,f=I,c=W,d=60)=>{E(x,y,d,d,f,{w:4});T(x,y,d,d,''+n,d*.55,c,{b:1,c:1})};
// phiếu quan trắc: tờ trắng x 560-1824, năm hàng [nhãn, chữ, tem], c màu nhãn
const phieu=(c,q)=>{R(560,236,1264,706,W,{r:10});R(1092,216,200,44,NG,{r:10});q.forEach(([a,b,k],i)=>{const y=262+i*134;if(i)L(590,y,1794,y,MAY,4);T(590,y+(k==null?8:12),296,k==null?118:52,a,29,c,{b:1});if(k!=null)tem(590,y+68,k);T(900,y+8,890,118,b,29)})};
