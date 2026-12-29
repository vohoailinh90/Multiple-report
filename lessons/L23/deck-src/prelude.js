const ID='L23',N=29;
const CH='#FF8F66',GI='#6DB9F2',NE='#FFCB45',GO='#7FD077',SA='#E8C08A',XA='#C4CEDA',TI='#CDB4F0',CR='#FFF5E1',DK='#1F2D3D',DP='#33475C',MI='#D3F5EA',TE='#0B5F57',HO='#C9174F',GOI='#C98B55',A1='#45BDB5',A2='#E68ABB',TM0='#10171E',DO='#C62F2F',LO='#8C2F5B';
const V=['',SA,XA,CH,GI,NE,GO,TI],X=['','#7A5230','#4A5568','#A63C17','#1B5E94','#7A5200','#2F6B2C','#6A3FA0'],TC=['','Nồi chè chung','Đồ nghề','Chia','Giao','Nếm','Gộp','Nhìn lại'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>{w=Math.min(w,Math.hypot(c-a,d-b)*.2);L(a,b,c,d,k,w,{a:1,z:w*3})};
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const Q=(n,c,t,f,s)=>{const k=n%2;S('PAGE',n,k?DK:CR,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k})};
// số chỗ bấm
const SG=(x,y,n)=>{E(x-30,y-30,60,60,HO,{w:4,s:W});D(x-30,y-30,60,60,''+n,36,W)};
const NT=(x,y,w,h,t,z=34,f=XA)=>{R(x,y,w,h,f,{r:12,w:4});D(x+4,y,w-8,h,t,z)};
// ô "Thấy gì là đúng"
const OK=(x,y,w,h,t,z=38)=>{R(x,y,w,h,MI,{r:22,s:TE,w:6});R(x+24,y-26,300,50,TE,{r:25,s:0});D(x+24,y-26,300,50,'Thấy gì là đúng',30,W);D(x+20,y+26,w-40,h-34,t,z)};
const CS=(x,y,w,h,t='Orca (hình phác)',f=W)=>{R(x,y,w,h,f,{r:6,sh:8});R(x,y,w,54,DP,{r:6});[0,1,2].forEach(i=>E(x+20+i*30,y+17,20,20,[CH,NE,GO][i],{s:0}));T(x+118,y+2,w-124,50,t,w<420?26:28,W,{b:1})};
const TM=(x,y,w,h)=>CS(x,y,w,h,'Terminal (hình phác)',TM0);
const CM=(x,y,w,t,z=38,c='#9BF2C0')=>Z(x,y,w,z*1.5,t,z,c);
// dấu: x xoay, ? hỏi, g xong, r kẹt, h nhà
const DM=(x,y,k,s=22)=>{if(k=='x')A(x,y,s*.8,-60,220,'#2D6FB5',s*.34);else if(k=='h'){R(x-s*.6,y-s*.2,s*1.2,s,SA,{r:3,w:4});G(x-s*1.1,y-s*1.15,s*2.2,s*1.5,3,DO,{w:4})}else{E(x-s,y-s,2*s,2*s,k=='g'?'#35B04A':k=='r'?DO:'#F5B301',{w:4});if(k=='?')D(x-s,y-s,2*s,2*s,'?',s*1.4)}};
const HG=(x,y,w,t,k,on,z=32)=>{R(x,y,w,62,on?'#D8E9FA':W,{r:10,w:on?4:2});if(k)DM(x+34,y+32,k,17);Z(x+(k?66:16),y+4,w-(k?72:26),54,t,z)};
const TAY=(x,y,u,f,s,q,c)=>{const a=x+s*46*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,c,{w:4*u})};
// agent: robot đội mũ bếp, cao 330u; m 0 thường 1 hoảng 2 cười
const RB=(x,y,u,f,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),m=o.m||0,g=o.g||0;
r(-40,-40,30,40,'#5A6673',6);r(10,-40,30,40,'#5A6673',6);r(-52,-164,104,130,f,26);r(-34,-150,68,86,W,10);TAY(x,y,u,f,-1,o.l||[-84,-70],W);TAY(x,y,u,f,1,o.r||[84,-70],W);
[-52,-26,2].forEach(a=>e(a,-346,52,56,W));r(-42,-312,84,50,W,8);r(-64,-268,128,100,f,28);r(-46,-250,92,64,'#15222E',16);
[-26,12].forEach(a=>m==2?A(x+(a+7+g)*u,y-218*u,9*u,190,350,'#BDF5FF',5*u):e(a+g,m?-238:-234,14,m?20:16,'#BDF5FF',1));if(m==1)e(-8+g,-210,16,16,CH,1)};
const NO=(x,y,s,f='#8E3B46',t)=>{L(x-s*.62,y-s*.36,x+s*.62,y-s*.36,I,s*.12);R(x-s/2,y-s*.55,s,s*.55,'#8D9BAA',{r:s*.14});E(x-s/2,y-s*.68,s,s*.28,f);[-.24,0,.2].forEach((d,i)=>E(x+d*s,y-s*(.57+.03*(i%2)),s*.09,s*.07,'#FFE3B0',{s:0}));if(t)D(x-s/2,y-s*.4,s,s*.38,t,s*.17)};
// Lan cao 330u
const LA=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),h='#33211C',k='#F3CDA9',f='#5D73DB';
e(-26,-346,52,50,h);r(-36,-60,30,60,'#4A4358',6);r(6,-60,30,60,'#4A4358',6);r(-50,-196,100,146,f,30);TAY(x,y,u,f,-1,o.l||[-82,-80],k);TAY(x,y,u,f,1,o.r||[82,-80],k);
e(-50,-314,100,118,h);e(-44,-296,88,98,k);e(-38,-304,76,36,h,1);e(-22,-256,11,15,I,1);e(11,-256,11,15,I,1);o.m==1?e(-9,-230,18,18,'#7A2B2B',1):A(x,y-236*u,15*u,o.m==3?200:20,o.m==3?340:160,'#7A2B2B',5*u)};
// trang web: k 0 chưa có giá, 1 giá xếp hàng, 2 giá xếp ô
const TR=(x,y,w,k=0,h=w*1.25)=>{R(x,y,w,h,W,{r:12,w:4});R(x,y,w,w*.22,LO,{r:12,w:4});if(w>=140)D(x,y,w,w*.22,w<230?'Cô Ba':'Quán chè Cô Ba',w<230?w*.158:w*.098,W);[.3,.38].forEach(b=>L(x+w*.1,y+w*b,x+w*(b<.35?.8:.6),y+w*b,'#9AA5B1',w*.03));for(let i=0;i<(k==1?5:k?6:0);i++){if(k==1){const b=y+w*(.52+i*.14);L(x+w*.1,b,x+w*.56,b,'#6B4A3A',w*.05);E(x+w*.76,b-w*.05,w*.1,w*.1,NE,{w:3})}else if(i<5){const a=x+w*(.08+i%2*.44),b=y+w*(.46+Math.floor(i/2)*.25);R(a,b,w*.4,w*.21,'#FFE9A8',{r:8,w:3});L(a+w*.06,b+w*.1,a+w*.2,b+w*.1,'#6B4A3A',w*.05);E(a+w*.25,b+w*.05,w*.1,w*.1,NE,{w:3})}}};
// một gian bếp: t tên, f màu bảng tên, c màu robot ('' là không có), o.p nồi
const KI=(x,y,w,h,t,f,c,o={})=>{const u=h/430,z=o.z||h*.1;R(x,y,w,h,'#FFE6BF',{r:18});if(c)RB(Math.max(x+w*.32,x+w*.7-h*.5),y+h-h*.08,u*(o.u||.9),c,Object.assign({r:[110,-130]},o));R(x,y+h*.76,w,h*.24,GOI,{r:14});NO(x+w*(c?.7:.5),y+h*.79,h*.36,o.p);const q=Math.max(h*.17,52);R(x,y,w,q,f,{r:18});D(x,y,w,q,t,z)};
const MA=(x,y,s)=>{R(x-s*.3,y-s*.44,s*.6,s*.2,I,{r:6});R(x-s/2,y-s*.32,s,s*.66,'#5A6673',{r:s*.1});E(x-s*.24,y-s*.23,s*.48,s*.48,'#BDF0FF',{w:7});E(x+s*.31,y-s*.24,s*.1,s*.1,NE,{s:0})};
const BB=(x,y,w,h,t,z,a,b,f=W)=>{const m=Math.max(x+60,Math.min(x+w-60,a)),n=b>y?y+h-12:y+12,go=(c,g)=>[-14,-4,4,14].forEach(j=>L(m+j,n,a,b-(c==I?0:10)*(b>y?1:-1),c,g));go(I,18);R(x,y,w,h,f,{r:Math.min(h/2,44)});go(f,9);D(x+16,y+6,w-32,h-12,t,z)};
const tok=(x,y,k)=>{const q=k?W:I;const n=Math.round((x-116)/380*(N-1))+1,c=n<8?SA:n<17?XA:n<18?CH:n<19?GI:n<21?NE:n<24?GO:TI;L(x-26,y,x+26,y,q,8);R(x-18,y-10,36,28,c,{r:7,w:4});L(x-20,y-12,x+20,y-12,q,6);E(x-5,y-23,10,10,q,{s:0})};
