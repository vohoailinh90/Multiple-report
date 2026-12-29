const ID='F06',N=29;
const GI='#FF9E7A',CH='#8FA8F0',LO='#FFD24D',NE='#FBF3E4',DE='#33203F',DK='#4E3560',DO='#B8243A',DA='#F3CDA9',TO='#2B1B22',CA='#FFD24D',GO='#B9794A',MO='#8FD0A8',XA='#D3CEDD',TI='#E3C7F0';
const X=['','#A8431E','#3A4FA8','#7A5200','#2B6B45','#6B6480','#7A3F95'],TC=['','Đẩy','Giữ','Gõ','Nhớ và quên','Đứng vững tới đâu','Nhìn lại'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const Q=(n,c,k,t,f,s)=>S('PAGE',n,k?DE:NE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
const tay=(x,y,u,f,s,o)=>{const p=s*40,g=s<0?o.l:o.r,q=g||[s*72,-124],c=x+q[0]*u,e=y+q[1]*u;L(x+p*u,y-222*u,c,e,I,34*u);L(x+p*u,y-222*u,c,e,f,24*u);E(c-17*u,e-17*u,34*u,34*u,DA,{w:5*u})};
// người cao 370u: k tóc (1 dài,3 búi,4 hói), m (0 ngang,1 há,2 cười,3 buồn), g hướng nhìn, l r tay, h màu tóc
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-38,4].forEach(p=>{r(p,-120,34,112,'#8A86A0',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,148,f,34);[-1,1].forEach(s=>tay(x,y,u,f,s,o));
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);if(o.V){r(-50,-372,100,44,'#C9D5FB',18);r(-62+g,-336,124,16,'#C9D5FB',8)}
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.m==1)e(-10+g,-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?-288:-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{const q=c=>c==I?0:14/Math.hypot(a-m,b-n);go=(c,g)=>[-16,-5,5,16].forEach(j=>L(m+j,n,a+(m-a)*q(c),b+(n-b)*q(c),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
const phu=mk('#5B8DEF',{}),lan=mk('#5DBB8A',{k:1}),binh=mk('#F2EFE6',{h:'#8A8590'}),canh=mk('#8FA8F0',{V:1}),vo=mk('#F27BA5',{k:3}),thao=mk('#A98BD0',{k:1});
// vị khách phiền: tâm x,y cao s; o.r tay giơ, o.d hóa trang, m 1 há 0 mếu 2 cười
const KH=(x,y,s,o={})=>{const f=o.f||'#E4572E';[-1,1].forEach(k=>{const e=o.r?[x+k*s*.62,y-s*.42]:[x+k*s*.6,y+s*.2];L(x+k*s*.34,y,...e,I,s*.17);L(x+k*s*.34,y,...e,f,s*.1);L(x+k*s*.17,y+s*.44,x+k*s*.17,y+s*.62,'#B33F1E',s*.13)});R(x-s*.42,y-s*.5,s*.84,s,f,{r:s*.38});
[-1,1].forEach(k=>{E(x+k*s*.17-s*.11,y-s*.24,s*.22,s*.22,W,{w:4});E(x+k*s*.15-s*.045,y-s*.17,s*.09,s*.09,I,{s:0});if(!o.d&&o.m!=2)L(x+k*s*.29,y-s*.36,x+k*s*.08,y-s*.26,I,s*.05)});if(o.m==1)E(x-s*.12,y+s*.08,s*.24,s*.22,'#5A1A12',{w:4});else if(o.m)A(x,y+s*.1,s*.16,25,155,I,s*.05);else A(x,y+s*.3,s*.14,205,335,I,s*.05);
if(o.d){[-1,1].forEach(k=>E(x+k*s*.17-s*.15,y-s*.28,s*.3,s*.3,'#BDF0FF',{w:5,op:.6}));R(x-s*.5,y-s*.62,s,s*.1,I,{r:4});R(x-s*.28,y-s*.9,s*.56,s*.32,I,{r:8});R(x-s*.2,y+s*.04,s*.4,s*.1,I,{r:s*.05})}};
// cửa: góc trên trái; m mở
const CU=(x,y,w,h,o={})=>{R(x-w*.09,y-w*.09,w*1.18,h+w*.09,'#7E4E2C',{r:8,w:6});R(x,y,w,h,o.m?'#2A1A33':GO,{r:4});if(o.m)R(x+w,y,w*.34,h,'#D79B62',{r:6});else{[.1,.55].forEach(k=>R(x+w*.16,y+h*k,w*.68,h*.34,'#D79B62',{r:6,w:4}));E(x+w*.8,y+h*.47,w*.1,w*.1,CA,{w:4})}};
const HB=(x,y,s,f='#5AA9E6')=>{R(x-s*.5,y-s*.3,s,s*.6,f,{r:10});R(x-s*.56,y-s*.42,s*1.12,s*.2,'#BDF0FF',{r:8})};
const PB=(x,y,s)=>{R(x-s*.6,y-s*.36,s*1.2,s*.72,'#FFF6E8',{r:6});PL([x-s*.58,y-s*.33,x,y+s*.08,x+s*.58,y-s*.33],I,5)};
const CO=(x,y,k=1,f=CA)=>[[0,-46],[-34,-34],[34,-34]].forEach(([a,b],i)=>L(x+a*k*.55,y+b*k*.55,x+a*k*1.3,y+b*k*1.3,f,8*k));
const TB=(t,f,z=48,c=I)=>B(96,784,1728,150,f,t,z,c,{r:28});
const TH2=(x,y,w,h,f,t,z=50)=>{R(x,y,w,h,W,{r:28});R(x,y,w,90,f,{r:28});D(x,y,w,90,t,z)};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=n<7?GI:n<9?CH:n<13?LO:n<19?MO:n<23?XA:TI;E(x-20,y-20,40,40,c,{w:4});L(x-9,y,x+5,y,I,5,{a:1,z:13})};
