const ID='J01',N=37;
const FR='#8A2342',JU='#2F5AA8',YT='#F5BD3D',QH='#F58A78',TO='#62C7A3',RI='#B79BEA',GI='#FFF3D6',DO='#D7263D',SG='#6FB1D6',DD='#F6D3B3',GO='#C99A63',X=['','#2F5AA8','#A8324A','#6A45A8','#8A5A00','#1D6E5A'],TC=['','Trước cây cầu','Dựng rồi nứt','Hướng đi riêng','Đọc nguồn và đặt câu hỏi','Khoa học và nhìn lại'];
let V=I;
// Z: đầu trang theo chương c (0 mục lục, 6 nguồn); k=1 nền tối. V: màu viền theo nền
const Z=(n,bg,c,t,s,f,k)=>{V=k?GI:I;S('PAGE',n,bg,c>5?'NGUỒN THAM KHẢO':c?'CHƯƠNG '+c+' · '+TC[c]:'MỤC LỤC',c>5?W:X[c]||I,t,s,f,{k,cx:c>5?I:W})};
// thu: lá thư; s: màu dấu sáp (0 là không có). cau: cầu thư từ x1 tới x2, vồng h, n lá, khuyết g lá ở giữa
const thu=(x,y,w,s=DO,c=GI,h=w*.62)=>{const k=w>150?5:3;R(x,y,w,h,c,{r:4,w:k});PL([x+k,y+k,x+w/2,y+h*.52,x+w-k,y+k],I,k);if(s)E(x+w*.42,y+h*.4,w*.16,w*.16,s,{w:k-1})};
const cau=(x1,x2,y,h,n,g=0,s)=>{const w=(x2-x1)/n;for(let i=0;i<n;i++)if(Math.abs(i-(n-1)/2)>=g/2)thu(x1+i*w+2,y-h*Math.sin(Math.PI*(i+.5)/n),w-4,s)};
// vet: vết nứt dọc từ y1 tới y2
const vet=(x,y1,y2,w=9,q=16)=>{const p=[];for(let i=0;i<=4;i++)p.push(x+(i%2?q:-q),y1+(y2-y1)*i/4);PL(p,DO,w)};
// vie, zur: phố Vienna và Zurich, chân ở (x,y), cỡ u
const vie=(x,y,u)=>{L(x,y-190*u,x,y-250*u,V,6);E(x-60*u,y-200*u,120*u,120*u,'#C75C6E',{s:V});R(x-80*u,y-130*u,160*u,130*u,FR,{r:0,s:V});for(const a of [-50,-12,26])R(x+a*u,y-90*u,24*u,46*u,YT,{r:3,s:0})};
const zur=(x,y,u)=>{for(const a of [-70,14]){G(x+a*u-10*u,y-270*u,76*u,130*u,3,'#8FB4EE',{s:V});R(x+a*u,y-180*u,56*u,180*u,JU,{r:0,s:V});R(x+a*u+18*u,y-140*u,20*u,40*u,YT,{r:3,s:0})}R(x-30*u,y-80*u,60*u,80*u,JU,{r:0,s:V})};
// dáng: hông, vai, đầu, chân sau, chân trước, tay sau, tay trước
const dg=(...a)=>[0,-96,0,-176,4,-232,-8,-48,-14,-4,10,-48,16,-4,...a];
const DUNG=dg(-24,-140,-16,-100,24,-140,34,-104);
const CHI=dg(-26,-140,-12,-104,34,-184,80,-206);
const CAM=dg(22,-134,64,-130,34,-128,78,-124);
const DI=[0,-96,8,-174,14,-230,-20,-50,-48,-4,20,-52,36,-4,-20,-138,-36,-102,34,-138,58,-114];
const NGOI=[0,-60,4,-142,10,-198,48,-62,48,-4,58,-58,62,-4,26,-104,56,-96,30,-98,66,-88];
// mat: đầu tại (x,y); m 'F' Freud, 'J' Jung; f=-1 quay trái
const mat=(x,y,u,f=1,m,h)=>{const e=(a,b,w,h,k,s,q=4)=>E(x+a*u*f-w*u/2,y+b*u-h*u/2,w*u,h*u,k,{s:s?V:0,w:q});e(-6,-6,70,70,h||(m=='F'?'#D9D3C8':'#6B4429'),1);e(3,3,62,62,DD,1);if(m=='F')e(12,24,46,30,'#E9E3D8',1);for(const a of [11,29]){if(m)E(x+a*u*f-9*u,y-12*u,18*u,18*u,W,{w:Math.max(2,3*u)});e(a,-3,8,10,I)}if(m=='J')e(20,14,26,7,'#6B4429');else if(!m)R(x+(20*f-8)*u,y+15*u,16*u,4*u,I,{s:0,r:2})};
// ng: người đứng tại (x,y), cao 260u, dáng z, áo c
const ng=(x,y,u,z,c,m,f=1,h)=>{const q=(...i)=>i.flatMap(j=>[x+z[2*j]*u*f,y+z[2*j+1]*u]),b=(p,w,c,r)=>{PL(p,V,w*u+8);for(let i=r;i<p.length;i+=2)E(p[i]-w*u/2,p[i+1]-w*u/2,w*u,w*u,c,{s:0});PL(p,c,w*u)},t=(i,j)=>{const p=q(1,i,j);b(p,17,c,2);E(p[4]-11*u,p[5]-11*u,22*u,22*u,DD,{s:V,w:4})},l=(i,j)=>{const p=q(0,i,j);PL(p,V==I?'#3B4056':'#8A93B0',22*u);E(p[4]-(f>0?12:24)*u,p[5]-9*u,36*u,20*u,'#241A1A',{s:V,w:3})};
t(7,8);l(3,4);l(5,6);const p=q(0,1);E(p[0]-22*u-4,p[1]-22*u-4,44*u+8,44*u+8,c,{s:V,w:4});E(p[2]-22*u-4,p[3]-22*u-4,44*u+8,44*u+8,c,{s:V,w:4});L(...p,V,44*u+8);L(...p,c,44*u);mat(...q(2),u,f,m,h);t(9,10)};
const loa=(x,y,w,h,t,z,a,b,c=W)=>{L(x+w/2,y+h/2,a,b,V,24);L(x+w/2,y+h/2,a,b,c,13);R(x,y,w,h,c,{r:24,s:V,w:4});T(x+16,y+8,w-32,h-16,t,z,I,{b:1,c:1})};
// tt: đầu mục đậm a và chữ thường b; o.c giữa, o.r phải, o.z cỡ, o.k màu đầu mục
const tt=(x,y,w,a,b,h=80,o={})=>{const c=V==I?I:W,z=o.z||32,j=z*1.35;T(x,y,w,j,a,z,o.k||c,{b:1,c:o.c,r:o.r});T(x,y+j,w,h,b,28,c,{t:1,c:o.c,r:o.r})};
const so=(x,y,n,c=YT)=>{E(x-28,y-28,56,56,c,{s:V,w:4});T(x-28,y-28,56,56,''+n,30,I,{b:1,c:1})};
// tok: cầu nhỏ ở chân trang: xếp dần tới trang 9, nứt từ trang 10, chấm tím đi tiếp từ trang 15
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1;for(let i=0;i<Math.min(8,n-1);i++)R(98+i*36,y-6-14*Math.sin(Math.PI*(i+.5)/8)+(n>9&&(i==3||i==4)?18:0),32,20,GI,{r:3,w:3});if(n>9)vet(242,964,1000,4,5);if(n>14)E(388+(n-15)*5,y,22,22,RI,{w:3,s:k?W:I})};
