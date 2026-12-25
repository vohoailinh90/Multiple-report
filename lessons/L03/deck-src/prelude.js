const ID='L03',N=57;
// tám chất, tám màu cố định: glutamate, GABA, dopamine, serotonin, noradrenaline, acetylcholine, opioid, oxytocin [đậm, chữ, nền sáng, nền tối]
const CC=['#C7332B','#1F5FBF','#F7B924','#0B7F62','#7440BC','#55C8E8','#FF94C4','#F58B3C'],TC=[W,W,I,W,W,I,I,I],TI=['#FBE6E1','#E1ECFB','#FFF3CF','#DDF2E9','#ECE4F8','#DFF4FA','#FFE6F1','#FFE9D8'],DK=['#45150F','#11264D','#3D2E05','#06352A','#2C1650','#0C3644','#4A1230','#4A2408'],KE='#F6F1E6',DA='#14313A',GR='#D8DDD9';
const TN=['GLUTAMATE','GABA','DOPAMINE','SEROTONIN','NORADRENALINE','ACETYLCHOLINE','OPIOID','OXYTOCIN'],CH=['Nền tảng và thẻ hồ sơ','Glutamate và GABA','Bốn chất dẫn truyền','Endorphin, oxytocin và vasopressin','Bản đồ và thuốc','Hiểu lầm và ghi nhớ'];
// tam giác đúng khung; đường gấp khúc và cung tròn không hở góc
const GG=(x,y,w,h,f,o={})=>{const U=h/.75,V=w/.866,s=(U-h)/2,a=(o.a||0)*Math.PI/180;G(x+w/2-s*Math.sin(a)-V/2,y+h/2+s*Math.cos(a)-U/2,V,U,3,f,o)};
const PP=(p,c,w,o={})=>{const n=p.length/2-1,a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const d=a(i),e=x(i),f=x(i+1);L(p[2*i]-e*Math.cos(d),p[2*i+1]-e*Math.sin(d),p[2*i+2]+f*Math.cos(d),p[2*i+3]+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o)=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/15)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
const Z=(n,k,bg,t,s,f)=>{const d=bg==DA||DK.includes(bg);S('PAGE',n,bg,`CHƯƠNG ${k} · ${CH[k-1]}`,d?W:I,t,s,f,{k:d,cx:d?I:W})};
// cần gạt: tâm x, đỉnh y, dài h, màu f, mức v 0-1, màu rãnh s, cỡ u
const fa=(x,y,h,f,v,s=I,u=1)=>{const k=y+h*(1-v);R(x-6*u,y,12*u,h,s,{s:0,r:6});R(x-36*u,k-20*u,72*u,40*u,f,{s,r:8,w:4});L(x-22*u,k,x+22*u,k,f==I?W:I,4)};
const tok=(x,y,k)=>{R(x-13,y+2,26,40,k?'#FFF3CF':W,{r:6,w:4,s:k?W:I});L(x,y+9,x,y+35,I,4)};
const X=(x,y,s,c=I,w=14)=>{L(x,y,x+s,y+s,c,w);L(x+s,y,x,y+s,c,w)};
const mat=(x,y,s,m,f=W)=>{E(x,y,s,s,f);E(x+s*.28,y+s*.32,s*.1,s*.13,I,{s:0});E(x+s*.62,y+s*.32,s*.1,s*.13,I,{s:0});AA(x+s/2,y+s*(m?.5:.92),s*.26,m?25:205,m?155:335,I,s*.06)};
// thẻ chữ: tiêu đề a, thân b
const Q=(x,y,w,h,a,b,f=W,c=I,z=30,o={})=>{R(x,y,w,h,f,Object.assign({r:16,w:4},o));T(x+20,y+12,w-36,z+14,a,z+2,c,{b:1});T(x+20,y+z+32,w-36,h-z-40,b,z,c,{t:1})};
// đầu dải kênh của tám thẻ hồ sơ
const the=(i,b,s=I)=>{R(96,226,360,704,CC[i],{s});B(120,250,220,48,I,`THẺ HỒ SƠ ${i+1}/8`,24,W,{s:0,r:24,x:{}});T(112,316,330,60,TN[i],TN[i].length>9?32:44,TC[i],{b:1});T(112,384,328,220,b,28,TC[i],{t:1});for(let j=0;j<3;j++)fa(166+j*110,650,240,j==1?W:CC[i],[.3,.65,.45][j])};
// não nhìn nghiêng, mặt quay trái, rộng w; trả về hàm đổi toạ độ phần trăm
const nao=(x,y,w,f,s=I)=>{const u=w/100,o={s,w:5};E(x+60*u,y+45*u,36*u,28*u,f,o);R(x+49*u,y+48*u,12*u,38*u,f,{s,w:5,r:4*u});E(x,y,100*u,64*u,f,o);PP([54,1,51,8,54,14,51,22].map((v,i)=>i%2?y+v*u:x+v*u),s,4);return(a,b)=>[x+a*u,y+b*u]};
const no=(q,a,b,d,f)=>{const [x,y]=q(a,b);E(x-d/2,y-d/2,d,d,f)},na=(q,a,b,c,d,f,w)=>L(...q(a,b),...q(c,d),f,w,{a:1,z:w*3});
// mũi tên viền trắng, đọc được trên ảnh
const mt=(a,b,c,d)=>{L(a,b,c,d,W,18);L(a,b,c,d,I,8,{a:1,z:30})};
