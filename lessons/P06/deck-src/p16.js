Q(16,4,1,'Cửa có tay kéo, không có lò xo','Con MOSFET, cái van trong bài L19, nay đứng gác ở cửa vào.','[S8]');V4(2);
['Cắm đúng','Cắm ngược'].forEach((t,k)=>{const x=96+k*880;R(x,222,848,560,W,{s:W});HS(x,222,848,t,k?LD:LX,k?DS:U,54,W);ON([x+110,530,x+738,530],130);TK(x+350,530,130,!k);D(x+540,348,290,70,k?'tay kéo thả':'12 V kéo lên',40,OT);
if(!k){AR(x+110,540,x+270,540,BL,18);AR(x+550,550,x+710,550,BL,18)}else{AR(x+730,530,x+570,530,DO,18)}D(x+20,620,808,150,k?'cửa đóng chặt:\nmáy im, không hỏng':'cửa mở toang:\nđiện qua gần như không tốn sức',46,k?I:U)});
R(96,816,1558,118,F4[2],{s:W});D(110,820,1530,110,'Chính điện 12 V cầm tay kéo. Ngược cực thì không ai kéo.',50);
