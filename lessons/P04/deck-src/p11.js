Q(11,2,0,'Cuộn cảm nối liền những lần giật','Nó nằm ngay sau van. Đi-ốt là cửa một chiều, mở lối cho dòng đi tiếp lúc van khóa.','[S4]');V4(0);
['Van mở: dòng lên dốc','Van khóa: dòng xuống dốc'].forEach((t,i)=>{const x=96+i*880,y=390,c=i?XA:BL;PN(x,222,848,560);HS(x,222,848,t,i?GY:Y,I,48);
VT(x+80,y,'12 V',34);L(x+130,y,x+200,y,I,10);ND(x+200,y,I,11);ND(x+290,y,I,11);i?L(x+200,y,x+275,y-50,I,10):L(x+200,y,x+290,y,I,10);L(x+290,y,x+400,y,I,10);CL(x+500,y+6,200,4,14);L(x+600,y,x+700,y,I,10);IC(x+710,y-50,110,100,'5 V',36);
ND(x+350,y,I,9);L(x+350,y,x+350,y+170,I,8);DI(x+350,y+90,54);GN(x+350,y+170,.6);ND(x+640,y,I,9);L(x+640,y,x+640,y+74,I,8);CP(x+640,y+90,.7,1);L(x+640,y+104,x+640,y+170,I,8);GN(x+640,y+170,.6);
i?PL([x+385,y+150,x+385,y+36,x+600,y+36],BL,10,{a:1,z:30}):AR(x+310,y-36,x+680,y-36,BL,12);if(i)D(x+70,y+80,220,100,'đi-ốt:\nlối vòng',38,U);
D(x+20,640,520,130,i?'bánh xe còn đà,\nkéo dòng đi tiếp':'12 V đẩy, bánh xe\nquay nhanh dần',42,DN);L(x+580,i?660:750,x+780,i?750:660,BL,18,{a:1,z:44})});
BR('Chưa kịp xuống hết thì van lại mở.',52,Y);
