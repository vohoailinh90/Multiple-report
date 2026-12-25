P2(27,3,'Vùng E không có vạch ranh giới sắc nét','Năm mốc trên cùng một trục, vẽ đúng tỷ lệ từ 125 đến 205°C.','Nguồn: [S3] 132–133, 140–180°C; [S6] ~180°C; [S4] 185 và dưới 200°C');nac('E');
const X=t=>120+(t-125)*21,y=720;R(X(125),y-20,X(205)-X(125),40,ZC.E,{r:20});for(let t=130;t<=200;t+=10){L(X(t),y-20,X(t),y+20,I,4);T(X(t)-60,y+26,120,44,t+'°C',28,I,{b:1,c:1})}
for(let i=0;i<8;i++)R(X(140)+i*105,680-(i+1)*26,105,(i+1)*26,'#FFC83D',{r:0,w:3});T(X(140)+10,440,560,110,'140–180°C: tốc độ phân hủy\ntăng gần như tuyến tính',32,I,{b:1});
L(X(132.5),y-20,X(132.5),420,U,9);mol('U',X(132.5),380,110,1);T(96,226,440,96,'132–133°C: nóng chảy và bắt đầu phân hủy',32,I,{b:1,c:1});
L(X(180),470,X(180),400,WA,9);drop(X(180),340,100,WA,1);T(X(180)-330,250,270,140,'~180°C: ngưỡng thủy phân trong ống xả',32,I,{b:1,r:1});
L(X(185),y-20,X(185),500,BI,9);mol('B',X(185)+36,450,96,1);T(X(185)+110,232,334,190,'185°C: urea thành\nbiuret rồi cyanuric\nacid (mô phỏng)',32,I,{b:1});mol('C',X(185)+240,450,92,1);L(X(185)+116,450,X(185)+176,450,I,7,{a:1});
R(X(125),808,X(200)-X(125),60,U);T(X(125),808,X(200)-X(125),60,'dưới 200°C: cặn chủ yếu vẫn là urea',32,W,{b:1,c:1});
T(96,884,1540,54,'Phân hủy xảy ra ở mặt tiếp xúc khí–lỏng, nên kích thước chén thí nghiệm cũng làm đổi tốc độ.',28,I);
