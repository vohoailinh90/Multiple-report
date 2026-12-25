S('PAGE',8,B1,H1,OR,'HDD chậm vì phải chờ hai lần','Mỗi lần lấy dữ liệu: dò tới đúng vòng (track), rồi chờ đĩa quay tới.','Nguồn: [S1]. 5,56 và 4,17 ms: người viết tự tính, bằng nửa vòng quay',{cx:I});
plat(400,610,270);E(245,455,310,310,'transparent',{s:OR,w:16});fol(516,494,72);
A(400,610,310,-150,-60,I,12,{a:1,z:34});L(740,880,518,718,I,26);L(740,880,518,718,OR,14);E(706,846,72,72,W);R(490,696,48,40,RD);
num(96,236,2);T(166,238,420,52,'chờ đĩa quay tới',32,I,{b:1});num(700,640,1);T(766,620,180,96,'cần dò\ntới track',32,I,{b:1});
R(960,236,864,430,W,{sh:8});T(990,250,800,50,'Lần chờ 2: trễ quay trung bình (tự tính)',32,I,{b:1});
[['5.400 vòng/phút',5.56,OR],['7.200 vòng/phút',4.17,LO],['SSD',0,BL]].forEach((q,i)=>{const y=320+i*108;T(990,y,290,76,q[0],30,I,{b:1});if(q[1]){R(1280,y,q[1]*64,76,q[2]);T(1296+q[1]*64,y,180,76,(''+q[1]).replace('.',',')+' ms',32,I,{b:1})}else{R(1277,y-8,10,92,BL,{s:0,r:0});T(1306,y,500,76,'không có đĩa quay để chờ',30,BL,{b:1})}});
B(960,710,400,210,OR,'1. Dò track\nseek time',34,I,{sh:8});B(1424,710,400,210,LO,'2. Chờ quay\nrotational latency',34,I,{sh:8});L(1364,815,1418,815,I,9,{a:1});
