Q(4,1,1,'Bốn người gác đứng thành hàng','Điện muốn vào bo mạch phải đi qua cả bốn.','');
ON([40,470,1620,470],64);
['chỉ cho cắm\nmột kiểu','dòng quá lớn\nthì tự đứt','cắm ngược\nthì đóng lại','vôn vọt lên\nthì xả bớt'].forEach((t,i)=>{const x=96+i*372;R(x,240,340,660,W,{s:W,r:24});R(x,240,340,90,F4[i],{s:W,r:24});T(x,240,340,90,N4[i],i==2?33:40,I,{f:1,c:1});G4(i,x+170,i==2?480:i==3?495:470,[.98,1.15,1,1.2][i]);D(x+10,660,320,190,t,42)});
MA(1610,370,210,1);D(1590,590,250,110,'bo mạch\nyên ổn',40,W);
