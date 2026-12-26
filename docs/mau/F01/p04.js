S('PAGE',4,TOI,CG(1),X[1],'Sáu nút thắt trên sợi chỉ đời Freud','Sinh 1856, mất 1939. Đoạn chỉ dưới đây vẽ đúng tỷ lệ thời gian, từ 1880 tới 1939.','Nguồn: [S1][S2][S3][S5][S6][S7]. Theo thời gian, không phải ngày càng đúng',{k:1});
const x=a=>110+(a-1880)*28.8,Y=576;
for(let a=1880;a<=1930;a+=10){L(x(a),Y-18,x(a),Y+18,'#A9798A',4);if(a>1880)T(x(a)+8,Y+10,80,34,''+a,24,HG)}
L(96,Y,1824,Y,TH,13);
const k=(a,u,X0,w,t,b,h=100)=>{L(x(a),Y,x(a),u?Y-90:Y+90,HG,5);got(x(a),Y,46);const y=u?Y-88-52-h:Y+90;T(X0,y,w,52,t,40,'#FFB9A8',{b:1});T(X0,y+54,w,h,b,28,W,{t:1})};
k(1881,1,96,400,'1880–1882','Breuer điều trị người bệnh được gọi là Anna O.',110);
k(1885.5,0,130,380,'1885–1886','Freud học với Charcot ở\nParis: hysteria, thôi miên',110);
k(1895,0,530,330,'1895','Breuer và Freud in\nNghiên cứu về hysteria',80);
k(1899.5,1,700,360,'1899 / 1900','Sách Giải mộng:\nviết xong năm 1899,\nsách ghi năm 1900',110);
M(540,286,142,186,'file_5MEDJHM6FD8Y58B9QP3CB5ERPF',{s:HG,r:4,w:4});
k(1909.5,0,850,390,'1909 / 1910','Giảng ở Đại học Clark 1909,\nin tiếng Anh năm 1910',110);
M(1262,640,400,302,CLARK,{s:HG,w:4});
L(x(1933),Y,x(1939),Y,'#FFB9A8',26);k(1939,1,1290,540,'1933–1939','1933: sách bị Đức Quốc xã đốt\n1938: Áo bị sáp nhập, nhà bị lục soát\n1939: ông mất',110);
T(96,900,1140,40,'Ảnh: trang tên sách; Đại học Clark, 1909. Wikimedia Commons, phạm vi công cộng',22,HG);
