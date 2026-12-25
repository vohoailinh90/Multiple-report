P2(3,1,'Từ lạnh đến nóng: bốn ý đầu tiên','Đi từ trái sang phải là nóng dần. Tên chất lạ sẽ được giới thiệu ở trang 8 đến 12.','Nguồn: [S6][S7] ý 1; [S6] ý 2; [S3][S11] ý 3; [S3][S4] ý 4');
L(96,640,1806,640,I,12,{a:1,z:34});
const h=['32,5% urea','-5 đến 25°C','Nước bay trước','từ ~133°C'],b=['Phần còn lại là nước. Kết tinh từ khoảng -11,5°C, nở khoảng 7%.','Khoảng giữ bình lâu dài. Hạn dùng tối thiểu 36/18/12/6 tháng, càng nóng càng ngắn.','Nước bay ở 20–100°C. Rồi urea nóng chảy ở 132–133°C.','Urea tách ra khí NH3 và HNCO, rồi ghép thành biuret. Nóng hơn nữa thì thành cặn bền.'];
for(let i=0;i<4;i++){const x=96+i*436;E(x+190,622,36,36,ZC['ABDG'[i]]);T(x,680,410,60,(i+1)+'. '+h[i],40,I,{f:1});T(x,744,404,190,b[i],30,I,{t:1})}
tank(176,300,230,300,.94,WA);R(186,498,210,92,U,{s:0,r:18});T(186,498,210,92,'urea\n32,5%',28,W,{b:1,c:1});T(186,350,210,60,'nước',32,W,{b:1,c:1});
tank(622,330,210,270,.8,WA);eye(727,480,150);R(560,250,334,60,W,{r:14});T(560,250,334,60,'giữ trong khoảng này',28,I,{c:1});
drop(1132,510,170,WA,1);for(let i=0;i<3;i++)L(1050+i*80,390,1050+i*80,290,WA,9,{a:1});T(1240,310,150,60,'hơi nước',30,WA,{b:1});
mol('U',1480,430,120,1);L(1548,390,1620,320,I,7,{a:1});L(1548,460,1620,520,I,7,{a:1});mol('N',1690,300,96,'NH3');mol('B',1706,540,110,1);
