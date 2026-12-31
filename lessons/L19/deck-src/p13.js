Q(13,3,1,'Bo mạch ra 5 V thì van mở, đèn sáng','Cùng một mạch, hai trạng thái. Hình vẽ gọn, không vẽ điện trở. + và − là hai cực của pin.','[S4]');
[0,1].forEach(i=>{const x=96+i*880;R(x,220,848,560,W,{r:28,s:i?Y:W,w:i?10:5});
T(x+440,240,380,150,i?'5 V':'0 V',120,i?U:DO,{f:1,r:1});
BO(x+36,250,270,i?'BẬT':'TẮT');PL([x+306,344,x+400,344,x+400,494],i?O:GY,16);if(i)for(const [a,b] of[[340,344],[388,344],[400,390],[400,440]])E(x+a-11,b-11,22,22,Y,{w:4});
LP(x+158,612,48,i);L(x+206,612,x+234,612,I,12);V(x+400,612,62,{n:2,m:3,off:!i});AR(x+626,612,x+690,612,i?U:GY,14);D(x+712,566,60,92,'−',64);D(x+12,572,50,76,'+',60);L(x+64,612,x+108,612,I,12);
D(x+240,698,560,60,i?'van mở, đèn sáng':'van khóa, đèn tắt',44,i?U:DO)});
B(96,816,1560,116,O,'Loại NPN: một dòng nhỏ chảy vào chân điều khiển thì van mở',46,I,{s:W});
