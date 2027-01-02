Q(10,2,1,'Vì sao là loại 3 A, không phải 1 A?','Mọi dòng điện của máy tưới đều phải qua cánh cửa này.','[S3], [S5]');V5(0);
R(96,222,1728,560,W,{s:W});L(160,700,1760,700,I,8);
[['1 A','đi-ốt cỡ 1 A',1,GY,I],['2 A','máy bơm ăn',2,BL,W],['3 A','đi-ốt cỡ 3 A',3,U,W]].forEach(([a,b,n,f,c],i)=>{const x=240+i*540,h=n*130;V(x,700-h,300,h,f);D(x,700-h+10,300,110,a,76,c);D(x-60,706,420,66,b,42)});
L(160,440,1760,440,BL,7,{d:1});X2(390,500,34);D(200,340,380,80,'không kham nổi',42,DS);D(1360,232,220,70,'còn dư',46,U);
R(96,816,1558,118,F5[0],{s:W});D(110,820,1530,110,'Lúc khởi động, dòng vọt cao trong chốc lát: con 3 A chịu nổi.',50);
