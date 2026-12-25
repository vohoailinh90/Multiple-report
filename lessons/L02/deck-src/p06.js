S('PAGE',6,D,CC[1],c1,'Nơron nghe bằng sợi nhánh, nói bằng sợi trục','Ba phần chính: đầu vào, trung tâm, đầu ra.','Nguồn: [S1]',{k:1});
for(let i=0;i<7;i++){const y=250+i*100,x=130+(i%2)*60;L(x,y,640,560,DA,16);L(x+.26*(640-x),y+(560-y)*.26,x+70,y+(560-y)*.26+(i<4?-50:50),DA,10);kh(x,y,44)}
E(560,390,340,340,DA,{w:8});E(660,490,140,140,c1,{w:6});T(640,490,180,140,'NHÂN',34,W,{b:1,c:1});
R(894,532,560,56,W,{r:0});for(const x of [940,1110,1280])R(x,508,140,104,KA,{r:34});
for(const [x,y] of [[1640,380],[1700,560],[1640,740]]){L(1450,560,x,y,W,22);E(x-10,y-38,76,76,DA,{w:6})}
tia(1080,440,130);L(1160,450,1300,450,Y,10,{a:1,z:30});
Q(330,236,350,142,W,'Sợi nhánh','đầu vào chính',I,29);T(230,800,420,130,'Nhận thông tin từ hàng nghìn nơron khác',30,W,{b:1,c:1});
R(700,756,470,180,W,{sh:8});T(720,766,430,46,'Thân tế bào',32,I,{b:1});T(720,812,434,118,'Nhân giữ thông tin di truyền, điều khiển tổng hợp protein, cấp năng lượng',28,I,{t:1});L(730,752,730,734,W,6);
Q(1200,236,360,142,W,'Sợi trục','đầu ra chính',I,29);
R(890,632,430,92,W);T(904,636,402,84,'Bao myelin: lớp cách điện, giúp tín hiệu chạy nhanh hơn',28,I,{c:1});
T(1230,820,594,120,'Nút tận cùng: đầu mỗi nhánh, nơi tạo synapse với nơron khác',30,W,{b:1,c:1});L(1640,814,1640,786,W,6,{a:1});
