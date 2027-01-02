Q(14,3,1,'Van và ba người phụ cho nước hết giật','Bo mạch cần 5 V đều, không chịu được kiểu lúc 12 V, lúc 0 V.','[S4]');V4(9);
ON([150,500,1770,500],70);
[['Van','nằm sẵn\ntrong con chip'],['Bánh xe nặng','cuộn cảm:\ncó đà, giữ dòng êm'],['Cửa vòng','đi-ốt: mở lối\nlúc van khóa'],['Bình chứa','tụ điện:\nsan phần còn gợn']].forEach(([t,s],i)=>{const x=96+i*440;R(x,222,408,560,W,{s:W});HS(x,222,408,t,F4[i],I,46,W);R(x+94,340,220,250,'#EAF6FF',{r:20,s:0});
[()=>VA(x+204,500,120,.55),()=>WH(x+204,465,100,15),()=>{ON([x+204,372,x+204,560],84);CX(x+204,490,80,1)},()=>BH(x+120,390,168,170,.75)][i]();D(x+6,610,396,150,s,42)});
R(96,816,1558,118,Y,{s:W});D(110,820,1530,110,'Thiếu ai cũng hỏng việc.',54);
