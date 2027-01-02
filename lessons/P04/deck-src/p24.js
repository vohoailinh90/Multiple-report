Q(24,4,1,'Vì sao cục sạc nay nhỏ: xô to hay chén nhỏ','Cùng một lượng nước mỗi giây. Đây là so sánh.','[S11]');V4(2);
const XO=(x,y,w,h)=>{PL([x-w/2,y-h,x-w*.38,y,x+w*.38,y,x+w/2,y-h],I,10);R(x-w*.38,y-h*.72,w*.76,h*.68,NU,{s:0,r:h*.06})};
for(const i of[0,1]){const x=96+i*880;R(x,222,848,560,W,{s:W});HS(x,222,848,i?'100 nghìn lượt mỗi giây':'50 lượt mỗi giây',i?LX:LD,i?U:DS,50);D(x+10,690,828,80,i?'cục sạc mới: lõi tí hon':'biến áp cũ: lõi to, nặng',46)}
XO(330,660,360,310);TR(570,390,320,240,8,4);for(let i=0;i<4;i++)XO(1060+i*104,i%2?460:590,78,64);for(let i=0;i<3;i++)AR(1085+i*104,i%2?480:505,1118+i*104,i%2?540:445,I,7);SC(1670,500,1.35);TR(1640,480,60,46,4,2);
R(96,816,1558,118,F4[2],{s:W});D(110,820,1530,110,'Múc càng nhiều lượt, mỗi lượt càng ít, nên lõi nhỏ là đủ.',48);
