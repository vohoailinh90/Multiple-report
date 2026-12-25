Z(21,2,1,'Hệ lưng giữ mục tiêu, hệ bụng canh bất ngờ','"Lưng" (dorsal): phía đỉnh đầu. "Bụng" (ventral): phía nền não.','[S13]. Sơ đồ minh hoạ, nhìn từ bên phải, mặt quay sang phải; hướng trên não ở L01');
const q=nao(560,250,800,'#E9E2D0',I,1),b='#8CCBF7';
L(...q(68,13),...q(40,11),X,26);L(...q(74,45),...q(36,41),b,26);
no(q,68,13,120,X);no(q,40,11,120,X);no(q,74,45,120,b);no(q,36,41,120,b);
R(96,240,400,260,X,{s:W});T(116,250,364,60,'HỆ LƯNG',40,W,{f:1});T(116,312,364,180,'Theo mục tiêu\n(top-down): chọn nhìn gì, phản ứng gì.',34,W,{t:1});
R(96,524,400,406,b,{s:W});T(116,536,414,60,'HỆ BỤNG',40,I,{f:1});T(116,600,364,326,'Theo kích thích\n(stimulus-driven): phát hiện điều liên quan, nhất là khi nổi bật, bất ngờ. Phần lớn nghiêng về bán cầu phải.',33,I,{t:1});
[[240,'vỏ trán trên',68,13],[590,'vỏ trán dưới',74,45]].forEach(([y,t,u,v])=>{B(1430,y,394,84,W,t,33);const [m,n]=q(u,v);L(1424,y+42,m+64,n,W,7,{a:1,z:24})});
B(590,800,350,100,W,'vỏ thái dương – đỉnh',31);L(760,794,...q(34.5,49.5),W,7,{a:1,z:24});B(705,410,350,64,W,'vỏ đỉnh trong rãnh',31,I,{r:12});
