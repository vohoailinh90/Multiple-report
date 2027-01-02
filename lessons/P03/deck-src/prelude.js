const ID='P03',N=34,VO='#6B3FC9',BL='#1F5FE0',OM='#F5A742',OT='#8F4300',DO='#D42A20',U='#0A7F57',Y='#FFD23F',DK='#12303A',GY='#CFD8DA',NU='#8CD3FF',DE='#2B3338',XA='#7E8B90',KL='#FFF1C9',NA='#7A4F35',VK='#C79A2E',TU='#F27DB5',TT='#A3195B',LX='#DDF3E4',LD='#FFD5CE',DS='#9B1C14',TO='#2F4FB0';
const X=['','#8A5A00','#8F3A0E','#4A3FA0','#14606B','#9B1C14','#5B2A4E'],BG=['','#FFF6DC','#FDEADB','#ECEAFB','#E0F1F1','#FCE7E4','#F1E6EE'],TC=['','Bên trong','Gánh và nuôi','Hẹn giờ và chặn','Chọn và lắp','Coi chừng','Ôn và đi sâu'];
// BỐN VIỆC (V4) và BA CÂU HỎI (V3): dải viên ở góc phải trên, k là việc đang học, 9 là tất cả
const F4=[Y,'#D3C4F7','#9FE3DC','#BFD7FF'],N4=['GÁNH NGUỒN','NUÔI CHIP','HẸN GIỜ','CHẶN ĐỨNG YÊN'],F3=[TU,'#FF8E85','#B7E08A'],N3=['BAO NHIÊU µF?','BAO NHIÊU VÔN?','CÓ CHIỀU KHÔNG?'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1}),V=(x,y,w,h,f)=>R(x,y,w,h,f,{s:0,r:0}),O=(x,y,r,f)=>E(x-r,y-r,2*r,2*r,f,{s:0});
const Q=(n,c,k,t,s,f)=>S('PAGE',n,k?DK:BG[c],'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const AR=(a,b,c,d,k=I,w=12)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=16)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)},OK=(x,y,s,w=14)=>PL([x-s,y,x-.3*s,y+.7*s,x+s,y-.8*s],U,w);
const SO=(x,y,n,f=I,c=W)=>{E(x-30,y-30,60,60,f,{w:4});D(x-30,y-30,60,60,''+n,36,c)};
const PG=(a,f,k)=>{let x=1834;for(let i=a.length;i--;){const w=a[i].length*16+70,m=i==k||k>8;x-=w+10;R(x,22,w,46,m?f[i]:'#DFE5E6',{r:23,w:4,s:m?I:0});D(x,22,w,46,i+1+' · '+a[i],22,m?I:'#55606B')}},V4=k=>PG(N4,F4,k),V3=k=>PG(N3,F3,k);
// BR câu chốt ở đáy, PN khung trắng, HS dải tên đầu khung
const BR=(t,z=46,f=KL,c=I)=>{R(96,816,1558,118,f,{sh:8});D(110,820,1530,110,t,z,c)},PN=(x,y,w,h,f=W)=>R(x,y,w,h,f,{sh:8}),HS=(x,y,w,t,f,c=I,z=44)=>{R(x,y,w,82,f);T(x,y,w,82,t,z,c,{f:1,c:1})};
// KÝ HIỆU: RZ điện trở (q: đứng), GN đất, ND nút, VT nhãn vôn, CP tụ điện (q: dây đứng), MG màng cao su cong d (q: ống đứng)
const RZ=(x,y,w,t,v,z=34,q)=>{const h=w*.36,u=z*1.4;q?R(x-h/2,y-w/2,h,w,OM,{r:0,w:7}):R(x-w/2,y-h/2,w,h,OM,{r:0,w:7});if(t)q?Z(x+h/2+14,y-u,200,u,t,z):D(x-110,y-h/2-u-4,220,u,t,z);if(v)q?Z(x+h/2+14,y,200,u,v,z,OT):D(x-110,y+h/2+6,220,u,v,z,OT)};
const GN=(x,y,s=1)=>{L(x,y,x,y+34*s,I,8*s);[56,36,16].forEach((w,i)=>V(x-w*s,y+(34+i*18)*s,2*w*s,8*s,I))};
const ND=(x,y,c=I,r=16)=>E(x-r,y-r,2*r,2*r,c,{w:5});
const VC=v=>/^(5|12) V/.test(v)?DO:v=='0 V'?U:VO;
const VT=(x,y,v,z=36,c)=>{const w=v.length*z*.56+z*1.2;R(x-w/2,y-z*.8,w,z*1.6,c||VC(v),{r:z*.8,w:4});D(x-w/2,y-z*.8,w,z*1.6,v,z,W)};
const CP=(x,y,s=1,q)=>{for(const i of[-1,1])q?V(x-62*s,y+i*16*s-7*s,124*s,14*s,TT):V(x+i*16*s-7*s,y-62*s,14*s,124*s,TT)};
const MG=(x,y,h,d,w=16,q)=>{const p=[];for(let i=0;i<=12;i++){const t=i/6-1,a=d*(1-t*t),b=t*h/2;q?p.push(x+b,y+a):p.push(x+a,y+b)}PL(p,I,w+10);PL(p,TU,w)};
// VẬT THẬT: LN tụ hóa hình lon (vạch trừ bên trái, chân phải dài), LR tụ hóa nằm trên mạch (vạch trừ ở dưới, nối 0 V), HG tụ gốm hạt gạo, DG tụ gốm đĩa
const LN=(x,y,s,t,v,n)=>{if(!n){L(x-26*s,y+90*s,x-26*s,y+150*s,XA,9*s);L(x+26*s,y+90*s,x+26*s,y+190*s,XA,9*s)}R(x-70*s,y-110*s,140*s,206*s,'#2F4FB0',{r:16*s,w:6*s});V(x-66*s,y-84*s,34*s,172*s,'#DDE5F5');for(const i of[-50,10,60])V(x-60*s,y+i*s-4*s,22*s,8*s,I);if(t)D(x-34*s,y-60*s,102*s,60*s,t,26*s,W);if(v)D(x-34*s,y+4*s,102*s,60*s,v,30*s,W)};
const LR=(x,y,s,t)=>{R(x-88*s,y-104*s,176*s,206*s,TO,{r:20*s,w:8*s});V(x-83*s,y+48*s,166*s,46*s,'#DDE5F5');for(const i of[-1,0,1])V(x+i*46*s-14*s,y+66*s,28*s,10*s,I);if(t)D(x-88*s,y-90*s,176*s,130*s,t,40*s,W);for(const [b,c] of[[-158,'+'],[136,'−']]){R(x+20*s,y+b*s,56*s,44*s,W,{r:10*s,w:4});D(x+20*s,y+b*s,56*s,44*s,c,34*s)}};
const HG=(x,y,s)=>{R(x-50*s,y-26*s,100*s,52*s,'#D9A066',{r:6*s,w:5*s});V(x-46*s,y-22*s,20*s,44*s,GY);V(x+26*s,y-22*s,20*s,44*s,GY)};
const HV=(x,y,s)=>{R(x-26*s,y-50*s,52*s,100*s,'#D9A066',{r:6*s,w:5*s});V(x-22*s,y-46*s,44*s,20*s,GY);V(x-22*s,y+26*s,44*s,20*s,GY)};
const DG=(x,y,s,t)=>{L(x-22*s,y+40*s,x-22*s,y+130*s,XA,8*s);L(x+22*s,y+40*s,x+22*s,y+130*s,XA,8*s);E(x-60*s,y-60*s,120*s,120*s,'#E98A2B',{w:5*s});if(t)D(x-60*s,y-40*s,120*s,80*s,t,40*s)};
// máy bơm điện, nút bấm (p: đang bấm), cổng USB, bo mạch, MA máy tưới (k: màn hình sáng), IC con chip, hơi nóng, khói
const BM=(x,y,r)=>{R(x-.8*r,y+.75*r,1.6*r,.35*r,DE,{r:6});R(x+.35*r,y-1.35*r,.5*r,1.1*r,'#A9BECA',{r:4});E(x-r,y-r,2*r,2*r,'#A9BECA');for(const t of[30,150,270])L(x,y,x+.66*r*Math.cos(t/57.3),y+.66*r*Math.sin(t/57.3),W,.24*r);O(x,y,.17*r,I)};
const NB=(x,y,s,p)=>{R(x-.3*s,y-(p?.16:.34)*s,.6*s,.5*s,'#9FE3DC',{r:.1*s});R(x-.55*s,y,1.1*s,.34*s,DE,{r:.08*s})};
const UB=(x,y,s)=>{R(x-.45*s,y-.95*s,.9*s,.6*s,GY,{r:8});for(const i of[-1,1])V(x+i*.2*s-.08*s,y-.78*s,.16*s,.18*s,DE);R(x-.6*s,y-.4*s,1.2*s,.8*s,DE,{r:16});D(x-.6*s,y-.4*s,1.2*s,.8*s,'USB',.3*s,W)};
const BO=(x,y,w,h)=>{for(let i=0;i<5;i++)V(x-16,y+h*(.14+i*.18)-8,20,16,VK);R(x,y,w,h,'#1E6B52',{r:12,sh:8})};
const MA=(x,y,w,k)=>{R(x,y,w,.9*w,'#4E9A7A',{r:.1*w,sh:6});R(x+.12*w,y+.12*w,.76*w,.44*w,k?'#C9F2FF':'#20262A',{r:8,w:4});if(k){for(const i of[.38,.62])O(x+i*w,y+.27*w,.035*w,I);PL([x+.38*w,y+.4*w,x+.45*w,y+.46*w,x+.55*w,y+.46*w,x+.62*w,y+.4*w],I,.035*w)}for(const i of[.25,.5,.75])O(x+i*w,y+.73*w,.06*w,k?Y:XA)};
const IC=(x,y,w,h,t='CHIP',z=44)=>{for(let i=0;i<4;i++){V(x-16,y+h*(.16+i*.2),w+32,14,XA)}R(x,y,w,h,DE,{r:10});D(x,y,w,h,t,z,W)};
const NV=(x,y,h,c=DO)=>{for(const i of[-1,0,1])PL([x+i*26,y,x+i*26+10,y-h/4,x+i*26-6,y-h/2,x+i*26+10,y-.8*h],c,7)};
const KH=(x,y,s)=>[[0,0,1],[.5,-.5,.8],[-.2,-1,.7],[.4,-1.5,.5]].forEach(([a,b,r])=>E(x+a*s-r*s/2,y+b*s-r*s/2,r*s,r*s,'#9BA5A9',{w:3}));
// VÒNG NƯỚC: ON ống (một đường, hoặc mảng nhiều đường thông nhau), PU máy bơm nước (nguồn)
const ON=(p,w=36,c=NU)=>{const a=p[0].length?p:[p];for(const [z,k] of[[w+12,I],[w,c]])for(const q of a){PL(q,k,z);for(let i=2;i+3<q.length;i+=2)O(q[i],q[i+1],z/2,k)}};
const PU=(x,y,s,on=1)=>{R(x-.6*s,y-.55*s,1.2*s,1.1*s,'#A9BECA',{r:.28*s});for(const i of[-1,1])on?E(x+i*.2*s-.05*s,y-.2*s,.1*s,.14*s,I,{s:0}):L(x+i*.2*s-.07*s,y-.12*s,x+i*.2*s+.07*s,y-.12*s,I,.045*s);PL([x-.14*s,y+.1*s,x-.05*s,y+(on?.19:.1)*s,x+.05*s,y+(on?.19:.1)*s,x+.14*s,y+.1*s],I,.045*s)};
// ĐỒ THỊ: HE hai trục, CU đường f(t) 0..1, WV sóng
const HE=(x,y,w,h)=>{L(x,y+h,x,y-20,I,7,{a:1,z:22});L(x,y+h,x+w+20,y+h,I,7,{a:1,z:22})};
const CU=(x,y,w,h,f,c=TT,k=12,n=40)=>{const p=[];for(let i=0;i<=n;i++)p.push(x+w*i/n,y+h-h*f(i/n));PL(p,c,k)};
const WV=(x,y,w,a,n,c=TT,k=10)=>CU(x,y-a,w,2*a,t=>.5+.5*Math.sin(t*n*6.2832),c,k,n*14);
// Minh, ông thợ (g), chân ở y, cao 350u
const TAY=(x,y,u,f,s,q)=>{const a=x+s*44*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,'#F3CDA9',{w:4*u})};
const MI=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),g=o.g,f=g?'#93A4AE':'#F7A8A0',h=g?'#E3E7E8':'#33211C';
r(-36,-60,30,60,'#4A5A78',6);r(6,-60,30,60,'#4A5A78',6);TAY(x,y,u,f,-1,o.l||[-82,-80]);TAY(x,y,u,f,1,o.r||[82,-80]);r(-50,-196,100,146,f,30);
e(-52,-306,104,112,h);e(-44,-290,88,98,'#F3CDA9');if(g)r(-24,-232,48,13,h,6,1);
e(-23,-256,12,16,I,1);e(11,-256,12,16,I,1);if(o.m)e(-10,-226,20,20,'#7A2B2B',1);else PL([-15,-219,-6,-211,6,-211,15,-219].map((v,i)=>i%2?y+v*u:x+v*u),'#7A2B2B',5*u);
r(-40,-336,80,56,g?'#55606B':'#F2D28B',24);r(-68,-292,136,16,g?'#55606B':'#F2D28B',8)};
const tok=(x,y,k)=>{const s=k?W:I;R(x-38,y-15,76,30,NU,{w:4,s,r:15});L(x,y-18,x,y+18,s,14);L(x,y-16,x,y+16,TU,7)};
