P2(21,2,'Trên xe, ba chỗ dễ rơi vào vùng C','Vùng C: 30–70°C. Hình xe chỉ minh họa vị trí.','Nguồn: [S6] cuộn sưởi; bình đậu nắng và ống sưởi là suy luận của người viết');nac('C');
sun(230,345,100);R(560,360,900,300,W,{r:20});R(330,430,230,300,CH[2],{r:30});R(356,460,130,110,IC,{r:14});R(320,690,1140,50,I,{r:10});[430,980,1300].forEach(x=>{E(x-70,690,140,140,I);E(x-32,728,64,64,ST)});
R(600,560,250,150,WA,{r:20});drop(700,625,90,WA,1,W);R(850,600,300,34,'#F5873B',{r:10});PL([770,690,790,600,810,690,830,600],'#FFC83D',9);R(1150,570,110,100,ST);
E(840,590,54,54,W);T(840,590,54,54,'3',30,I,{f:1,c:1});E(612,540,54,54,W);T(612,540,54,54,'1',30,I,{f:1,c:1});E(990,574,54,54,W);T(990,574,54,54,'2',30,I,{f:1,c:1});
T(620,380,780,130,'Việc nên làm: bóng râm, cách nhiệt,\nsưởi có kiểm soát chỗ nóng cục bộ',34,I,{b:1,c:1});
T(1490,360,334,310,'Mốc 70°C tạo biuret: bài chưa xác nhận được nên không dùng',30,I,{b:1});
[['1. Bình','Xe đậu nắng, bình gần nguồn nóng (suy luận)'],['2. Ống sưởi','Nóng cục bộ khi đang sưởi (suy luận)'],['3. Cuộn sưởi','Cefic cảnh báo: tránh quá nhiệt cục bộ']].forEach((q,i)=>{const x=[96,612,1128][i];T(x,836,500,44,q[0],34,CH[2],{f:1});T(x,880,490,70,q[1],28,I,{t:1})});
