Q(17,2,T2,'Không bán lẻ: Grok Bot nằm sẵn trong gói khác','Cách đếm lượng dùng khác nhau: một bể chung, hay hai đồng hồ riêng.','Nguồn: [S6][S11][S17]');
R(96,230,800,540,W,{sh:8});T(116,240,760,56,'The X Subscription',40,I,{b:1,c:1});T(116,292,760,48,'Một bể chung mỗi tuần',32,I,{c:1});
R(210,356,570,170,'#CFE8FF',{r:16});R(210,410,570,116,C1,{r:16});T(210,414,570,108,'Lượng dùng tuần này',34,W,{b:1,c:1});
['Cursor','App Grok','Grok Bot'].forEach((t,i)=>{const x=230+i*190;R(x+60,526,30,56,GR,{r:0});E(x+63,590,24,34,C1,{s:0});B(x-10,640,170,96,i==2?BO:CR,t,31)});
R(1024,230,800,540,W,{sh:8});T(1044,240,760,56,'Gói Cursor cũ, hoặc liên kết',40,I,{b:1,c:1});T(1044,292,760,48,'Hai đồng hồ riêng',32,I,{c:1});
[['App Grok','Xem trong\nứng dụng Grok',CR,-130],['Grok Bot','Xem ở\ntài khoản Cursor',BO,-50]].forEach(([a,b,c,g],i)=>{const x=1234+i*380,r=g*Math.PI/180;E(x-120,356,240,240,c,{w:8});A(x,476,86,-200,20,I,8);L(x,476,x+70*Math.cos(r),476+70*Math.sin(r),C3,9);E(x-12,464,24,24,I);T(x-110,508,220,60,a,33,I,{b:1,c:1});T(x-170,610,340,110,b,32,I,{c:1})});
R(96,806,1728,130,Y,{r:20});ic(2,140,806,130);T(310,812,1490,118,'Đã có một trong các gói này? Có thể bạn đã có Grok Bot. Kiểm tra trước khi trả thêm tiền (suy luận của người viết)',35,I,{b:1});
