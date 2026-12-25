S('PAGE',42,SAN,C3,X3,'Mỗi việc nghiêng một kiểu, không việc nào là "kiểu người"','Quả bóng cho biết việc đó nghiêng về bên nào.','Nguồn: [S1][S7][S10]. Bóng chỉ hướng, không chỉ độ lớn',{k:1});
T(700,220,330,44,'Trái',32,'#A9C8FF',{b:1});T(1060,220,230,44,'Phải',32,'#7FE3D8',{b:1,r:1});
const k=(i,a,p,b)=>{const y=268+i*136;R(96,y,1728,122,W,{r:14});T(120,y+4,560,114,a,33,I,{b:1});R(700,y+38,297,46,LN,{r:0,w:4});R(997,y+38,297,46,RN,{r:0,w:4});R(985,y+26,24,70,CC,{r:6,w:4});p.forEach(v=>ball(997+v*200,y+61,66));T(1330,y+4,476,114,b,30,I)};
k(0,'Ngôn ngữ',[-1],'Nghiêng trái với đa số người [S1] [S10]');
k(1,'Mạng chế độ mặc định\n(mạnh hơn lúc nghỉ)',[-1],'Nghiêng trái [S10]');
k(2,'Chú ý bên ngoài',[1],'Nghiêng phải [S10]');
k(3,'Xúc giác, vận động',[-1,1],'Mỗi bên lo nửa người đối diện [S1]');
k(4,'Ức chế phản ứng',[],'Giả thuyết: vỏ dưới trán phải, đang tranh luận [S7]');
R(1160,838,74,74,W,{r:37,d:1,w:5});T(1160,838,74,74,'?',46,IN,{f:1,c:1});
