S('PAGE',34,B3,H3,PU,'Bên trong tháp HBM: thang máy xuyên qua mọi tầng','Mặt cắt một tháp (stack) đặt cạnh GPU. Thang máy là cách so sánh.','Nguồn: [S28]. Vẽ minh hoạ, không đúng tỷ lệ',{});
R(560,850,1264,70,PU);T(600,850,1000,70,'interposer: tấm silicon nối tháp với GPU',34,W,{b:1});
R(600,750,480,84,'#8E1638',{r:6});T(600,750,480,84,'die đáy (logic)',36,W,{b:1,c:1});
for(let i=0;i<8;i++)R(600,250+i*62,480,46,PK,{r:6});
for(let j=0;j<5;j++){R(650+j*88,238,18,510,Y,{r:4,w:4});for(let i=1;i<9;i+=2)E(684+j*88,236+i*62,14,14,I,{s:0})}
B(1360,560,420,274,SL,'GPU',70,W);PL([1090,790,1220,790,1220,740,1352,740],RD,14,{a:1,b:1,z:36});T(1100,640,250,90,'đường ngắn,\nbus rất rộng',32,RD,{b:1,c:1});
[[250,1,'Die DRAM','xếp 4, 8, 12 hoặc 16 tầng',480],[420,2,'TSV','lỗ xuyên silicon nối các die',490],[590,3,'Chấm nối nhỏ','nằm giữa các die',520],[760,4,'Die đáy','tầng trệt của tháp',590]].forEach(q=>{num(96,q[0]+6,q[1]);T(166,q[0],330,52,q[2],36,I,{b:1});T(166,q[0]+50,360,80,q[3],29,I,{t:1})});
L(400,276,592,276,I,6,{a:1});L(280,450,640,450,I,6,{a:1});L(440,620,676,555,I,6,{a:1});L(330,794,592,794,I,6,{a:1});
T(1140,250,684,230,'Không cắm rời như thanh RAM: HBM được đóng gói chung với bộ xử lý',38,I,{b:1});num(480,857,5);
