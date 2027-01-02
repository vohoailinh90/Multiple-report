Q(16,3,1,'Lúc chạy cửa sập, lúc ngắt cửa mở','Đi-ốt mắc ngang hai đầu máy bơm, vạch quay về phía dương.','[S7]');V5(2);
['Bơm đang chạy','Vừa ngắt'].forEach((t,k)=>{const x=96+k*880,a=x+300,b=x+560;R(x,222,848,560,W,{s:W});HS(x,222,848,t+(k?': cửa mở':': cửa sập'),k?LX:KL,k?U:I,50);
VT(a,346,'12 V',36);L(a,374,a,410,I,10);BM(a,490,62);L(a,556,a,630,I,10);PL([a,392,b,392,b,590,a,590],I,9);DI(b,490,72,k?U:XA);ND(a,630,I,11);ND(a,704,I,11);k?L(a,630,a+60,686,I,11):L(a,630,a,704,I,11);L(a,704,a,722,I,9);GN(a,720,.5);
Z(b+84,410,190,60,'vạch',38,OT);AR(b+80,440,b+50,446,OT,7);Z(x+20,620,200,110,k?'công tắc\nđã ngắt':'công tắc\nđóng',36);
if(k){PL([a+40,626,b+46,626,b+46,552],BL,13,{a:1,z:34});PL([b+46,420,b+46,366,a+70,366],BL,13);AR(a-90,420,a-90,580,BL,14);D(a+120,650,420,120,'dòng chạy vòng,\nyếu dần rồi tắt',42,U)}else{AR(a-110,392,a-110,600,BL,14);D(x+20,440,150,110,'dòng\nđiện',38,BL);D(a+120,650,420,120,'đi-ốt đứng yên,\nnhư không có',42)}});
R(96,816,1558,118,F5[2],{s:W});D(110,820,1530,110,'Cuộn dây còn đà, đẩy điện đi tiếp. Cửa mở cho nó một lối đi.',48);
