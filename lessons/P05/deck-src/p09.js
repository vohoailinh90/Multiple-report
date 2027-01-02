Q(9,2,0,'Vì sao chọn Schottky: lò xo mềm hơn','Hai con cùng cỡ 3 A, lúc máy bơm đang ăn 2 A. Nhiệt là bài tự tính.','[S4], [S5]');V5(0);
[['Đi-ốt thường','0,8 V',.8,'1,6 W','rất nóng','11,2 V',LD,DS],['Schottky','0,5 V',.5,'1 W','nóng vừa','11,5 V',LX,U]].forEach(([t,a,v,p,n,b,f,c],i)=>{const x=96+i*880;PN(x,222,848,560);HS(x,222,848,t,f,c,54);DT(x+210,400,1.35);NV(x+210,345,i?24:42,c);
Z(x+30,490,170,70,'Hụt',44);V(x+200,500,400,52,GY);V(x+200,500,v*400,52,c);Z(x+620,490,210,70,a,54,c);Z(x+30,580,170,70,'Nhiệt',44);V(x+200,590,400,52,GY);V(x+200,590,v*400,52,c);Z(x+620,580,210,70,p,54,c);Z(x+30,680,800,80,'Máy bơm còn '+b,46);Z(x+440,360,390,80,n,54,c)});
BR('Lò xo mềm thì hụt ít, nên mát hơn và bơm khỏe hơn.',50,F5[0]);
