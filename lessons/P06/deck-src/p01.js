P='PAGE';update(P,{background:DK});
Z(96,44,800,44,'Kỹ thuật · Bài P06',32,Y);
T(96,92,1560,270,'Cửa vào của bo mạch:\nai đỡ đòn khi cắm ngược,\nchập, vọt áp',72,W,{f:1});
Z(96,372,1500,64,'Phần nào hy sinh, phần nào sống?',46,Y);
ON([0,640,1560,640],70);
F4.forEach((f,i)=>{const x=96+i*300;R(x,480,262,320,f,{sh:8,r:24});G4(i,x+131,i==2?650:630,.78);});
MA(1330,540,230,1);
V(0,900,1920,180,X[1]);V(0,888,1920,12,'#C99A3A');MI(1720,892,1.35,{g:1,l:[-110,-190],r:[82,-90]});
N4.forEach((t,i)=>B(96+i*300,934,262,92,F4[i],t.replace('CỬA MỘT CHIỀU','CỬA 1 CHIỀU'),28,I,{r:18}));
