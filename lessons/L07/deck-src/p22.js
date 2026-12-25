S('PAGE',22,L7[3],CH[1],c2,'Một nhạc trưởng nhỏ, hai cách gửi hormone','Vùng dưới đồi (hypothalamus) điều khiển tuyến yên (pituitary gland) treo ngay bên dưới.','Nguồn: [S11]. Nhạc trưởng là hình so sánh');
R(560,232,800,130,M7[3],{sh:8,r:60});ga(3,640,297,110);T(716,240,620,114,'VÙNG DƯỚI ĐỒI\nvừa là mô thần kinh, vừa tiết hormone',30,W,{b:1});
R(900,366,120,90,'#7CC7BE',{r:0});T(1080,372,300,50,'phễu (cuống treo)',28);
E(590,440,370,310,'#F6B8A6',{w:6});E(960,440,370,310,'#BFE3DD',{w:6});
T(630,560,290,150,'THÙY TRƯỚC\ntự làm hormone',31,I,{b:1,c:1});T(1000,560,290,150,'THÙY SAU\nchỉ giữ và tiết',31,I,{b:1,c:1});
L(935,366,800,530,M7[0],12,{a:1,z:32,d:1});L(985,366,1120,530,M7[1],12,{a:1,z:32});
Q(96,400,430,350,W,'Gửi theo đường máu','Hormone giải phóng và ức chế đi qua hệ cửa tuyến yên. Thùy trước làm hormone điều khiển các tuyến khác.',I,30);
Q(1394,400,430,350,W,'Gửi theo sợi trục','Oxytocin và ADH (hormone chống bài niệu) đi dọc sợi trục xuống, rồi tiết vào máu.',I,30);
['💧 Mất nước','Vùng dưới đồi báo','Thùy sau tiết ADH','Thận giữ nước'].forEach((t,i)=>{const x=96+441*i,w=404;B(x,806,w,110,i%3?W:'#BFE3DD',t,30,I,{r:50});if(i<3)L(x+w+4,861,x+w+20,861,I,9,{a:1,z:24})});
