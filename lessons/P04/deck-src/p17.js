Q(17,2,0,'Cách chữa: mở cho nó một lối vòng','Đi-ốt là cửa một chiều, mắc ngang hai đầu máy bơm. Bài P05 nói kỹ.','[S6]');V4(3);
['Bơm chạy: cửa đóng','Vừa ngắt: cửa mở'].forEach((t,k)=>{const x=96+k*880,a=x+330,b=x+590;PN(x,222,848,560);HS(x,222,848,t,k?LX:KL,I,48);
VT(a,346,'12 V',36);L(a,374,a,410,I,10);BM(a,480,62);L(a,546,a,620,I,10);L(a,390,b,390,I,9);L(b,390,b,570,I,9);L(a,570,b,570,I,9);DI(b,480,70,k?U:XA);ND(a,620,I,11);ND(a,700,I,11);k?L(a,620,a+60,680,I,11):L(a,620,a,700,I,11);L(a,700,a,720,I,9);GN(a,718,.55);
Z(b+60,440,190,80,'đi-ốt',42);k?A(x+460,480,56,60,-200,BL,13,{a:1,z:32}):AR(a-110,390,a-110,690,BL,14);
D(b-170,610,430,150,k?'dòng chạy vòng,\nyếu dần rồi tắt':'như không có gì',42,k?U:I);Z(x+24,k?600:470,190,110,k?'công tắc\nđã ngắt':'dòng\nđiện',38,k?I:BL)});
BR('Có máy bơm, rơ-le hay động cơ thì phải có lối vòng.',50,F4[3]);
