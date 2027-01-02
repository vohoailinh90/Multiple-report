Q(24,4,0,'Vì sao phải có điện trở 1 kΩ?','Zener cũng như LED: cửa đã mở thì cần người ghìm dòng. Bài tự tính.','[S10]');V5(4);
['Không có 1 kΩ','Có 1 kΩ'].forEach((t,k)=>{const x=96+k*880;PN(x,222,848,560,k?W:'#FFF3F0');HS(x,222,848,t,k?LX:LD,k?U:DS,54);VT(x+120,400,'12 V',44);L(x+190,400,x+690,400,I,12);if(k){R(x+230,360,200,80,OM);D(x+230,360,200,80,'1 kΩ',44)}ND(x+540,400);L(x+540,400,x+540,620,k?I:DO,k?11:18);ZE(x+540,510,84,VO);GN(x+540,620,.7);IC(x+690,330,120,140,'CHIP',34);if(!k){NV(x+640,500,44);X2(x+750,400,50)}
k?AR(x+450,450,x+450,620,BL,10):AR(x+435,430,x+435,600,DO,30);D(x+20,490,370,150,k?'khoảng 7 mA':'dòng tăng vọt',48,k?BL:DO);D(x+10,690,828,80,k?'Zener chỉ hơi ấm':'Zener cháy trước, rồi tới chip',46,k?U:DS)});
BR('LED hay Zener: luôn đi cặp với một điện trở.',54,F5[4]);
