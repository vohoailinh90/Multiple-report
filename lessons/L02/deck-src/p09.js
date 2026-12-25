S('PAGE',9,b1,CC[1],c1,'Glia: đội bảo trì của con đường điện','Tế bào thần kinh đệm (glia) không phải nơron, nhưng hỗ trợ thiết yếu cho nơron.','Nguồn: [S1]. Đội bảo trì là phép so sánh');
R(96,560,1728,70,W,{r:0});tia(1000,480,150);L(1080,490,1180,490,Y,12,{a:1,z:32});
// lợp mái
R(130,530,190,130,KA,{r:34});R(360,530,190,130,KA,{r:34});R(320,400,190,130,KA,{r:34,a:-14});kh(230,440,150,GL);L(280,470,330,480,I,10);
// quét
kh(790,740,150,GL);L(860,700,930,800,GO,16);R(890,796,90,44,GO,{r:6,a:-30});for(const [x,y] of [[1000,850],[1040,810],[1075,860],[1030,890]])G(x,y,34,34,5,XA,{w:3});
// tiếp tế
R(1290,860,534,60,'#8E3B52',{r:0});T(1300,860,440,60,'mạch máu',28,W,{b:1});kh(1660,740,150,GL);R(1520,730,84,64,W,{r:8});L(1562,722,1562,642,I,9,{a:1});
const t=(x,y,w,a,b)=>{T(x,y,w,48,a,36,c1,{b:1});T(x,y+50,w,78,b,29,I,{t:1})};
t(96,232,560,'1 · Cách điện','Tạo bao myelin quấn quanh sợi trục');
t(1230,232,590,'3 · Tiếp tế','Mang dinh dưỡng từ mạch máu, giúp điều hòa ion trong dịch quanh tế bào');
T(500,850,470,48,'2 · Dọn dẹp',36,c1,{b:1});T(500,898,480,44,'mảnh vỡ của nơron chết',29,I);
B(96,690,370,230,W,'Theo mô tả nhập môn: glia không dẫn tín hiệu điện, không tham gia giao tiếp giữa các tế bào.',28,I,{sh:8});
