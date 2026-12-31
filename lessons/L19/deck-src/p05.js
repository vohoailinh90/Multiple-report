Q(5,1,0,'Van mở là điện chạy, van khóa là điện dừng','So sánh: bể nước là pin, nước là điện, van là transistor.','[S4]');
[0,1].forEach(i=>{const x=96+i*880,f=i;R(x,220,848,484,W,{sh:8});T(x+300,236,520,66,f?'Van khóa':'Van mở',48,f?DO:U,{f:1,r:1});
R(x+40,250,230,190,NU,{r:10});D(x+40,265,230,150,'Bể nước\n= pin',38);
R(x+126,440,60,182,NU,{r:0});V(x+400,589,56,{n:3.1,m:3,off:f});MB(x+650,574,130,!f);D(x+290,640,220,56,f?'điện dừng':'điện chạy',38,f?DO:U)});
B(96,736,540,196,'#DDEBFF','Điện áp: sức đẩy\nĐơn vị: vôn (V)',42,I,{sh:8});
B(664,736,540,196,'#DDEBFF','Dòng điện: lượng chảy\nĐơn vị: ampe (A)\n1 A = 1.000 mA',40,I,{sh:8});
B(1232,736,592,196,Y,'Pin hết thì bơm nghỉ:\ntransistor không\nsinh ra điện',42,I,{sh:8});
