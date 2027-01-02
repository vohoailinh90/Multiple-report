Q(11,2,0,'Một cánh cửa: bỏ phí một nửa','Điện từ biến áp 12 V chạy tới chạy lui, 50 nhịp mỗi giây.','[S6]');V5(1);
[['Điện vào',96,540],['Một cánh cửa',660,420],['Điện ra',1104,720]].forEach(([t,x,w],i)=>{PN(x,222,w,560);HS(x,222,w,t,i==1?F5[1]:KL,I,50)});
HE(150,360,400,300);L(150,510,550,510,GY,5);CV(150,390,390,240,t=>.5+.5*Math.sin(t*12.566),BL,13,48);D(130,690,470,80,'tới · lui · tới · lui',44);
DT(870,500,1.35);AR(720,400,1020,400,U,16);D(680,560,380,130,'chỉ cho “tới” qua,\n“lui” bị chặn',40);
HE(1160,360,600,300);CV(1160,420,580,240,t=>Math.max(0,Math.sin(t*12.566)),BL,13,48);for(const k of[0,1])D(1315+k*290,560,130,90,'mất',42,DS);D(1120,690,690,80,'còn lại từng cục, cách quãng',44,DS);
BR('Cho một chiều đi qua là nắn điện rồi, nhưng phí quá.',50,F5[1]);
