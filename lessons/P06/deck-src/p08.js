Q(8,2,0,'Chọn giắc: nhìn giống nhau, chịu khác nhau','Máy tưới ăn 2,1 A: bơm 2 A, bo mạch 0,1 A. Bơm bị kẹt thì khoảng 5 A.','[S3], [S4]');V4(0);
[['PJ-002A','2,5 A',250,'sát mép: bơm khởi động\nhay bị kẹt là vượt',LD,DS],['PJ-002AH','5 A',500,'còn dư hơn gấp đôi:\nchọn con này',LX,U]].forEach(([n,a,w,s,f,c],i)=>{const y=222+i*290;PN(96,y,1728,268);R(96,y,340,268,f);JA(200,y+90,1);D(106,y+170,320,80,n,44,c);
V(480,y+60,1000*.6,70,GY);V(480,y+60,w*1.2,70,c);L(480+252,y+40,480+252,y+150,I,8);Z(500,y+64,260,62,a,48,W);Z(660,y+150,420,60,'máy ăn 2,1 A',36);Z(1130,y+40,680,190,s,48,c)});
BR('Quá tải thì chỗ chạm nóng lên, nhựa chảy. Lấy con dư gấp đôi.',46,F4[0]);
