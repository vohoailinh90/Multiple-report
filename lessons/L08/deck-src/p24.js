Z(24,2,1,'Nửa đĩa thức ăn bên trái bị bỏ lại','Bỏ rơi nửa không gian (hemispatial neglect): mất nhận biết một bên.','[S1] [S9]. Sơ đồ minh hoạ');
E(110,250,540,540,W);E(170,310,420,420,KE,{w:3});L(380,260,380,780,RE,8,{d:1});
[[230,430,TD],[290,560,DI],[250,630,CM],[310,390,CM],[310,660,TD]].forEach(([x,y,c])=>E(x,y,62,56,c));
TB(110,800,270,56,'còn nguyên',36,TD);TB(390,800,270,56,'đã ăn',36);
TL(740,240,1084,300,'Đột quỵ vùng đỉnh sau bên phải có thể khiến người bệnh hành xử như thể nửa không gian bên trái không tồn tại',47);
const h=(x,k)=>{if(!k)G(x,560,240,170,3,W);R(k?x+120:x+20,680,k?100:200,140,W,{r:0});R(x+150,720,40,50,TD,{r:0});if(!k)R(x+50,720,40,50,TD,{r:0});if(k)PL([x+120,560,x+120,680,x+220,680,x+120,560],W,8)};
h(740);h(1080,1);Y(990,740,1160,740,U,12);TB(730,836,260,50,'tranh mẫu',34);TB(1140,836,220,50,'bản chép',34);
R(1420,570,404,340,NH,{s:W});TB(1440,584,364,312,'Cả hai hệ chú ý đều bị rối loạn [S9]. Nên đọc là lỗi chú ý và nhận biết (suy luận của người viết).',35,W);
T(96,890,1300,50,'Giáo trình cũng tả người bệnh như không nhận thấy nửa thị trường bên trái [S1].',32,W);
