const ID='L08',N=40,CH=['Vỏ não và cách chia thùy','Thùy thái dương, đỉnh và chẩm','Phối hợp, hiểu lầm và ghi nhớ'];
// thùy: trán, đỉnh, chẩm, thái dương; vỏ não nói chung VO; chỉ khâu U
const TR='#CFC4DE',DI='#55C7A5',CM='#FF8F70',TD='#FFC445',CL=[TR,DI,CM,TD],VO='#A892E8',KE='#FBF3E4',DA='#34203F',NH='#8A2C62',X='#E4DCCF',RE='#C9252D';
let F=I,U=NH,dk=0;const DK=d=>{dk=d;F=d?W:I;U=d?'#FF9EC4':NH},Z=(n,k,d,t,s,f)=>{DK(d);S('PAGE',n,d?DA:KE,`CHƯƠNG ${k} · ${CH[k-1]}`,NH,t,s,f&&'Nguồn: '+f,{k:d})};
const TB=(x,y,w,h,t,z=32,c=F)=>T(x,y,w,h,t,z,c,{b:1,c:1}),TL=(x,y,w,h,t,z=32,c=F)=>T(x,y,w,h,t,z,c,{b:1});
// mảnh vải có đường may
const MA=(x,y,w,h,c,t,z=32,o={})=>{R(x,y,w,h,c,o);if(!o.n&&(h>=230||o.m))R(x+11,y+11,w-22,h-22,c,{d:1,w:2.5,r:12});if(t)TB(x+22,y+14,w-44,h-28,t,z,o.k||I)};
// tấm chăn hình não nhìn từ bên trái: l = thùy sáng màu, t = chữ
const BX=[[0,6,42,40],[42,0,34,35],[76,9,24,38],[25,35,51,25]];
const NA=(x,y,w,l='0123',t=[],z=32)=>{const u=w/100;BX.forEach((b,i)=>MA(x+b[0]*u,y+b[1]*u,b[2]*u,b[3]*u,l.includes(i)?CL[i]:dk?'#6A5877':X,t[i],z,{k:l.includes(i)?I:F,n:w<700,m:1,w:w<200?3:5,r:Math.min(30,4*u)}));return(a,b)=>[x+a*u,y+b*u]};
const tok=(x,y,k)=>BX.forEach((b,i)=>i&&R(x-45+b[0]*.75,y-24+b[1]*.75,b[2]*.75,b[3]*.75,CL[i],{s:k?W:I,w:2,r:4}));
// mũi tên có đầu chạm đúng (c,d); o.b: hai đầu
const Y=(a,b,c,d,k=U,w=11,o={})=>{const z=o.z||34,q=z/2/Math.hypot(c-a,d-b),e=(c-a)*q,f=(d-b)*q,m=o.b?1:0;L(a+e*m,b+f*m,c-e,d-f,k,w,{a:1,b:m,z,d:o.d})};
const N1=(x,y,t,d=64)=>{E(x-d/2,y-d/2,d,d,NH,{s:F,w:4});TB(x-d/2,y-d/2,d,d,''+t,d*.52,W)};
const XX=(x,y,s=26)=>{E(x-s*1.5,y-s*1.5,s*3,s*3,W,{s:RE,w:6});TB(x-s*1.5,y-s*1.95,s*3,s*3.6,'×',s*2.6,RE)};
const MT=(x,y,s=1)=>{E(x-70*s,y-42*s,140*s,84*s,W);E(x-30*s,y-30*s,60*s,60*s,CM);E(x-12*s,y-12*s,24*s,24*s,I)};
const TA=(x,y,s=1)=>{E(x-42*s,y-58*s,84*s,116*s,W);E(x-20*s,y-34*s,44*s,56*s,X)};
const MG=(x,y,s,c=W)=>{E(x-s/2,y-s/2,s,s,c,{w:4});for(const m of [-1,1])E(x+m*s*.2-s*.06,y-s*.14,s*.12,s*.12,I,{s:0});L(x-s*.16,y+s*.2,x+s*.16,y+s*.2,I,4)};
// thẻ mảnh vải của một thùy: r = [nhãn, chữ]
const HS=(l,r,b,e)=>{const c=CL[l];NA(96,236,560,''+l);MA(96,610,560,330,c);R(146,642,120,120,KE,{d:1});R(196,662,120,120,c,{a:14,w:4});TL(340,630,300,130,'Khi tổn thương',38,I);T(136,782,480,146,b,30,I,{b:1,c:1});
r.forEach(([a,t],i)=>{const y=236+i*136;MA(700,y,250,120,c,a,30);T(974,y+6,830,108,t,31,I)});XX(738,848,24);R(794,780,1030,160,W,{s:RE});T(820,788,985,144,e,31,I,{b:1})};
