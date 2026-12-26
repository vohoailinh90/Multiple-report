S('PAGE',7,TOI,CG(1),X[1],'Những nút thắt trên sợi chỉ đời Freud','Sợi chỉ vẽ đúng tỷ lệ thời gian, từ 1856 tới 1939.','Mốc sau không có nghĩa là đúng hơn mốc trước. Nguồn ghi cạnh từng mốc',{k:1});
const x=a=>110+(a-1856)*20.6,Y=570;
for(let a=1860;a<=1930;a+=10){L(x(a),Y-16,x(a),Y+16,'#A9798A',4);if(a<1880||(a>1910&&a<1930))T(x(a)-40,Y+18,80,34,''+a,24,HG,{c:1})}
L(96,Y,1824,Y,TH,13);
const k=(a,u,X0,w,t,b)=>{L(x(a),Y,x(a),u?Y-78:Y+78,HG,5);got(x(a),Y,40);TX(X0,u?Y-272:Y+80,w,t,b,W,{k:'#FFB9A8',z:36,h:146})};
k(1856,1,96,300,'1856','Sinh ở Freiberg; năm 1860 tới Vienna [S11]');
k(1881,1,440,370,'1880–1882','Breuer điều trị người bệnh được gọi là Anna O. [S2]');
k(1885.5,0,400,350,'1885–1886','Học với Charcot ở Paris [S1][S3]');
k(1895,0,770,270,'1895','Cùng Breuer in Nghiên cứu về hysteria [S1]');
k(1899.5,1,840,320,'1899 / 1900','Giải mộng: viết năm 1899, sách ghi 1900 [S6][S12]');
k(1902,0,1050,360,'1902','Nhóm tối thứ Tư họp tại nhà Freud [S13]');
k(1909.5,1,1190,350,'1909 / 1910','Giảng ở Đại học Clark; năm sau in tiếng Anh [S7]');
L(x(1933),Y,x(1939),Y,'#FFB9A8',24);k(1939,0,1440,384,'1933–1939','Sách bị đốt; Áo bị sáp nhập, ông sang Anh; mất năm 1939 [S5][S11]');
M(96,640,190,254,FI.freud,{s:HG,r:8});ong(1640,340,110,140,TH,HG);
AC(902,'Max Halberstadt, khoảng 1921',1);
