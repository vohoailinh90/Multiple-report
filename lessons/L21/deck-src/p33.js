S('PAGE',33,I,H3,PU,'GPU cho AI đói dữ liệu, nên RAM phải xây thành tháp','HBM (high bandwidth memory): bộ nhớ băng thông cao. Nhà và tháp là ví dụ của người viết.','Nguồn: [S28]. So với RAM thường: người viết suy luận từ bus rộng',{k:1});
R(96,790,1728,16,'#4F6E73',{s:0,r:8});
B(110,600,180,190,SL,'GPU',44,W,{s:W});
for(let i=0;i<4;i++){const x=400+i*150;tri(x-10,626,130,60,TE,{s:W});R(x,686,110,104,LT,{s:W,r:0});R(x+38,730,34,60,I,{s:0,r:0})}
L(300,756,390,756,Y,6);T(300,520,700,80,'RAM thường: như dãy\nnhà trệt trải xa',32,W,{b:1,c:1});
L(1010,250,1010,900,'#4F6E73',5,{d:1});
B(1060,540,250,250,SL,'GPU',60,W,{s:W});tow(1420,290,250,500,8);
for(let i=0;i<8;i++)L(1318,560+i*30,1412,560+i*30,Y,12);
T(1060,250,340,220,'HBM: tòa tháp ngay sát GPU, lối đi ngắn, nhiều làn',34,W,{b:1});T(1684,290,140,200,'nhiều die (mảnh chip) DRAM xếp chồng',26,PK,{b:1});
B(96,830,850,100,LT,'RAM thường: xa hơn, ít làn hơn',36);B(1060,830,764,100,Y,'mỗi tháp 1024 làn; HBM4: 2048 làn (bit)',33);
