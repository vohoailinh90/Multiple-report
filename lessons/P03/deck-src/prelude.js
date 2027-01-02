const ID='P03',N=32,VO='#6B3FC9',BL='#1F5FE0',OM='#F5A742',OT='#8F4300',DO='#D42A20',U='#0A7F57',Y='#FFD23F',DK='#12303A',GY='#CFD8DA',NU='#8CD3FF',DE='#2B3338',XA='#7E8B90',KL='#FFF1C9',NH='#FF8E85',CA='#F27A1A',NA='#7A4F35',VK='#C79A2E';
const X=['','#8A5A00','#8F3A0E','#4A3FA0','#9B1C14','#55606B','#5B2A4E'],BG=['','#FFF6DC','#FDEADB','#ECEAFB','#FCE7E4','#EDF1F2','#F1E6EE'],TC=['','Giữ đèn','Chọn đúng con','Ba việc còn lại','Khi nó cháy','Ôn lại','Đi sâu hơn'];
// BỐN VIỆC (V4) và HAI CÂU HỎI (V2): dải viên ở góc phải trên, k là việc đang học, 9 là tất cả
const F4=[Y,'#D3C4F7','#9FE3DC','#BFD7FF'],N4=['GIỮ ĐÈN','CHIA ĐIỆN ÁP','GIỮ NÚT','ĐO DÒNG'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1}),V=(x,y,w,h,f)=>R(x,y,w,h,f,{s:0,r:0}),O=(x,y,r,f)=>E(x-r,y-r,2*r,2*r,f,{s:0});
const Q=(n,c,k,t,s,f)=>S('PAGE',n,k?DK:BG[c],'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const AR=(a,b,c,d,k=I,w=12)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=16)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)},OK=(x,y,s,w=14)=>PL([x-s,y,x-.3*s,y+.7*s,x+s,y-.8*s],U,w);
const SO=(x,y,n,f=I,c=W)=>{E(x-30,y-30,60,60,f,{w:4});D(x-30,y-30,60,60,''+n,36,c)};
const PG=(a,f,k)=>{let x=1834;for(let i=a.length;i--;){const w=a[i].length*16+70,m=i==k||k>8;x-=w+10;R(x,22,w,46,m?f[i]:'#DFE5E6',{r:23,w:4,s:m?I:0});D(x,22,w,46,(a[2]?i+1+' · ':'')+a[i],22,m?I:'#55606B')}},V4=k=>PG(N4,F4,k),V2=k=>PG(['BAO NHIÊU ÔM?','BAO NHIÊU OÁT?'],[OM,NH],k);
// KÝ HIỆU. BT nguồn (+ ở trên), RZ điện trở (q: đứng), LE đèn (dòng đi xuống), GN đất, ND nút, LO vòng kín có nguồn ở cạnh trái, VT nhãn vôn
const BT=(x,y,s=1,b=W)=>{V(x-50*s,y-20*s,100*s,40*s,b);V(x-50*s,y-20*s,100*s,9*s,I);V(x-26*s,y+6*s,52*s,14*s,I);D(x-104*s,y-74*s,50*s,56*s,'+',44*s);D(x-104*s,y+16*s,50*s,56*s,'−',44*s)};
const RZ=(x,y,w,t,v,z=34,q)=>{const h=w*.36,u=z*1.4;q?R(x-h/2,y-w/2,h,w,OM,{r:0,w:7}):R(x-w/2,y-h/2,w,h,OM,{r:0,w:7});if(t)q?Z(x+h/2+14,y-u,200,u,t,z):D(x-110,y-h/2-u-4,220,u,t,z);if(v)q?Z(x+h/2+14,y,200,u,v,z,OT):D(x-110,y+h/2+6,220,u,v,z,OT)};
const LE=(x,y,s=1,on)=>{const h=116*s;if(on){O(x,y,98*s,Y);L(x,y-100*s,x,y+100*s,I,9)}G(x-67*s,y-h/2,134*s,h,3,on?'#FF6B5E':'#F3D3CF',{a:180,w:7*s});V(x-58*s,y+h/2-5*s,116*s,10*s,I);for(const i of[0,1])L(x+72*s,y+(i*34-12)*s,x+104*s,y+(i*34-34)*s,I,6*s,{a:1,z:18*s})};
const GN=(x,y,s=1)=>{L(x,y,x,y+34*s,I,8*s);[56,36,16].forEach((w,i)=>V(x-w*s,y+(34+i*18)*s,2*w*s,8*s,I))};
const ND=(x,y,c=I,r=16)=>E(x-r,y-r,2*r,2*r,c,{w:5});
const LO=(x,y,w,h,s=1,b)=>{PL([x,y+h/2-16*s,x,y,x+w,y,x+w,y+h,x,y+h,x,y+h/2+14*s],I,9);BT(x,y+h/2,s,b)};
const VC=v=>/^(5|12) V/.test(v)?DO:v=='0 V'?U:VO;
const VT=(x,y,v,z=36,c)=>{const w=v.length*z*.56+z*1.2;R(x-w/2,y-z*.8,w,z*1.6,c||VC(v),{r:z*.8,w:4});D(x-w/2,y-z*.8,w,z*1.6,v,z,W)};
// ĐIỆN TRỞ THẬT: tâm x,y; w bề ngang thân; v màu các vạch (4 hoặc 5, vạch cuối là sai số). C3: 330 Ω, C10: 10 kΩ
const C3=[CA,CA,NA,VK],C10=[NA,'#111',CA,VK],DB=n=>n>4?[-.37,-.19,-.06,.07,.38]:[-.37,-.14,.04,.38];
const DT=(x,y,w,v=C3,b='#EBCB9A')=>{const h=.34*w,s=Math.max(3,.011*w);L(x-.8*w,y,x+.8*w,y,XA,.05*w);R(x-.45*w,y-h/2,.9*w,h,b,{r:4,w:s});for(const i of[-.5,.25])R(x+i*w,y-.6*h,.25*w,1.2*h,b,{r:.35*h,w:s});v.forEach((c,i)=>{const p=DB(v.length)[i],q=i==0||i==v.length-1?1.2*h:h;V(x+(p-.04)*w,y-q/2+s/2,.08*w,q-s,c)})};
// máy bơm điện (k: bị rác kẹt), nút bấm (p: đang bấm), cổng USB, bo mạch, hơi nóng
const BM=(x,y,r,k)=>{R(x-.8*r,y+.75*r,1.6*r,.35*r,DE,{r:6});R(x+.35*r,y-1.35*r,.5*r,1.1*r,'#A9BECA',{r:4});E(x-r,y-r,2*r,2*r,'#A9BECA');for(const t of[30,150,270])L(x,y,x+.66*r*Math.cos(t/57.3),y+.66*r*Math.sin(t/57.3),W,.24*r);O(x,y,.17*r,I);if(k)[[-.5,-.35],[-.05,-.6],[.45,.1],[-.25,.45]].forEach(([a,b],i)=>G(x+(a-.24)*r,y+(b-.24)*r,.48*r,.48*r,3+i%2*2,i%2?'#5E6414':NA,{a:i*35,w:3}))};
const NB=(x,y,s,p)=>{R(x-.3*s,y-(p?.16:.34)*s,.6*s,.5*s,'#9FE3DC',{r:.1*s});R(x-.55*s,y,1.1*s,.34*s,DE,{r:.08*s})};
const UB=(x,y,s)=>{R(x-.45*s,y-.95*s,.9*s,.6*s,GY,{r:8});for(const i of[-1,1])V(x+i*.2*s-.08*s,y-.78*s,.16*s,.18*s,DE);R(x-.6*s,y-.4*s,1.2*s,.8*s,DE,{r:16});D(x-.6*s,y-.4*s,1.2*s,.8*s,'USB',.3*s,W)};
const BO=(x,y,w,h)=>{for(let i=0;i<5;i++)V(x-16,y+h*(.14+i*.18)-8,20,16,VK);R(x,y,w,h,'#1E6B52',{r:12,sh:8})};
const NV=(x,y,h,c=DO)=>{for(const i of[-1,0,1])PL([x+i*26,y,x+i*26+10,y-h/4,x+i*26-6,y-h/2,x+i*26+10,y-.8*h],c,7)};
// ĐỒNG HỒ ĐO, que đo
const SD=(x,y,s,c=I)=>{O(x-10*s,y,7*s,c);for(const r of[14,28])A(x-10*s,y,r*s,-48,48,c,5*s)};
const MT=(x,y,s,t,m)=>{const g=(a,b,w,h,f,o)=>R(x+a*s,y+b*s,w*s,h*s,f,o),P0=[[42,152],[218,152],[42,256],[218,256]][m],a=Math.atan2(P0[1]-212,P0[0]-130),k=s>=.9;g(0,0,260,400,'#F5B52E',{r:26*s,sh:8});g(24,20,212,84,'#DDE8C9',{r:10*s});if(t)D(x+24*s,y+20*s,212*s,84*s,t,(t.length>6?38:50)*s);
E(x+78*s,y+160*s,104*s,104*s,DE);L(x+130*s,y+212*s,x+(130+38*Math.cos(a))*s,y+(212+38*Math.sin(a))*s,W,9*s);g(P0[0]-36,P0[1]-34,72,68,W,{r:10,w:4});if(s>.5&&!k&&m<3)D(x+(P0[0]-36)*s,y+(P0[1]-34)*s,72*s,68*s,['V','mA','Ω'][m],Math.max(22,34*s));if(k)['20\nV','200\nmA','2\nkΩ'].forEach((l,i)=>D(x+[4,180,4][i]*s,y+[118,118,222][i]*s,76*s,68*s,l,24*s));if(k||m>2)SD(x+218*s,y+256*s,s);
[['mA',52],['COM',130],['V Ω',208]].forEach(([l,q])=>{O(x+q*s,y+361*s,18*s,I);O(x+q*s,y+361*s,8*s,'#F5B52E');if(k)D(x+(q-39)*s,y+302*s,78*s,38*s,l,24*s)});const o=q=>[x+q*s,y+361*s];return{a:o(52),c:o(130),v:o(208)}};
const QD=(p,c)=>{const n=p.length,[a,b,e,f]=p.slice(-4),q=k=>[a+(e-a)*k,b+(f-b)*k];O(p[0],p[1],14,c);PL(p.slice(0,n-2),c,9);L(...q(.6),e,f,XA,9);L(a,b,...q(.66),c,26)};
// VÒNG NƯỚC: ON ống, HP đoạn hẹp, PU máy bơm nước (nguồn)
const ON=(p,w=36,c=NU)=>{for(const [z,k] of[[w+12,I],[w,c]]){PL(p,k,z);for(let i=2;i+3<p.length;i+=2)O(p[i],p[i+1],z/2,k)}};
const HP=(x,y,l,q,w=36)=>{const k=w/2+6,u=k*.85;for(const i of[-1,1]){const a=i<0?-k-9:k+9-u;q?R(x+a,y-l/2,u,l,OM,{r:4,w:4}):R(x-l/2,y+a,l,u,OM,{r:4,w:4})}};
const PU=(x,y,s,on=1)=>{R(x-.6*s,y-.55*s,1.2*s,1.1*s,'#A9BECA',{r:.28*s});for(const i of[-1,1])on?E(x+i*.2*s-.05*s,y-.2*s,.1*s,.14*s,I,{s:0}):L(x+i*.2*s-.07*s,y-.12*s,x+i*.2*s+.07*s,y-.12*s,I,.045*s);PL([x-.14*s,y+.1*s,x-.05*s,y+(on?.19:.1)*s,x+.05*s,y+(on?.19:.1)*s,x+.14*s,y+.1*s],I,.045*s)};
// Minh, ông thợ (g), chân ở y, cao 350u
const TAY=(x,y,u,f,s,q)=>{const a=x+s*44*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,'#F3CDA9',{w:4*u})};
const MI=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),g=o.g,f=g?'#93A4AE':'#F7A8A0',h=g?'#E3E7E8':'#33211C';
r(-36,-60,30,60,'#4A5A78',6);r(6,-60,30,60,'#4A5A78',6);TAY(x,y,u,f,-1,o.l||[-82,-80]);TAY(x,y,u,f,1,o.r||[82,-80]);r(-50,-196,100,146,f,30);
e(-52,-306,104,112,h);e(-44,-290,88,98,'#F3CDA9');if(g)r(-24,-232,48,13,h,6,1);
e(-23,-256,12,16,I,1);e(11,-256,12,16,I,1);if(o.m)e(-10,-226,20,20,'#7A2B2B',1);else PL([-15,-219,-6,-211,6,-211,15,-219].map((v,i)=>i%2?y+v*u:x+v*u),'#7A2B2B',5*u);
r(-40,-336,80,56,g?'#55606B':'#F2D28B',24);r(-68,-292,136,16,g?'#55606B':'#F2D28B',8)};
const KH=(x,y,s)=>[[0,0,1],[.5,-.5,.8],[-.2,-1,.7],[.4,-1.5,.5]].forEach(([a,b,r])=>E(x+a*s-r*s/2,y+b*s-r*s/2,r*s,r*s,'#9BA5A9',{w:3}));
const tok=(x,y,k)=>{R(x-38,y-15,76,30,NU,{w:4,s:k?W:I,r:8});for(const i of[-17,7])R(x-16,y+i,32,10,OM,{w:3,s:k?W:I,r:2})};
// P03: TỤ ĐIỆN màu hồng sen TU, chữ TT. CP ký hiệu (q: dây đứng), MG màng cao su trong ống ngang cong d, LN tụ hóa hình lon, HG tụ gốm hạt gạo, DG tụ gốm đĩa, HE trục đồ thị, CU đường cong f(t) 0..1
const TU='#F27DB5',TT='#A3195B',NN='#1E7FC2';
const CP=(x,y,s=1,q)=>{for(const i of[-1,1])q?V(x-62*s,y+i*16*s-7*s,124*s,14*s,TT):V(x+i*16*s-7*s,y-62*s,14*s,124*s,TT)};
const MG=(x,y,h,d,w=16)=>{const p=[];for(let i=0;i<=12;i++){const t=i/12*2-1;p.push(x+d*(1-t*t),y+t*h/2)}PL(p,I,w+10);PL(p,TU,w)};
const LN=(x,y,s,t,v,n)=>{if(!n){L(x-26*s,y+90*s,x-26*s,y+150*s,XA,9*s);L(x+26*s,y+90*s,x+26*s,y+190*s,XA,9*s)}R(x-70*s,y-110*s,140*s,206*s,'#2F4FB0',{r:16*s,w:6*s});V(x-66*s,y-84*s,34*s,172*s,'#DDE5F5');for(const i of[-50,10,60])V(x-60*s,y+i*s-4*s,22*s,8*s,I);if(t)D(x-34*s,y-60*s,102*s,60*s,t,26*s,W);if(v)D(x-34*s,y+4*s,102*s,60*s,v,30*s,W)};
const HG=(x,y,s)=>{R(x-50*s,y-26*s,100*s,52*s,'#D9A066',{r:6*s,w:5*s});V(x-46*s,y-22*s,20*s,44*s,GY);V(x+26*s,y-22*s,20*s,44*s,GY)};
const DG=(x,y,s,t)=>{L(x-22*s,y+40*s,x-22*s,y+130*s,XA,8*s);L(x+22*s,y+40*s,x+22*s,y+130*s,XA,8*s);E(x-60*s,y-60*s,120*s,120*s,'#E98A2B',{w:5*s});if(t)D(x-60*s,y-40*s,120*s,80*s,t,40*s)};
const HE=(x,y,w,h)=>{L(x,y+h,x,y-20,I,7,{a:1,z:22});L(x,y+h,x+w+20,y+h,I,7,{a:1,z:22})};
const CU=(x,y,w,h,f,c=TT,k=12,n=40)=>{const p=[];for(let i=0;i<=n;i++)p.push(x+w*i/n,y+h-h*f(i/n));PL(p,c,k)};
