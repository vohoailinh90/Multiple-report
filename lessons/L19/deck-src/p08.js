Q(8,2,0,'Làm bằng silicon: lúc dẫn điện, lúc không','Silicon là nguyên tố có trong cát, được làm rất tinh khiết rồi mới dùng.','[S1], [S5]');
const p=(x,w,f)=>R(x,330,w,90,f,{r:12});
D(96,226,420,80,'Dây đồng',46);p(96,420,'#D98A4B');AR(130,375,450,375,W,18);D(96,436,420,120,'luôn cho\nđiện chạy qua',40);
D(1404,226,420,80,'Nhựa',46);p(1404,420,GY);X2(1614,375,34);D(1404,436,420,120,'chặn\nđiện lại',40);
R(556,216,808,352,W,{sh:8});T(556,226,808,74,'Silicon: chất bán dẫn',50,X[2],{f:1,c:1});V(960,420,46,{n:4,m:4});D(576,490,768,70,'ở giữa: lúc cho qua, lúc chặn',42);
R(96,610,1728,322,W,{sh:8});T(130,630,700,70,'Pha một chút “gia vị”',48,X[2],{f:1});
Z(130,706,700,200,'Silicon tinh khiết dẫn điện kém.\nPha cực ít chất khác để chỉnh\nkhả năng dẫn điện.',40);
for(let i=0;i<9;i++)for(let j=0;j<5;j++){const o=i==8&&j==2;E(900+i*50,648+j*50,36,36,o?X[2]:'#B9C6CC',{w:3})}
PL([1336,766,1400,766],X[2],7);
Z(1416,686,390,130,'chất pha thêm,\nchỉ một chút',46,X[2]);Z(1416,826,390,84,'Hình minh họa:\nthật ra còn ít hơn nhiều',28);
