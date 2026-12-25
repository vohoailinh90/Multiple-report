S('PAGE',21,I,H2,BL,'600 TBW nghĩa là mỗi ngày được ghi bao nhiêu?','Ví dụ trong nguồn: Samsung 970 EVO 1 TB, độ bền 600 TBW.','Nguồn: [S4]. 0,33: người viết tự tính, giả định bảo hành 5 năm',{k:1});
R(96,240,620,660,BL,{s:W});R(130,274,552,440,'#DCE7FB',{r:12});R(133,570,546,141,Y,{s:0,r:6});L(133,570,679,570,I,6,{d:1});
T(130,290,552,250,'0,33',190,I,{f:1,c:1});T(140,580,532,120,'khoảng 1/3 ổ, tức 330 GB\nmỗi ngày',38,I,{b:1,c:1});T(116,730,580,150,'Ổ 1 TB: ghi mức này suốt 5 năm mới chạm 600 TB',34,W,{b:1,c:1});
T(790,236,1034,50,'Phép tính: ra khoảng 0,33 lần ghi đầy ổ mỗi ngày',34,Y,{b:1});
B(790,300,250,130,Y,'600 TB\ntổng ghi',36);T(1040,300,70,130,'÷',60,W,{b:1,c:1});B(1110,300,190,130,W,'1 TB\ncỡ ổ',34);T(1300,300,60,130,'÷',50,W,{b:1,c:1});B(1360,300,210,130,W,'365\nngày',34);T(1570,300,60,130,'÷',50,W,{b:1,c:1});B(1630,300,194,130,W,'5\nnăm',34);
[['TBW','terabytes written','tổng số terabyte được phép ghi vào ổ',BL,W],['DWPD','drive writes per day','số lần ghi đầy ổ mỗi ngày',Y,I]].forEach((q,i)=>{const y=470+i*160;R(790,y,1034,138,W);B(790,y,240,138,q[3],q[0],48,q[4]);T(1060,y+10,740,50,q[1],30,'#3E565A');T(1060,y+58,740,64,q[2],34,I,{b:1})});
T(790,796,1034,110,'TBW không đổi thẳng ra chu kỳ ghi xóa của ô: bộ điều khiển có thể ghi vào NAND nhiều hơn dữ liệu máy gửi.',30,'#D9E8E6');
