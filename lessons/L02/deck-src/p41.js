S('PAGE',41,b4,CC[4],c4,'Bến đông khách thì mở thêm bến','Năm bước của LTP ở synapse dùng glutamate. Bến đò là phép so sánh.','Nguồn: [S1][S3]');
R(96,440,1728,60,NU,{r:0});R(96,500,1728,250,DA,{r:0});
const c=i=>96+i*346,r=(x,y,f)=>R(x,y,56,86,f,{r:8});
for(let i=0;i<5;i++)kh(130+i*62,i%2?430:380,52);tia(250,630,150);
r(520,460,'#8E7CC3');io(548,460,84,W,'Mg²⁺');L(590,420,640,340,I,8,{a:1});io(690,440,84,CA,'Ca²⁺');L(690,488,690,600,I,9,{a:1});T(390,552,270,50,'thụ thể NMDA',28,I,{b:1,c:1});
io(840,560,84,CA,'Ca²⁺');for(let i=0;i<3;i++){L(886+i*70,566+i*40,916+i*70,584+i*40,I,8,{a:1,z:20});E(920+i*70,570+i*40,40,40,c4)}
for(const x of [1160,1240,1320]){r(x,606,HC);L(x+28,600,x+28,520,I,9,{a:1})}T(1130,700,300,40,'thụ thể AMPA',28,I,{b:1,c:1});
for(const x of [1500,1570,1640,1710])r(x,460,HC);for(const x of [1528,1598,1668,1738])kh(x,430,50);L(1640,690,1640,560,EX,30,{a:1,z:70});
const t=(i,a,b)=>{R(c(i)+4,772,336-(i>3?4:0),i>3?172:172,W,{r:14});so(c(i)+16,784,i+1,c4);T(c(i)+80,780,252,62,a,29,c4,{b:1});T(c(i)+18,848,312,92,b,28,I,{t:1})};
t(0,'Dồn dập','nơron sau bị khử cực');t(1,'Gỡ chốt','magiê hết chặn NMDA, canxi vào');t(2,'Báo tin','canxi khởi động chuỗi tín hiệu');t(3,'Thêm bến','AMPA từ trong lên màng');t(4,'Lần sau','EPSP lớn hơn, dễ phát xung hơn');
T(96,226,1728,90,'Cơ chế còn chưa hiểu đầy đủ [S1]. Có thêm bằng chứng lượng chất dẫn truyền được thả ra cũng tăng [S3].',31,I,{b:1});
