Q(4,1,1,'Người canh vòi có hai cách giữ 5 V','Con chip giữ cho vôn ra đứng yên gọi là IC nguồn.','');V2(9);
[0,1].forEach(i=>{const x=96+i*880,y=484;R(x,222,848,560,W,{s:W});HS(x,222,848,i?'Cách 2: đóng mở thật nhanh':'Cách 1: mở hé',F2[i],I,48);ON([x+70,y,x+780,y],88);VA(x+270,y,88,i?1:.3);VT(x+125,y,'12 V',42);VT(x+735,y,'5 V',42,U);
if(i){AR(x+330,362,x+330,426,U,12);AR(x+366,426,x+366,362,U,12);WH(x+450,y,74,15);BH(x+538,y-58,110,116,.75)}else{NV(x+380,y-60,54);NV(x+480,y-60,54)}
MI(x+150,775,.68,{g:i,m:!i,l:[-82,-80],r:[92,-205]});DH(x+740,660,78,'5 V');D(x+250,560,400,200,i?'mát, nhưng\ncần người phụ':'dễ làm,\nnhưng nóng',52,i?U:DS)});
R(96,816,1558,118,Y,{s:W});D(110,820,1530,110,'Cả hai đều nhìn đồng hồ và tự sửa vòi.',52);
