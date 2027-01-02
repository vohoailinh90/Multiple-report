Q(9,1,1,'Thời hằng: tụ đầy nhanh hay chậm','Thời hằng là thời gian để tụ đầy khoảng 63%. Ống càng hẹp, tụ càng to thì càng lâu. kΩ là nghìn ôm.','[S4]');
[['10 kΩ','ống hẹp: điện trở',OM,400],['100 nF','màng: tụ điện',TU,400],['1 phần nghìn giây','thời hằng',W,720]].forEach(([a,b,f,w],i)=>{const x=[96,600,1104][i];R(x,222,w,180,f);T(x,230,w,104,a,i>1?66:76,I,{f:1,c:1});D(x,332,w,60,b,38);if(i<2)D(x+w,222,104,180,i?'=':'×',88,W)});
R(96,426,1728,92,KL);D(110,430,1700,84,'Vì sao hai số này? Lát nữa ta gặp lại đúng cặp này ở nút bấm.',44);
R(96,542,1558,390,W);Z(130,552,1100,66,'Vẫn con 10 kΩ, đổi con tụ thì sao?',44,X[1]);
[['1 nF','0,01 phần nghìn giây: đầy ngay',5],['100 nF','1 phần nghìn giây',100],['1 µF','10 phần nghìn giây: lâu gấp mười',1000]].forEach(([a,b,w],i)=>{const y=630+i*98;Z(130,y,220,80,a,48,TT);V(360,y+6,w,68,TU);i>1?D(360,y,1000,80,b,44):Z(390+w,y,700,80,b,44)});L(360,624,360,912,I,8);
