Z(28,2,1,'Từ V1, hình ảnh được xử lý theo từng đặc điểm','Năm ví dụ giáo trình nêu, không phải năm bước nối tiếp nhau.','[S1]. Sơ đồ minh hoạ');
R(96,430,400,300,CM);R(112,446,368,268,CM,{d:1,w:3});TB(116,462,360,90,'V1',72,I);T(116,540,360,170,'nơi tín hiệu từ mắt\nvào vỏ não',36,I,{c:1});
['Màu','Cạnh','Hướng','Kết cấu','Chuyển động'].forEach((t,i)=>{const y=234+i*142;Y(500,520+i*30,896,y+62,U,9,{b:1,z:30});R(900,y,440,124,W);TB(910,y,420,124,t,44,I)});
[RE,TD,'#5DB4EC'].forEach((c,i)=>E(1390+i*110,248,96,96,c));
R(1390,390,150,96,W,{r:0});R(1540,390,160,96,I,{r:0});
[0,40,90].forEach((d,i)=>{const a=d*Math.PI/180,c=50*Math.cos(a),s=50*Math.sin(a);L(1440+i*110-c,580+s,1440+i*110+c,580-s,W,12)});
TB(1380,660,330,56,'● ● ● ● ●',44,VO);TB(1380,706,330,56,'● ● ● ● ●',44,VO);
E(1390,822,80,80,TD);Y(1490,862,1700,862,W,12);
T(96,770,560,166,'Mũi tên hai đầu: các vùng thị giác nối nhau hai chiều, có cả tín hiệu phản hồi đi ngược.',34,W);
