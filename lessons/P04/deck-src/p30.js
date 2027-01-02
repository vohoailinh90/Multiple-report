Q(30,6,0,'Tự kiểm tra: che bên phải, tự trả lời','','');
R(1096,190,728,592,LX,{sh:8});R(1096,790,558,142,LX,{sh:8});
[['Đo gần 0 Ω,\nsao khác dây thẳng?','Khác lúc đổi','đồng hồ chỉ\nđẩy đều'],['1.100 vòng cắm 220 V,\n30 vòng ra mấy vôn?','6 V','0,2 V mỗi vòng'],['Biến áp cắm pin:\ncó ra điện đều?','Không','nam châm\nđứng yên'],['Vì sao có đi-ốt\nngang máy bơm?','Lối vòng','khỏi vọt vôn'],['Cuộn ghi 0,5 A,\ncho chạy 3 A?','Hỏng','lõi quá sức,\ndây nóng']].forEach(([a,b,c],i)=>{const y=190+i*150,m=y+68;PN(96,y,968,136);SO(146,m,i+1,X[6]);Z(430,y+4,630,128,a,40);
Z(1116,y+4,i>3?270:300,128,b,i==1?58:42,U);Z(i>3?1390:1424,y+4,i>3?260:396,128,c,34);if(i&&i<4)L(1116,y-7,1804,y-7,'#A9D8BC',4)});
CO(300,258,.5);TR(230,356,150,102,6,2);R(225,532,150,54,'#6E7B80',{r:8});R(375,546,14,26,I,{r:3});R(225,532,50,54,OM,{r:8});DI(300,708,62);WH(300,858,48,10,'#F0B48C');
