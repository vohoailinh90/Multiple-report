S('PAGE',15,I,H2,BL,'Ba cách để SSD đỡ phải chờ','Bộ đệm: chỗ để tạm cho nhanh. Ba loại này nằm ở ba nơi khác nhau.','Nguồn: [S4]. Ghi nhanh rồi chậm lại: người viết suy luận từ cơ chế',{k:1});
[['DRAM cache','có chip riêng trên ổ'],['HMB','ổ mượn một phần RAM\ncủa máy'],['SLC cache','ghi nhanh vào vùng\n1 bit trước']].forEach((q,i)=>{const y=236+i*236;R(96,y,1728,212,W);R(96,y,430,212,[TE,PU,BL][i]);T(120,y+20,382,70,q[0],42,W,{f:1});T(120,y+92,382,100,q[1],29,W,{t:1})});
R(570,258,660,168,LB);T(590,262,200,50,'SSD',30,I,{b:1});B(740,284,190,116,TE,'DRAM',34,W);B(1000,284,190,116,I,'NAND',34,W);L(940,342,990,342,I,10,{a:1,b:1});
T(1270,250,530,184,'Giữ bảng ánh xạ địa chỉ: biết ngay dữ liệu nằm ở ô nào.',32,I,{b:1});
R(570,494,240,168,LB);T(570,500,240,60,'SSD',30,I,{b:1,c:1});R(620,570,140,70,W,{d:1,r:8});T(620,570,140,70,'không\nDRAM',24,I,{c:1});
R(990,494,240,168,LT);T(990,500,240,60,'RAM của máy',30,I,{b:1,c:1});B(1030,566,160,80,PU,'mượn',30,W);L(820,605,1020,605,PU,12,{a:1,b:1,z:32});
T(1270,486,530,184,'HMB (host memory buffer): ổ rẻ hơn mà vẫn đọc khá tốt.',32,I,{b:1});
R(570,730,660,168,LB);for(let i=0;i<3;i++)fol(590+i*16,772+i*14,90);R(730,750,150,128,Y);T(730,750,150,128,'1 bit\nnhanh',30,I,{b:1,c:1});R(990,750,220,128,BL);T(990,750,220,128,'nhiều bit\nchậm hơn',30,W,{b:1,c:1});L(888,814,980,814,I,10,{a:1});
T(1270,722,530,184,'Vì vậy có ổ ghi rất nhanh lúc đầu rồi chậm lại khi ghi liên tục nhiều.',32,I,{b:1});
