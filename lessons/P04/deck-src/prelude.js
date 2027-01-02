const ID='P04',N=33,VO='#6B3FC9',BL='#1F5FE0',OM='#F5A742',OT='#8F4300',DO='#D42A20',U='#0A7F57',Y='#FFD23F',DK='#12303A',GY='#CFD8DA',NU='#8CD3FF',DE='#2B3338',XA='#7E8B90',KL='#FFF1C9',TU='#F27DB5',TT='#A3195B',LX='#DDF3E4',LD='#FFD5CE',DS='#9B1C14',DG='#D9702B',DN='#93420B';
const X=['','#8A5A00','#8F3A0E','#14606B','#2D4A9E','#5B2A4E','#4A3FA0'],BG=['','#FFF6DC','#FDEADB','#E0F1F1','#E6ECFB','#F1E6EE','#ECEAFB'],TC=['','Bên trong','Làm êm và cú vọt','Chặn rung','Biến áp','Chọn và hỏng','Ôn và đi sâu'];
// BA VIỆC và MỘT TẬT (V4), BA CÂU HỎI (V3): dải viên ở góc phải trên, k là việc đang học, 9 là tất cả
const F4=[Y,'#9FE3DC','#BFD7FF','#FF8E85'],N4=['1 · LÀM ÊM','2 · CHẶN RUNG','3 · ĐỔI VÔN','TẬT: VỌT'],F3=[Y,'#FF8E85',OM],N3=['BAO NHIÊU µH?','BAO NHIÊU AMPE?','BAO NHIÊU ÔM?'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1}),V=(x,y,w,h,f)=>R(x,y,w,h,f,{s:0,r:0}),O=(x,y,r,f)=>E(x-r,y-r,2*r,2*r,f,{s:0});
const Q=(n,c,k,t,s,f)=>S('PAGE',n,k?DK:BG[c],'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const AR=(a,b,c,d,k=I,w=12)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=16)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)},OK=(x,y,s,w=14)=>PL([x-s,y,x-.3*s,y+.7*s,x+s,y-.8*s],U,w);
const SO=(x,y,n,f=I,c=W)=>{E(x-30,y-30,60,60,f,{w:4});D(x-30,y-30,60,60,''+n,36,c)};
const PG=(a,f,k)=>{let x=1834;for(let i=a.length;i--;){const w=a[i].length*16+44,m=i==k||k>8;x-=w+10;R(x,22,w,46,m?f[i]:'#DFE5E6',{r:23,w:4,s:m?I:0});D(x,22,w,46,a[i],22,m?I:'#55606B')}},V4=k=>PG(N4,F4,k),V3=k=>PG(N3,F3,k);
const BR=(t,z=46,f=KL,c=I)=>{R(96,816,1558,118,f,{sh:8});D(110,820,1530,110,t,z,c)},PN=(x,y,w,h,f=W)=>R(x,y,w,h,f,{sh:8}),HS=(x,y,w,t,f,c=I,z=44)=>{R(x,y,w,82,f);T(x,y,w,82,t,z,c,{f:1,c:1})};
// GN đất, ND nút, VT nhãn vôn, CP tụ điện, CL cuộn cảm (ký hiệu: n vòng cung rộng w), DI đi-ốt (q: đứng, mũi hướng lên)
const GN=(x,y,s=1)=>{L(x,y,x,y+34*s,I,8*s);[56,36,16].forEach((w,i)=>V(x-w*s,y+(34+i*18)*s,2*w*s,8*s,I))};
const ND=(x,y,c=I,r=16)=>E(x-r,y-r,2*r,2*r,c,{w:5});
const VT=(x,y,v,z=36,c=DO)=>{const w=v.length*z*.56+z*1.2;R(x-w/2,y-z*.8,w,z*1.6,c,{r:z*.8,w:4});D(x-w/2,y-z*.8,w,z*1.6,v,z,W)};
const CP=(x,y,s=1,q)=>{for(const i of[-1,1])q?V(x-62*s,y+i*16*s-7*s,124*s,14*s,TT):V(x+i*16*s-7*s,y-62*s,14*s,124*s,TT)};
const CL=(x,y,w,n=4,k=12,c=DG)=>{const r=w/n/2;for(let i=0;i<n;i++)A(x-w/2+r*(2*i+1),y,r,180,360,c,k)};
const DI=(x,y,s,c=I)=>{G(x-s*.58,y-s*.5,s*1.16,s*1.33,3,W,{s:c,w:8});V(x-s*.5,y-s*.58,s,10,c)};
// BÁNH XE nặng WH (g: góc quay), CO cuộn cảm thật (trống quấn dây), VA van nước (o: mở), TR biến áp lõi sắt, NM nam châm, SC cục sạc, BU bóng vọt
const WH=(x,y,r,g=0,c=DG,v=I)=>{for(let i=0;i<4;i++){const a=(g+i*45)/57.3,u=r*Math.cos(a),w=r*Math.sin(a);L(x-u,y-w,x+u,y+w,v,r*.2)}E(x-.72*r,y-.72*r,1.44*r,1.44*r,c,{w:r*.09});E(x-.4*r,y-.4*r,.8*r,.8*r,DN,{w:r*.07});O(x,y,.13*r,W)};
const CO=(x,y,s,t)=>{R(x-90*s,y-70*s,180*s,140*s,DG,{r:10*s,w:6*s});for(let i=1;i<7;i++)L(x-84*s,y-64*s+i*18*s,x+84*s,y-64*s+i*18*s,DN,4*s);for(const k of[-1,1])R(x-110*s,y+k*78*s-24*s,220*s,48*s,DE,{r:14*s,w:6*s});if(t)D(x-110*s,y-102*s,220*s,48*s,t,34*s,W)};
const VA=(x,y,h,o)=>{const d=o?h*.95:0;R(x-13,y-h/2-d-18,26,h+22,o?U:DO,{r:6,w:5});L(x-34,y-h/2-d-24,x+34,y-h/2-d-24,XA,12)};
const TR=(x,y,w,h,a,b,ca=DO,cb=U)=>{R(x,y,w,h,'#A9B4B8',{r:10,w:7});R(x+w*.24,y+h*.22,w*.52,h*.56,W,{r:4,w:6});for(const [q,n,c] of[[0,a,ca],[1,b,cb]]){const cx=x+w*(q?.88:.12),m=h*.5/n;for(let i=0;i<n;i++)R(cx-w*.17,y+h*.25+i*m+2,w*.34,m-4,c,{r:m/2,w:3})}};
const NM=(x,y,w,h)=>{R(x,y,w/2,h,BL,{r:0,w:6});R(x+w/2,y,w/2,h,DO,{r:0,w:6});D(x,y,w/2,h,'N',h*.55,W);D(x+w/2,y,w/2,h,'S',h*.55,W)};
const SC=(x,y,s,f='#F4F6F7')=>{for(const i of[-1,1])R(x+i*26*s-7*s,y-96*s,14*s,44*s,GY,{r:4*s,w:4*s});R(x-62*s,y-56*s,124*s,130*s,f,{r:18*s,w:6*s})};
const BM=(x,y,r)=>{R(x-.8*r,y+.75*r,1.6*r,.35*r,DE,{r:6});R(x+.35*r,y-1.35*r,.5*r,1.1*r,'#A9BECA',{r:4});E(x-r,y-r,2*r,2*r,'#A9BECA');for(const t of[30,150,270])L(x,y,x+.66*r*Math.cos(t/57.3),y+.66*r*Math.sin(t/57.3),W,.24*r);O(x,y,.17*r,I)};
const MA=(x,y,w,k)=>{R(x,y,w,.9*w,'#4E9A7A',{r:.1*w,sh:6});R(x+.12*w,y+.12*w,.76*w,.44*w,k?'#C9F2FF':'#20262A',{r:8,w:4});if(k){for(const i of[.38,.62])O(x+i*w,y+.27*w,.035*w,I);PL([x+.38*w,y+.4*w,x+.45*w,y+.46*w,x+.55*w,y+.46*w,x+.62*w,y+.4*w],I,.035*w)}for(const i of[.25,.5,.75])O(x+i*w,y+.73*w,.06*w,k?Y:XA)};
const IC=(x,y,w,h,t='CHIP',z=44)=>{for(let i=0;i<4;i++){V(x-16,y+h*(.16+i*.2),w+32,14,XA)}R(x,y,w,h,DE,{r:10});D(x,y,w,h,t,z,W)};
const NV=(x,y,h,c=DO)=>{for(const i of[-1,0,1])PL([x+i*26,y,x+i*26+10,y-h/4,x+i*26-6,y-h/2,x+i*26+10,y-.8*h],c,7)};
// VÒNG NƯỚC: ON ống (một đường, hoặc mảng nhiều đường thông nhau), PU máy bơm nước (nguồn)
const ON=(p,w=36,c=NU)=>{const a=p[0].length?p:[p];for(const [z,k] of[[w+12,I],[w,c]])for(const q of a){PL(q,k,z);for(let i=2;i+3<q.length;i+=2)O(q[i],q[i+1],z/2,k)}};
const PU=(x,y,s,on=1)=>{R(x-.6*s,y-.55*s,1.2*s,1.1*s,'#A9BECA',{r:.28*s});for(const i of[-1,1])on?E(x+i*.2*s-.05*s,y-.2*s,.1*s,.14*s,I,{s:0}):L(x+i*.2*s-.07*s,y-.12*s,x+i*.2*s+.07*s,y-.12*s,I,.045*s);PL([x-.14*s,y+.1*s,x-.05*s,y+(on?.19:.1)*s,x+.05*s,y+(on?.19:.1)*s,x+.14*s,y+.1*s],I,.045*s)};
const HE=(x,y,w,h)=>{L(x,y+h,x,y-20,I,7,{a:1,z:22});L(x,y+h,x+w+20,y+h,I,7,{a:1,z:22})};
const CV=(x,y,w,h,f,c=BL,k=12,n=40)=>{const p=[];for(let i=0;i<=n;i++)p.push(x+w*i/n,y+h-h*f(i/n));PL(p,c,k)};
const WV=(x,y,w,a,n,c=BL,k=10)=>CV(x,y-a,w,2*a,t=>.5+.5*Math.sin(t*n*6.2832),c,k,n*14);
const TAY=(x,y,u,f,s,q)=>{const a=x+s*44*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,'#F3CDA9',{w:4*u})};
const MI=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),g=o.g,f=g?'#93A4AE':'#F7A8A0',h=g?'#E3E7E8':'#33211C';
r(-36,-60,30,60,'#4A5A78',6);r(6,-60,30,60,'#4A5A78',6);TAY(x,y,u,f,-1,o.l||[-82,-80]);TAY(x,y,u,f,1,o.r||[82,-80]);r(-50,-196,100,146,f,30);
e(-52,-306,104,112,h);e(-44,-290,88,98,'#F3CDA9');if(g)r(-24,-232,48,13,h,6,1);
e(-23,-256,12,16,I,1);e(11,-256,12,16,I,1);if(o.m)e(-10,-226,20,20,'#7A2B2B',1);else PL([-15,-219,-6,-211,6,-211,15,-219].map((v,i)=>i%2?y+v*u:x+v*u),'#7A2B2B',5*u);
r(-40,-336,80,56,g?'#55606B':'#F2D28B',24);r(-68,-292,136,16,g?'#55606B':'#F2D28B',8)};
const tok=(x,y,k)=>{R(x-44,y-13,88,26,NU,{w:4,s:k?W:I,r:13});WH(x,y,21,15)};
