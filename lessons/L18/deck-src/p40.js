P2(40,5,'Cặn không sinh ra giữa dòng khí, mà ở chỗ giọt chạm thành','Cặn có thể hình thành tới nhiệt độ Leidenfrost. Tăng lượng phun chỉ làm dịch chỗ cặn.','Nguồn: [S5][S11] giọt; [S12] thành ống; [S13] cỡ giọt; [S4] mép màng',1);
pipe(96,230,1728,330);R(140,214,90,80,CH[5],{s:W});G(150,290,70,60,3,CH[5],{s:W,a:180});
[[260,360,92,0],[470,390,80,2],[680,415,66,4]].forEach(p=>{drop(p[0],p[1],p[2],WA,p[3]?0:1);for(let i=0;i<p[3];i++)mol('U',p[0]-10+i%2*22,p[1]+4+Math.floor(i/2)*20,18)});L(310,372,420,384,I,6,{a:1});L(520,398,630,410,I,6,{a:1});L(730,430,860,500,I,6,{a:1});
R(880,510,560,24,WA,{r:10,s:0});for(let i=0;i<4;i++)mol('U',1420+i*46,504,46);
T(290,266,620,60,'1. Nước bay trước, urea dồn vào lõi',32,I,{b:1});T(900,420,440,80,'2. Giọt dính, lan thành màng',32,I,{b:1});T(1390,270,400,170,'3. Kết tinh ở mép màng, nơi bay hơi mạnh nhất',32,I,{b:1});
T(96,596,900,50,'Giọt nhỏ tới đâu thì đỡ cặn?',38,'#FFC83D',{f:1});
R(96,664,1180,280,'#1D454B',{s:0});[[180,125,'100 µm'],[54,420,'30 µm'],[18,1040,'10 µm']].forEach(q=>E(q[1]+(q[0]==180?0:0),786-q[0]/2,q[0],q[0],WA,{s:W,w:q[0]<20?2:5}));
L(330,786,400,786,W,7,{a:1});T(125,888,180,48,'~100 µm',30,W,{b:1,c:1});T(370,888,160,48,'30 µm',30,W,{b:1,c:1});T(500,690,330,190,'Bộ phun hiện nay: khoảng 100 đến 30 µm',30,W);T(960,888,180,48,'10 µm',30,'#8FE3B0',{b:1,c:1});T(850,676,410,90,'Có thể cần dưới 10 µm để giảm cặn',30,'#8FE3B0',{b:1,c:1});
R(1310,664,514,280,W,{s:W});T(1336,676,462,256,'Giọt rơi lên thành rất nóng chưa chắc nguy hiểm hơn thành hơi ấm: xem trang sau (suy luận).\n(Hình tròn vẽ đúng tỷ lệ.)',30,I,{b:1});
