Q(12,2,1,'Dòng điện thành răng cưa quanh 0,2 A','Ví dụ tự tính, cuộn 100 µH. 0,2 A là mức cả phần 5 V đang ăn lúc bận.','[S4]');V4(0);
R(96,222,1728,560,W,{s:W});const x=330,w=1420,t=w/4,q=v=>750-v*1400;
for(let i=0;i<4;i++){const a=x+i*t,b=t*5/12;V(a,250,b,500,'#FFF1C9');D(a,250,b,60,'mở',36);D(a+b,250,t-b,60,'khóa',36,'#55606B')}
const p=[];for(let i=0;i<4;i++)p.push(x+i*t,q(.1),x+i*t+t*5/12,q(.3));p.push(x+w,q(.1));L(x,750,x,250,I,7);L(x,750,x+w+20,750,I,7,{a:1,z:22});PL(p,BL,16);L(x,q(.2),x+w,q(.2),U,8,{d:1});
for(const [v,s,c] of[[.3,'0,3 A',BL],[.2,'0,2 A',U],[.1,'0,1 A',BL],[0,'0',I]])T(110,q(v)-36,200,72,s,50,c,{b:1,r:1});
R(96,816,1558,118,Y,{s:W});D(110,820,1530,110,'Con tụ san nốt răng cưa. Dòng đều thì vôn cũng đều: 5 V.',44);
