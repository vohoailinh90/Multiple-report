Z(29,2,0,'Nhanh và chậm: từ mili giây đến vài giờ','Mỗi vạch dọc là một bậc thời gian; vị trí thanh là gần đúng.','[S6] thang thời gian; [S2] giao cảm; [S16] nhân lục, trục HPA');
const x=v=>560+v*165;[['1 mili giây',0],['1 giây',3],['1 phút',4.78],['1 giờ',6.56]].forEach(([t,v])=>{L(x(v),280,x(v),730,'#7C8C8E',5,{d:1});T(x(v)-110,226,220,50,t,30,I,{b:1,c:1})});
R(96,290,400,280,XL);T(112,300,368,260,'ĐƯỜNG THẦN KINH\nhệ giao cảm; nhân lục (cụm nơron noradrenaline lớn nhất trong não)',31,I,{b:1});
R(96,594,400,136,DL);T(112,600,368,124,'ĐƯỜNG HORMONE\ntrục HPA, cortisol',34,I,{b:1});
R(x(.25),304,120,110,BI);R(x(1.1),310,560,98,KE,{s:0});T(x(1.15),304,700,110,'điện thế hoạt động (xung nơron):\nvài mili giây',33,I,{b:1});
R(x(2.3),440,x(5.3)-x(2.3),124,BI);T(x(2.3)+10,442,x(5.3)-x(2.3)-20,120,'chất điều hòa thần kinh: hàng trăm mili giây đến vài phút',31,W,{b:1,c:1});
R(x(3.6),600,x(7.05)-x(3.6),124,D);T(x(3.6)+10,602,x(7.05)-x(3.6)-20,120,'hormone:\nvài giây đến vài giờ',36,W,{b:1,c:1});
R(96,762,850,170,VL,{w:4});T(120,768,804,158,'Đây là thang chung cho từng loại tín hiệu, không phải số đo riêng của phản ứng căng thẳng.',34,I,{b:1});
R(974,762,850,170,W,{w:4});T(998,768,804,158,'Hai đường không tách rời: nơron noradrenaline ở thân não cũng kích thích trục HPA.',34,I,{b:1});
