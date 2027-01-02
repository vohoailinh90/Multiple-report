Q(13,2,0,'Chip đòi điện rất gấp, nguồn ở xa không kịp','Chip: mảnh điện tử có rất nhiều công tắc tí hon. Mỗi ngụm điện chỉ vài chục phần tỉ giây.','[S3]');V4(1);
[0,1].forEach(i=>{const y=222+i*284,m=y+120;PN(96,y,1728,264);VT(190,m,'5 V',44);D(110,m+50,160,50,'nguồn',36);
WV(260,m,660,34,3,I,10);L(920,m,1290,m,I,10);D(430,m+50,400,50,'dây dài',34);
IC(1290,m-70,200,130);L(1390,m+66,1390,m+84,I,8);GN(1390,m+84,.7);AR(520,m-74,660,m-74,i?BL:XA,i?10:12);
if(i){ND(1130,m);L(1130,m,1130,m+38,I,10);CP(1130,m+54,.8,1);L(1130,m+70,1130,m+84,I,10);GN(1130,m+84,.7);AR(1160,m-44,1262,m-44,TT,20);D(900,m+14,170,90,'con tụ\nsát chip',36,TT)}
Z(1530,m-80,285,180,i?'tụ đưa trước,\nnguồn nạp\nlại sau':'điện tới trễ,\nvôn tụt,\nchip có thể sai',38,i?U:DS)});
BR('Con nhỏ đứng sát chân chip, càng gần càng tốt.',50,F4[1]);

for(const y of[424,708])D(1436,y,80,44,'0 V',34,U);
