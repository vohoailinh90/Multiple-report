S('PAGE',37,BG[3],CH[3],CO[3],'Công thức chip AI: tính toán + HBM, trên một tấm nối','AI cần phép tính song song và dữ liệu lớn chuyển liên tục (suy luận của người viết).','Nguồn: [S9][S10]. Công thức chung: người viết rút ra từ các sản phẩm đã đọc');
bl('g',96,236,300,250,'Die đồ họa\nXCD, GPU',34);T(410,300,70,110,'+',84,I,{b:1,c:1});
bl('c',494,236,300,250,'Die CPU\nnếu có',34);T(808,300,70,110,'+',84,I,{b:1,c:1});
bl('m',892,236,300,250,'Chồng HBM\nsát bên',34);
R(96,530,1096,100,Y,{sh:8});T(96,530,1096,100,'trên tấm nối: interposer hoặc cầu nối',36,I,{b:1,c:1});
L(1210,430,1278,430,I,12,{a:1,z:34});
R(1310,226,514,560,'#3F7F63',{sh:8,r:20});R(1336,252,462,508,Y,{r:10});
for(let i=0;i<3;i++){[1350,1706].forEach(x=>bl('m',x,274+i*158,78,146,'',0,{sh:0,i:46}));bl(i==1?'c':'g',1440,274+i*158,254,146,'',0,{sh:0,i:84})}
T(1310,796,514,50,'Một chip AI (minh họa)',34,I,{b:1,c:1});
[['MI300A','có đủ cả ba'],['MI300X','chỉ đồ họa và HBM3']].forEach((q,i)=>{R(96+i*560,680,536,110,W,{sh:8});T(120+i*560,680,190,110,q[0],36,CO[3],{b:1});T(306+i*560,680,320,110,q[1],33)});
R(96,850,1560,88,I,{r:16});T(120,850,1510,88,'Bài không có nguồn so hiệu năng với một chip nguyên khối, nên không nói nhanh hơn bao nhiêu.',31,W);
