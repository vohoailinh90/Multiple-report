Q(14,2,0,'Vì sao con cạnh chip là 100 nF?','Thanh tím: vôn còn lại sau một ngụm điện của chip (ví dụ tự tính). nF là phần tỉ fara.','[S1]');V4(1);
[['1 nF','nhỏ quá:\ntụt mất 2 V',LD,DS],['100 nF','vừa đủ:\nchỉ tụt 0,02 V',LX,U],['1.000 µF','to quá:\ntrả điện chậm',KL,OT]].forEach(([a,b,f,c],i)=>{const y=222+i*192;PN(96,y,1728,176,i==1?LX:W);
i<2?HG(210,y+88,i?1.25:.8):LN(210,y+92,.72,'','',1);Z(310,y+20,300,136,a,i>1?56:64,TT);
if(i<2){const k=i?598:360;R(640,y+44,600,88,W,{r:0,d:1});V(640,y+44,k,88,VO);D(640,y+44,k,88,i?'gần như đủ 5 V':'còn 3 V',44,W);if(!i)D(1000,y+44,240,88,'mất 2 V',42,DS)}
else{L(660,y+88,1160,y+88,XA,12,{d:1,a:1,z:36});D(640,y+16,560,56,'tới trễ',42,OT)}
R(1290,y+20,500,136,f);D(1290,y+20,500,136,b,42,c)});
BR('Đủ một ngụm, lại nhanh: người ta quen đặt 100 nF.',50,F4[1]);
