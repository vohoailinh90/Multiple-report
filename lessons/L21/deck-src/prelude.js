const ID='L21',N=47,TE='#0B7A6F',BL='#1F5FC4',OR='#F58A2B',RD='#C4244F',PU='#6B45C6',Y='#FFD44D',SL='#46606A',GR='#D3DDDB',LT='#7FD6C8',LO='#FFC98A',LB='#A9C6F7',PK='#F7B3C4',LV='#CDBDF5',B1='#FDEBD5',B2='#E0EAFC',B3='#ECE6FA',B4='#F5F2EA';
const H1='CHƯƠNG 1 · Bức tranh chung và ổ đĩa cơ',H2='CHƯƠNG 2 · SSD',H3='CHƯƠNG 3 · Lưu trữ khác, RAM, HBM và CXL',H4='CHƯƠNG 4 · So sánh và ghi nhớ';
const fol=(x,y,w,c=Y,o={})=>{const q=o.w||5;R(x,y,w*.45,w*.3,c,{w:q,r:w*.08,s:o.s,d:o.d});R(x,y+w*.13,w,w*.6,c,{w:q,r:w*.07,s:o.s,d:o.d})};
const tok=(x,y,k)=>fol(x-27,y-20,54,Y,{w:4});
const desk=(x,y,w,h,c=TE)=>{R(x+w*.08,y+20,26,h-20,c);R(x+w*.92-26,y+20,26,h-20,c);R(x,y,w,38,c,{r:10})};
const cab=(x,y,w,h,n,c=BL)=>{R(x,y,w,h,c,{r:12});const g=14,d=(h-g*(n+1))/n;for(let i=0;i<n;i++){const v=y+g+i*(d+g);R(x+g,v,w-2*g,d,LB,{w:4,r:8});R(x+w/2-24,v+d/2-6,48,12,I,{s:0,r:6})}};
const tri=(x,y,w,h,c,o)=>G(x+w/2-w/1.732,y,w/.866,h/.75,3,c,o);// Moda vẽ tam giác nội tiếp: bù để đầy khung
const wh=(x,y,w,h,c=OR)=>{tri(x-24,y,w+48,h*.36,c);R(x,y+h*.34,w,h*.66,c,{r:6})};
const tow=(x,y,w,h,n,c=RD)=>{const d=h/n;for(let i=0;i<n;i++){R(x,y+i*d,w,d,c,{r:6});R(x+w*.14,y+i*d+d*.32,w*.72,d*.36,PK,{s:0,r:4})}};
const cpu=(x,y,s,c=W)=>{for(let i=1;i<4;i++){R(x-16,y+s*i/4-7,s+32,14,'#8FA3A6',{s:0,r:4});R(x+s*i/4-7,y-16,14,s+32,'#8FA3A6',{s:0,r:4})}R(x,y,s,s,c,{r:s*.12});const e=s*.11;E(x+s*.27,y+s*.3,e,e*1.4,I,{s:0});E(x+s*.62,y+s*.3,e,e*1.4,I,{s:0});PL([x+s*.3,y+s*.64,x+s*.42,y+s*.74,x+s*.58,y+s*.74,x+s*.7,y+s*.64],I,6)};
const plat=(x,y,r,c='#B9C6C8')=>{E(x-r,y-r,2*r,2*r,c);E(x-r*.68,y-r*.68,r*1.36,r*1.36,c,{w:3,s:'#6E8488'});E(x-r*.24,y-r*.24,r*.48,r*.48,W);E(x-r*.07,y-r*.07,r*.14,r*.14,I,{s:0})};
const num=(x,y,n,c=Y,q=I)=>{E(x,y,56,56,c);T(x,y,56,56,''+n,30,q,{b:1,c:1})};
const cr=(x,y,w,t,k)=>T(x,y,w,30,t,22,k?'#B9D3D1':'#3E565A');
const X=(x,y,s=20,c=RD,w=9)=>{L(x-s,y-s,x+s,y+s,c,w);L(x-s,y+s,x+s,y-s,c,w)};
const pl=(x,y,w,h,f,t,z=32,c=W)=>{R(x,y,w,h,f,{r:h/2});T(x,y,w,h,t,z,c,{b:1,c:1})};
