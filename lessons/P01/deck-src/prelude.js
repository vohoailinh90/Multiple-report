const ID='P01',N=35,VO='#6B3FC9',BL='#1F5FE0',OM='#F5A742',OT='#8F4300',DO='#D42A20',U='#0A7F57',Y='#FFD23F',DK='#12303A',GY='#CFD8DA',NU='#8CD3FF',DE='#2B3338',XA='#7E8B90',KL='#FFF1C9',F3=['#9FE3DC','#F9BDD8',Y];
const X=['','#0B6B74','#A81E68','#5E6414','#7A4F35','#55606B','#5B2A4E'],BG=['','#E0F3F2','#FBE8F1','#F3F3DC','#F7ECE2','#EDF1F2','#F1E6EE'],TC=['','Vòng điện','Ba con số','Vẽ và đoán','Đo và tìm lỗi','Ôn lại','Đi sâu hơn'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1}),V=(x,y,w,h,f)=>R(x,y,w,h,f,{s:0,r:0}),O=(x,y,r,f)=>E(x-r,y-r,2*r,2*r,f,{s:0});
const Q=(n,c,k,t,s,f)=>S('PAGE',n,k?DK:BG[c],'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
const AR=(a,b,c,d,k=I,w=12)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=16)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)},OK=(x,y,s,w=14)=>PL([x-s,y,x-.3*s,y+.7*s,x+s,y-.8*s],U,w);
const SO=(x,y,n,f=I,c=W)=>{E(x-30,y-30,60,60,f,{w:4});D(x-30,y-30,60,60,''+n,36,c)};
// KÝ HIỆU. BT pin (+ ở trên), RZ điện trở (q: đứng), LE đèn (dòng đi xuống), GN đất, ND nút, LO vòng kín có pin ở cạnh trái, VT nhãn vôn
const BT=(x,y,s=1,b=W)=>{V(x-50*s,y-20*s,100*s,40*s,b);V(x-50*s,y-20*s,100*s,9*s,I);V(x-26*s,y+6*s,52*s,14*s,I);D(x-104*s,y-74*s,50*s,56*s,'+',44*s);D(x-104*s,y+16*s,50*s,56*s,'−',44*s)};
const RZ=(x,y,w,t,v,z=34,q)=>{const h=w*.36,u=z*1.4;q?R(x-h/2,y-w/2,h,w,OM,{r:0,w:7}):R(x-w/2,y-h/2,w,h,OM,{r:0,w:7});if(t)q?Z(x+h/2+14,y-u,200,u,t,z):D(x-110,y-h/2-u-4,220,u,t,z);if(v)q?Z(x+h/2+14,y,200,u,v,z,OT):D(x-110,y+h/2+6,220,u,v,z,OT)};
const LE=(x,y,s=1,on)=>{const h=116*s;G(x-67*s,y-h/2,134*s,h,3,on?'#FF6B5E':'#F3D3CF',{a:180,w:7*s});V(x-58*s,y+h/2-5*s,116*s,10*s,I);for(const i of[0,1])L(x+72*s,y+(i*34-12)*s,x+104*s,y+(i*34-34)*s,I,6*s,{a:1,z:18*s})};
// đèn báo nằm ngang, đầu nhọn sang phải; vẽ quầng vàng khi sáng
const LH=(x,y,s,on)=>{if(on)O(x,y,86*s,Y);G(x-67*s,y-58*s,134*s,116*s,3,on?'#FF6B5E':'#F3D3CF',{a:90,w:7*s});V(x+53*s,y-58*s,10*s,116*s,I);for(const i of[0,1])L(x+(i*34-20)*s,y-64*s,x+(i*34+2)*s,y-94*s,I,6*s,{a:1,z:18*s})};
const GN=(x,y,s=1)=>{L(x,y,x,y+34*s,I,8*s);[56,36,16].forEach((w,i)=>V(x-w*s,y+(34+i*18)*s,2*w*s,8*s,I))};
const ND=(x,y,c=I,r=16)=>E(x-r,y-r,2*r,2*r,c,{w:5});
const LO=(x,y,w,h,s=1,b)=>{PL([x,y+h/2-16*s,x,y,x+w,y,x+w,y+h,x,y+h,x,y+h/2+14*s],I,9);BT(x,y+h/2,s,b)};
const VC=v=>/^9/.test(v)?DO:v=='0 V'?U:VO;
const VT=(x,y,v,z=36,c)=>{const w=v.length*z*.56+z*1.2;R(x-w/2,y-z*.8,w,z*1.6,c||VC(v),{r:z*.8,w:4});D(x-w/2,y-z*.8,w,z*1.6,v,z,W)};
// mạch tập (pin, R1, R2; u: hiện nhãn vôn) và mạch đèn báo (A, B, C)
const TP=(x,y,w,h,s,u)=>{LO(x,y,w,h,s);GN(x+.5*w,y+h,s*.9);for(const i of[1,2])RZ(x+(i>1?.79:.35)*w,y,150*s,'R'+i,'1,5 kΩ',Math.max(28,36*s));[[.12*w,0,'9 V'],[.57*w,0,'4,5 V'],[w,h,'0 V']].forEach(([a,b,v])=>{ND(x+a,y+b,VC(v));if(u)VT(x+a,y+b-74,v)})};
const DN=(x,y,w,h,s,on)=>{LO(x,y,w,h,s);L(x,y,x+.33*w,y,DO,16);GN(x+.5*w,y+h,s*.9);RZ(x+.65*w,y,160*s,'điện trở','1 kΩ',36);LE(x+w,y+.5*h,s,on);[[0,DO],[.33,DO],[1,VO]].forEach(([k,c])=>ND(x+k*w,y,c,20))};
// BO CẮM: góc x,y; bước lỗ p; hàng a..b; m {hàng: màu thanh}; n số cột nửa phải. Trả về toạ độ lỗ (cột 1-5, hàng)
const BC=(x,y,p,a,b,m={},n=2)=>{const h=(c,r)=>[x+(c>5?c+4.4:c+3.4)*p,y+(r-a+1)*p],H0=(b-a+2)*p;R(x,y,(10+n)*p,H0,'#FBFAF3',{sh:8,r:12});V(x+8.95*p,y+3,.7*p,H0-6,'#CFCAB4');V(x+.3*p,y+.5*p,5,H0-p,DO);V(x+2.3*p,y+.5*p,5,H0-p,I);
for(let r=a;r<=b;r++){const Y0=h(1,r)[1],q=k=>V(k-.17*p,Y0-.17*p,.34*p,.34*p,'#5F6B6F');if(m[r]){R(x+3.9*p,Y0-.44*p,5*p,.88*p,m[r],{r:8,w:3});D(x+2.4*p,Y0-20,1.5*p,40,''+r,28)}if((r-a)%6<5){q(x+.95*p);q(x+1.75*p)}for(let c=1;c<=5+n;c++)q(h(c,r)[0])}return h};
// dây có viền; RT điện trở thật giữa hai điểm
const DY=(p,c)=>{PL(p,I,17);PL(p,c,10)};
const RT=(a,b,v=['#7A4F35',U,DO])=>{L(...a,...b,XA,7);const d=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(t),s=Math.sin(t),q=k=>[a[0]+c*d*k,a[1]+s*d*k];L(...q(.3),...q(.7),I,42);L(...q(.3),...q(.7),'#EBCB9A',32);v.forEach((k,i)=>{const m=q(.38+i*.12);L(m[0]-s*12,m[1]+c*12,m[0]+s*12,m[1]-c*12,k,8)})};
// ĐỒNG HỒ: góc x,y; cỡ s (260x400); t chữ trên màn; m mức: 0 V, 1 mA, 2 ôm, 3 kêu bíp. Trả về lỗ c COM, v V, a mA
const SD=(x,y,s,c=I)=>{O(x-10*s,y,7*s,c);for(const r of[14,28])A(x-10*s,y,r*s,-48,48,c,5*s)};
const MT=(x,y,s,t,m)=>{const g=(a,b,w,h,f,o)=>R(x+a*s,y+b*s,w*s,h*s,f,o),P0=[[42,152],[218,152],[42,256],[218,256]][m],a=Math.atan2(P0[1]-212,P0[0]-130),k=s>=.9;g(0,0,260,400,'#F5B52E',{r:26*s,sh:8});g(24,20,212,84,'#DDE8C9',{r:10*s});if(t)D(x+24*s,y+20*s,212*s,84*s,t,(t.length>6?38:50)*s);
E(x+78*s,y+160*s,104*s,104*s,DE);L(x+130*s,y+212*s,x+(130+38*Math.cos(a))*s,y+(212+38*Math.sin(a))*s,W,9*s);g(P0[0]-36,P0[1]-34,72,68,W,{r:10,w:4});if(s>.5&&!k&&m<3)D(x+(P0[0]-36)*s,y+(P0[1]-34)*s,72*s,68*s,['V','mA','Ω'][m],Math.max(22,34*s));if(k)['20\nV','200\nmA','2\nkΩ'].forEach((l,i)=>D(x+[4,180,4][i]*s,y+[118,118,222][i]*s,76*s,68*s,l,24*s));if(k||m>2)SD(x+218*s,y+256*s,s);
[['mA',52],['COM',130],['V Ω',208]].forEach(([l,q])=>{O(x+q*s,y+361*s,18*s,I);O(x+q*s,y+361*s,8*s,'#F5B52E');if(k)D(x+(q-39)*s,y+302*s,78*s,38*s,l,24*s)});const o=q=>[x+q*s,y+361*s];return{a:o(52),c:o(130),v:o(208)}};
// que đo: từ lỗ cắm, qua các điểm, tới đuôi que rồi mũi que
const QD=(p,c)=>{const n=p.length,[a,b,e,f]=p.slice(-4),q=k=>[a+(e-a)*k,b+(f-b)*k];O(p[0],p[1],14,c);PL(p.slice(0,n-2),c,9);L(...q(.6),e,f,XA,9);L(a,b,...q(.66),c,26)};
// VÒNG NƯỚC: ống có nước, máy bơm nằm trên ống
const ON=(p,w=36,c=NU)=>{for(const [z,k] of[[w+12,I],[w,c]]){PL(p,k,z);for(let i=2;i+3<p.length;i+=2)O(p[i],p[i+1],z/2,k)}};
// đoạn ống hẹp: hai khối cam bóp ống; l dài, w bề ngang ống, q ống đứng
const HP=(x,y,l,q,w=36)=>{const k=w/2+6,u=k*.85;for(const i of[-1,1]){const a=i<0?-k-9:k+9-u;q?R(x+a,y-l/2,u,l,OM,{r:4,w:4}):R(x-l/2,y+a,l,u,OM,{r:4,w:4})}};
const PU=(x,y,s,on=1)=>{R(x-.6*s,y-.55*s,1.2*s,1.1*s,'#A9BECA',{r:.28*s});for(const i of[-1,1])on?E(x+i*.2*s-.05*s,y-.2*s,.1*s,.14*s,I,{s:0}):L(x+i*.2*s-.07*s,y-.12*s,x+i*.2*s+.07*s,y-.12*s,I,.045*s);PL([x-.14*s,y+.1*s,x-.05*s,y+(on?.19:.1)*s,x+.05*s,y+(on?.19:.1)*s,x+.14*s,y+.1*s],I,.045*s)};
const LP=(x,y,r,on)=>{if(on)for(let i=0;i<8;i++){const t=(i+.5)*Math.PI/4,c=Math.cos(t),s=Math.sin(t);L(x+c*r*1.25,y+s*r*1.25,x+c*r*1.6,y+s*r*1.6,'#E5A100',8)}E(x-r,y-r,2*r,2*r,on?Y:GY);const d=r*.68;L(x-d,y-d,x+d,y+d,I,5);L(x-d,y+d,x+d,y-d,I,5)};
// Minh (như L19), chân ở y, cao 350u; m 1 hoảng; g ông thợ
const TAY=(x,y,u,f,s,q)=>{const a=x+s*44*u,b=y-140*u,e=x+q[0]*u,g=y+q[1]*u;L(a,b,e,g,I,30*u);L(a,b,e,g,f,20*u);E(e-15*u,g-15*u,30*u,30*u,'#F3CDA9',{w:4*u})};
const MI=(x,y,u,o={})=>{const r=(a,b,w,h,c,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,c,{r:q*u,w:5*u,s:z?0:I}),e=(a,b,w,h,c,z)=>E(x+a*u,y+b*u,w*u,h*u,c,{w:5*u,s:z?0:I}),g=o.g,f=g?'#93A4AE':'#F7A8A0',h=g?'#E3E7E8':'#33211C';
r(-36,-60,30,60,'#4A5A78',6);r(6,-60,30,60,'#4A5A78',6);TAY(x,y,u,f,-1,o.l||[-82,-80]);TAY(x,y,u,f,1,o.r||[82,-80]);r(-50,-196,100,146,f,30);
e(-52,-306,104,112,h);e(-44,-290,88,98,'#F3CDA9');if(g)r(-24,-232,48,13,h,6,1);
e(-23,-256,12,16,I,1);e(11,-256,12,16,I,1);if(o.m)e(-10,-226,20,20,'#7A2B2B',1);else PL([-15,-219,-6,-211,6,-211,15,-219].map((v,i)=>i%2?y+v*u:x+v*u),'#7A2B2B',5*u);
r(-40,-336,80,56,g?'#55606B':'#F2D28B',24);r(-68,-292,136,16,g?'#55606B':'#F2D28B',8)};
// pin thật: đứng thì cực + ở trên, nằm thì cực + ở phải
const PI=(x,y,w,h,t='9 V',z=38)=>{const v=h>w,f='#D9A441';v?R(x+w*.3,y-20,w*.4,24,GY,{r:5}):R(x+w-4,y+h*.3,24,h*.4,GY,{r:5});R(x,y,w,h,'#F3E3A0',{r:14});v?R(x,y,w,h*.22,f,{r:14}):R(x+w*.78,y,w*.22,h,f,{r:14});const g=Math.max(24,Math.min(v?46:34,(v?h*.21:h)*.78)),e=(a,b)=>D(a-30,b-30,60,60,b==y+h*.9||a==x+w*.1?'−':'+',g);v?(e(x+w/2,y+h*.11),e(x+w/2,y+h*.9)):(e(x+w*.89,y+h/2),e(x+w*.1,y+h/2));D(v?x:x+w*.18,v?y+h*.3:y,v?w:w*.6,v?h*.4:h,t,z)};
const KH=(x,y,s)=>[[0,0,1],[.5,-.5,.8],[-.2,-1,.7],[.4,-1.5,.5]].forEach(([a,b,r])=>E(x+a*s-r*s/2,y+b*s-r*s/2,r*s,r*s,'#9BA5A9',{w:3}));
const tok=(x,y,k)=>{const s=k?W:I,b=k?DK:W;R(x-26,y-18,52,32,b,{w:5,s,r:8});V(x-36,y-7,20,11,b);V(x-38,y-8,24,4,s);V(x-33,y+1,14,7,s);E(x+16,y-12,20,20,Y,{w:3,s})};
