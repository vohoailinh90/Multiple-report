const ID='L16',N=37;
const D='#0C2B30',Y='#FFD84D',BO='#8FD8EA',GR='#D5DEDC',C1='#1D5FD0',C2='#F5893B',C3='#C2255C',C4='#0B7A55',C5='#6B3FC0',
T1='#E2EDFC',T2='#FFEEDC',T3='#FBE2EA',T4='#DCF3E7',T5='#ECE4FA',CR='#F6F3EA',DK='#1B464D',LT='#B9D3D1',MU='#3E565A',
CH=['','Grok Bot là gì và cách hoạt động','Giao việc và chi phí','Ưu điểm, nhược điểm, rủi ro','Hệ sinh thái và use case','So sánh và có nên dùng'],CC=['',C1,C2,C3,C4,C5];
const pid=n=>'p_'+(n>26?String.fromCharCode(96+Math.floor((n-1)/26)):'')+String.fromCharCode(97+(n-1)%26);
// page header for chapter k; dark when bg omitted
const Q=(n,k,bg,t,s,f)=>S(pid(n),n,bg||D,`CHƯƠNG ${k} · ${CH[k]}`,CC[k],t,s,f,{k:!bg,cx:k==2?I:W});
// cloud: ink pass (outline and hard shadow), then fill pass
const cl=(x,y,w,h,f=W,o=5,z=8)=>{for(const p of [1,0]){const a=p?o:0,b=p?2*o+z:0,c=p?I:f;R(x-a,y+.45*h-a,w+b,.55*h+b,c,{s:0,r:.27*h+a});for(const [u,v,p1,q] of [[.09,.2,.36,.62],[.3,0,.42,.85],[.58,.24,.33,.6]])E(x+u*w-a,y+v*h-a,p1*w+b,q*h+b,c,{s:0})}};
// robot in a square of side s
const bt=(x,y,s,f=BO)=>{const w=Math.max(3,s*.04);L(x+.5*s,y+.1*s,x+.5*s,y+.24*s,I,w);E(x+.42*s,y,.16*s,.16*s,Y,{w});R(x+.24*s,y+.7*s,.52*s,.3*s,f,{w,r:.08*s});R(x+.08*s,y+.22*s,.84*s,.5*s,f,{w,r:.14*s});for(const u of [.27,.59])E(x+u*s,y+.36*s,.14*s,.14*s,I,{s:0});L(x+.38*s,y+.61*s,x+.62*s,y+.61*s,I,w)};
const lp=(x,y,w,on,t)=>{R(x+.1*w,y,.8*w,.52*w,on?'#CFE8FF':MU,{r:12});if(t)T(x+.1*w,y,.8*w,.52*w,t,30,on?I:W,{b:1,c:1});R(x,y+.52*w,w,.08*w,GR,{r:8})};
const ky=(x,y,w,f=Y)=>{const k=Math.max(3,w*.035);R(x+.3*w,y+.15*w,.7*w,.12*w,f,{w:k,r:3});for(const u of [.68,.86])R(x+u*w,y+.25*w,.09*w,.14*w,f,{w:k,r:2});E(x,y,.42*w,.42*w,f,{w:k});E(x+.13*w,y+.13*w,.16*w,.16*w,W,{w:k})};
const dc=(x,y,w,h,c=GR)=>{R(x,y,w,h,W,{w:4,r:8});for(let i=1;i<4;i++)L(x+.2*w,y+h*i/4,x+(i==3?.55:.8)*w,y+h*i/4,c,5)};
const ca=(x,y,s,c=C4)=>{R(x,y+.08*s,s,.9*s,W,{w:4,r:10});R(x,y+.08*s,s,.28*s,c,{w:4,r:10});for(const u of [.25,.7])L(x+u*s,y,x+u*s,y+.18*s,I,6);for(let i=0;i<6;i++)R(x+(.15+.26*(i%3))*s,y+(i<3?.46:.7)*s,.17*s,.15*s,i==4?Y:GR,{s:0,r:3})};
const tk=(x,y,w,h,f,bg,o={})=>{R(x,y,w,h,f,Object.assign({r:14},o));for(const u of [x-14,x+w-14])E(u,y+h/2-14,28,28,bg,{w:4})};
const sc=(x,y,s,c=C5)=>{L(x+.5*s,y+.12*s,x+.5*s,y+.85*s,I,7);R(x+.28*s,y+.84*s,.44*s,.1*s,c,{w:4,r:4});L(x+.1*s,y+.2*s,x+.9*s,y+.2*s,I,7);for(const u of [0,.64]){PL([x+(u+.03)*s,y+.52*s,x+(u+.18)*s,y+.2*s,x+(u+.33)*s,y+.52*s],I,3);R(x+u*s,y+.5*s,.36*s,.13*s,c,{w:4,r:8})}};
const ic=(k,x,y,s)=>k==1?cl(x,y+.18*s,s,.62*s,W,4,4):k==2?(tk(x+12,y+.2*s,s-24,.6*s,C2,W,{w:4}),L(x+.3*s,y+.4*s,x+.7*s,y+.4*s,I,5),L(x+.3*s,y+.58*s,x+.56*s,y+.58*s,I,5)):k==3?ky(x,y+.28*s,s):k==4?ca(x,y,s):sc(x,y,s);
const nm=(x,y,d,t,f=I,c=W)=>{E(x,y,d,d,f,{w:4});T(x-10,y,d+20,d,''+t,d*.5,c,{b:1,c:1})};
const ck=(x,y,d,ok)=>{E(x,y,d,d,ok?C4:GR,{w:4});ok?PL([x+.27*d,y+.52*d,x+.44*d,y+.69*d,x+.74*d,y+.33*d],W,d*.1):(L(x+.32*d,y+.32*d,x+.68*d,y+.68*d,I,d*.1),L(x+.68*d,y+.32*d,x+.32*d,y+.68*d,I,d*.1))};
const so=(x,y,d,t='DỪNG',z=26)=>{G(x,y,d,d,8,C3,{a:22.5});T(x-10,y,d+20,d,t,z,W,{b:1,c:1})};
const ar=(a,b,c,d,k=I,o={})=>L(a,b,c,d,k,7,Object.assign({a:1},o));
const tok=(x,y,k)=>cl(x-30,y-22,60,38,k?Y:W,4,0);
// person (the user), square s
const pe=(x,y,s,f=Y)=>{const w=Math.max(3,s*.04);R(x+.12*s,y+.52*s,.76*s,.46*s,f,{w,r:.2*s});E(x+.27*s,y,.46*s,.46*s,'#F2C9A5',{w})};
