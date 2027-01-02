Q(26,5,1,'Đóng cửa không kịp thì nước chảy lui','Đổi chiều, cửa cần một chút thời gian mới sập kín.','[S13]');V3(2);
[['Đi-ốt thường: đóng chậm',45,LD,DS,'lọt một ít chảy ngược'],['Schottky: đóng rất nhanh',0,LX,U,'kịp cả trăm nghìn lần mỗi giây']].forEach(([t,a,f,c,s],i)=>{const x=96+i*880,m=440;R(x,222,848,360,W,{s:W});HS(x,222,848,t,f,c,48,W);ON([x+100,m,x+748,m],130);DR(x+380,m,128,a);AR(x+720,m+20,x+(i?520:560),m+20,W,18);if(!i)AR(x+330,m+30,x+150,m+30,W,12);D(x+10,518,828,58,s,42,c)});
R(96,606,1728,186,W,{s:W});Z(130,616,620,166,'Sao không dùng Schottky\nkhắp nơi?',46,X[5]);Z(800,616,1000,166,'Cửa kém kín hơn: rò nhiều hơn,\nvà thường chặn được ít vôn hơn.',46);
R(96,816,1558,118,F3[2],{s:W});D(110,820,1530,110,'Nắn điện ổ cắm 50 nhịp mỗi giây thì con nào cũng kịp.',50);
