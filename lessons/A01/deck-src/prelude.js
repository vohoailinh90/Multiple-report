const ID='A01',N=41;
const DA='#B9A3E3',CO='#FF8A3D',GAY='#4FC08D',DAY='#58B4EA',FR='#8A2342',AD='#1F7A85',DD='#F6D3B3',GO='#C99A63',KE='#FFE3A6',X=['','#0E6A74','#3F6B1E','#9A4312','#4B3F9E','#9B2C63'],TC=['','Adler là ai','Bốn ý nền','Đặt cạnh Freud','Thứ tự sinh','Nhìn lại'];
let V=I,Y;
// doc: mái dốc từ (x1,y1) tới (x2,y2), đất c, cỏ e; Y(x) là cao độ mặt dốc
const doc=(x1,y1,x2,y2,c,e)=>{Y=x=>y1+(y2-y1)*(x-x1)/(x2-x1);const n=Math.hypot(x2-x1,y2-y1),a=(x2-x1)/n,b=(y2-y1)/n,g=(d,w,f)=>L(x1-b*d-a*300,y1+a*d-b*300,x2-b*d+a*300,y2+a*d+b*300,f,w);for(let k=0;k<6;k++)g(95+k*160,170,c);const m=Math.max(y1,y2)+60;if(m<1079)R(0,m,1920,1080-m,c,{s:0,r:0});g(14,28,e);g(0,6,V)};
// Z: đầu trang theo chương c (0 mục lục, 6 nguồn); h = tham số của doc
const Z=(n,bg,c,t,s,f,k,h)=>{P='PAGE';V=k?'#FFF1D6':I;if(h)doc(...h);S('PAGE',n,bg,c>5?'NGUỒN THAM KHẢO':c?'CHƯƠNG '+c+' · '+TC[c]:'MỤC LỤC',c>5?W:X[c]||I,t,s,f,{k,cx:c>5?I:W})};
// bo: ống có viền (tay, thân); k, j: số khớp cuối, khớp đầu bị che nên bỏ
const bo=(p,c,w,k=0,j=0)=>{for(let i=j;i<p.length/2-k;i++)E(p[2*i]-w/2-2,p[2*i+1]-w/2-2,w+4,w+4,c,{s:V,w:4});PL(p,V,w+8);PL(p,c,w)};
// dáng: hông, vai, đầu, chân sau, chân trước, tay sau, tay trước
const LEO=[0,-92,26,-168,46,-222,-14,-48,-50,2,40,-62,46,-14,50,-134,84,-152,44,-118,86,-120],VAP=[-10,-88,54,-128,108,-152,-54,-84,-92,-40,20,-46,-16,0,92,-92,126,-46,66,-78,106,-30],DUNG=[0,-96,0,-176,4,-232,-8,-48,-14,-4,10,-48,16,-4,-24,-140,-16,-100,24,-140,34,-104],CHI=[0,-96,-4,-176,-2,-234,-8,-48,-14,-4,10,-48,16,-4,-26,-140,-12,-104,34,-192,76,-236],CUI=[-10,-96,48,-146,94,-162,-10,-48,-22,-4,14,-48,10,-4,70,-104,98,-70,46,-94,72,-62],NGOI=[0,-60,4,-142,10,-198,48,-62,48,-4,58,-58,62,-4,26,-104,56,-96,30,-98,66,-88],MUNG=[0,-96,0,-176,2,-234,-8,-48,-14,-4,10,-48,16,-4,-36,-204,-50,-250,36,-204,52,-250];
// ng: người đứng tại (x,y), cao 260u; o.f=-1 quay trái, o.h tóc, o.m 'A' Adler 'F' Freud, o.b=1 miệng há, o.e mắt nhìn xuống (+) hay lên (-), o.n không vẽ chân
const ng=(x,y,u,z,c,o={})=>{const f=o.f||1,q=(...i)=>i.flatMap(j=>[x+z[2*j]*u*f,y+z[2*j+1]*u]),e=(a,b,w,h,k,s)=>E(hx+a*u*f-w*u/2,hy+b*u-h*u/2,w*u,h*u,k,{s:s?V:0,w:4}),tay=(a,b,j)=>{const p=q(1,a,b);bo(p,c,17*u,1,j);E(p[4]-11*u,p[5]-11*u,22*u,22*u,DD,{s:V,w:4})},ch=(a,b)=>{const p=q(0,a,b);const c=V==I?'#35495A':'#8198A8';E(p[2]-11*u,p[3]-11*u,22*u,22*u,c,{s:0});PL(p,c,22*u);E(p[4]-(f>0?12:24)*u,p[5]-9*u,36*u,20*u,'#241A1A',{s:V,w:3})},[hx,hy]=q(2),h=o.h||'#5B3526';
tay(7,8,1);if(!o.n){ch(3,4);ch(5,6)}bo(q(0,1),c,44*u);e(-6,-6,70,70,h,1);e(3,3,62,62,DD,1);if(o.m=='F')e(12,24,46,30,'#E9E3D8',1);
for(const a of [11,29]){if(o.m)e(a,-3+(o.e||0),18,18,W,1);e(a,-3+(o.e||0),8,10,I)}if(o.m=='A')e(20,13,30,9,'#4A3428');else if(!o.m)o.b==1?e(20,17,13,14,'#7A2B2B'):R(hx+(20*f-8)*u,hy+15*u,16*u,4*u,I,{s:0,r:2});tay(9,10)};
const co=(x,y,h,w=90,c=CO)=>{L(x,y,x,y-h,V,13);L(x,y,x,y-h,GO,6);R(x+w*.48,y-h+w*.08,w*.52,w*.46,c,{r:3,s:V,w:4});R(x,y-h,w*.55,w*.46,c,{r:3,s:V,w:4});E(x-8,y-h-14,16,16,GO,{s:V,w:4})};
const da=(x,y,w,h=w*.8,c=DA)=>{const t=y-h*.95;G(x-w/2,t,w,h,7,c,{s:V});PL([x-w*.1,t+h*.2,x+w*.08,t+h*.36,x+w*.02,t+h*.62],W,Math.max(3,w*.025))};
const gay=(a,b,c,d,w=11)=>{L(a,b,c,d,V,w+8);L(a,b,c,d,GAY,w);E(a-w*.8,b-w*.8,w*1.6,w*1.6,GAY,{s:V,w:4})};
// day: dây cong đi qua các điểm
const day=(p,o={})=>{const n=p.length/2,m=o.m||5,g=(i,k)=>p[2*Math.max(0,Math.min(n-1,i))+k],q=[];for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const t=j/m;for(const k of [0,1]){const a=g(i-1,k),b=g(i,k),c=g(i+1,k),d=g(i+2,k);q.push(b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d))))}}q.push(g(n-1,0),g(n-1,1));const w=o.w||10,l=q.length-4,z=(c,w)=>{for(let i=0;i<=l;i+=2){const a=q[i],b=q[i+1],d=q[i+2]-a,g=q[i+3]-b,e=w*.16/Math.hypot(d,g),h=i<l?e:0;L(a-d*e,b-g*e,a+d+d*h,b+g+g*h,c,w,{a:o.a&&i==l,z:o.z})}};if(!o.n)z(V,w+7);z(o.c||DAY,w)};
const loa=(x,y,w,h,t,z,a,b,c=W,k=I)=>{L(x+w/2,y+h/2,a,b,V,24);L(x+w/2,y+h/2,a,b,c,13);R(x,y,w,h,c,{r:24,s:V,w:4});T(x+16,y+8,w-32,h-16,t,z,k,{b:1,c:1})};
const tt=(x,y,w,a,b,h=80,c=V==I?I:W,o={})=>{const z=o.z||32,j=z*1.4;T(x,y,w,j,a,z,o.k||c,{b:1,c:o.c,r:o.r});T(x,y+j,w,h,b,28,c,{t:1,c:o.c,r:o.r})};
const so=(x,y,n)=>{E(x-28,y-28,56,56,KE,{s:V,w:4});T(x-28,y-28,56,56,''+n,30,I,{b:1,c:1})};
const kl=(x,y,r,a=1)=>{L(x+a*r*.7,y+r*.7,x+a*r*1.7,y+r*1.7,V,r*.36);E(x-r,y-r,2*r,2*r,'#E3F3F7',{s:V,w:r*.16})};
const tok=(x,y,k)=>{L(x-26,y+21,x+26,y+7,k?W:I,5);co(x+6,y+12,32,30)};
