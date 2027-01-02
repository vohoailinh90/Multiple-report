Q(8,2,0,'Cắm đúng thì mở, cắm ngược thì sập','Đi-ốt đứng ngay cửa vào của máy tưới.','[S2]');V5(0);
[['Cắm đúng',1],['Cắm ngược',0]].forEach(([t,o],i)=>{const y=222+i*290,m=y+110,b=y+226;PN(96,y,1728,274);D(110,y+66,250,140,t.replace(' ','\n'),54,o?U:DS);
L(470,m,1240,m,I,11);L(470,b,1310,b,I,11);L(1310,b,1310,m+92,I,11);VT(450,m,o?'+12 V':'−',40,o?DO:BL);VT(450,b,o?'−':'+12 V',40,o?BL:DO);DT(820,m,1.35);MA(1220,y+22,190,o);if(o)for(const x of[560,1010])AR(x,m-58,x+140,m-58,BL,14);else X2(820,m-72,22,13);D(690,m+46,260,54,o?'cửa mở':'cửa sập',42,o?U:DS);Z(1470,y+60,340,150,o?'máy chạy':'máy im,\nkhông hỏng',50,o?U:I)});
BR('Đấu lại cho đúng là máy chạy ngay, như chưa có gì xảy ra.',50,F5[0]);
