S('PAGE',25,KEM,C3,X3,'Não giữa (midbrain): ga của dopamine và phản xạ mắt','Ga trên cùng của thân não, nằm ngay dưới đồi thị. Tên đến từ ba túi não phôi thai.','Nguồn: [S1][S3][S4][S8][S13]');
bi(330,222,520,60,5,'ĐỒI THỊ ở ngay phía trên',30);
[130,330,632,832].forEach(x=>E(x,316,190,230,'#FFE48A',{w:7}));
R(96,430,960,510,CG[3],{r:60,w:7});
T(116,456,336,130,'Hai gò trên\nchuyển tiếp tin nhìn',30,I,{b:1,c:1});T(704,456,336,130,'Hai gò dưới\nchuyển tiếp tin nghe',30,I,{b:1,c:1});
E(456,460,240,150,W,{w:6});T(456,460,240,150,'Edinger-Westphal\nđồng tử',26,I,{b:1,c:1});
R(140,650,300,110,I,{r:50});R(712,650,300,110,I,{r:50});T(140,650,300,110,'Chất đen',34,W,{b:1,c:1});T(712,650,300,110,'Chất đen',34,W,{b:1,c:1});
R(476,650,200,110,HC[2],{r:50});T(476,650,200,110,'VTA',34,I,{b:1,c:1});
T(130,780,892,140,'Chất đen, VTA (vùng mái bụng): nơi có nơron dopamine.\nSơ đồ gợi nhớ, vị trí không đúng tỷ lệ giải phẫu.',30,I,{c:1});
R(1096,226,728,190,W,{sh:8});T(1120,234,680,174,'Việc tại chỗ: chớp mắt, điều tiết mắt, cử động mắt, giật mình khi có tiếng động lớn',34,I,{b:1});
R(1096,446,728,494,W,{sh:8});T(1120,456,680,50,'Khi tổn thương: bệnh Parkinson',36,CG[1],{b:1});
for(let j=0;j<2;j++)for(let i=0;i<12;i++){const x=1136+j*350+i%4*76,y=560+(i/4|0)*76,k=j&&i%5;E(x,y,60,60,k?W:HC[2],{s:k?'#8FA0A6':I,w:4,d:k?1:0})}
T(1120,514,320,42,'Nơron còn đủ',28,I,{b:1});T(1470,514,340,42,'Nơron thoái hóa',28,I,{b:1});
T(1120,796,680,134,'Nơron dopamine của chất đen thoái hóa, gây rối loạn vận động như run và cứng. Số chấm chỉ minh họa.',30,I);
day(0,3);
