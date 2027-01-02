Q(14,2,0,'Vì sao con tụ là 1.000 µF?','Ví dụ tự tính: bo mạch ăn 0,2 A, cần trên 7 V mới chạy.','');V5(1);
[['100 µF',4.5,'tụt còn khoảng 4,5 V:\nbo mạch tắt',LD,DS,.75],['1.000 µF',13.9,'tụt chưa tới 2 V:\nvừa đủ',LX,U,1.1],['10.000 µF',15.4,'gần phẳng, nhưng to,\nđắt, hút rất mạnh',KL,OT,1.45]].forEach(([t,v,s,f,c,z],i)=>{const x=96+i*584;PN(x,222,560,560);HS(x,222,560,t,f,c,54);CU(x+110,480,z,'');
HE(x+230,350,270,250);CV(x+230,350,260,250,t=>{const q=(t*3)%1;return .97-(.97-v/15.9)*q},c,12,42);if(i<1){L(x+230,488,x+500,488,DS,6,{d:1});D(x+236,548,120,46,'cần 7 V',28,DS)}D(x+10,650,540,120,s,42,c)});
BR('Đỉnh đã hơn 15 V: lấy tụ chịu 25 V trở lên.',50,F5[1]);
