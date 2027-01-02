Q(6,1,0,'Vạch là đầu điện đi ra','Nhìn vạch trên con thật, hoặc nhìn gạch đứng trên bản vẽ.','[S2], [S3]');
PN(96,222,1728,560);Z(130,250,420,60,'Con thật',48,X[1]);Z(130,520,420,60,'Trên bản vẽ',48,X[1]);
DT(980,380,2.7);L(560,380,640,380,I,11);L(1320,380,1500,380,I,11);AR(400,300,760,300,BL,18);AR(1240,300,1600,300,BL,18);D(560,420,220,60,'vào',48,BL);D(1200,420,240,60,'ra',48,BL);
L(560,660,1500,660,I,11);create('polygon',{pageId:P,x:895,y:580,width:160,height:160,sides:3,fill:W,stroke:I,strokeWidth:10,rotation:90});V(1058,578,16,164,I);
L(1086,470,1066,570,OT,8,{d:1});D(1130,500,330,70,'vạch = gạch đứng',38,OT);Z(560,700,300,60,'mũi chỉ chiều đi',36);D(1500,520,300,200,'điện đi\nvề phía vạch',46,U);
BR('Chỉ cần nhớ một câu: điện đi về phía vạch.',50);
