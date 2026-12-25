Q(23,3,T3,'Đưa chìa cho một Bot là đưa cho cả đội','Màn hình riêng chỉ là chỗ làm việc, không phải ranh giới bảo mật.','Nguồn: [S4][S5][S16]. Câu tiêu đề: người viết diễn đạt lại');
pe(120,300,170);T(96,480,220,50,'Bạn',36,I,{b:1,c:1});ky(330,330,170);T(300,410,250,86,'Đăng nhập giao cho Bot A',30,I,{b:1,c:1});ar(520,360,632,360,C3);
R(640,226,1184,500,W,{s:C3,w:9,r:26});
[0,1,2].forEach(i=>{const x=670+i*382;R(x,256,362,240,T1,{d:1,r:16});bt(x+30,290,160);T(x+200,290,150,160,'Bot '+'ABC'[i],38,I,{b:1})});
R(670,560,1126,140,Y,{r:16});ky(700,594,150);T(880,566,900,128,'Ngăn kéo chung: mọi đăng nhập, mọi file, cả phiên trình duyệt đã đăng nhập',35,I,{b:1});
[0,1,2].forEach(i=>L(851+i*382,499,851+i*382,557,C3,8,{a:1,b:1,z:15}));
T(96,560,500,150,'Bot B và Bot C cũng dùng được chiếc chìa đó',36,C3,{b:1});
R(96,766,1728,166,C3,{r:20});T(130,772,420,154,'Vậy nên làm:',40,W,{b:1});
['Chỉ cấp quyền\ntối thiểu','Tự tay giao\nđăng nhập','Đặt luật\nAsk first hẹp','Thu quyền\nở phía nguồn'].forEach((t,i)=>B(420+i*346,786,330,126,W,t,33,I,{s:0}));
