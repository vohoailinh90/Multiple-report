S('PAGE',37,I,H3,PU,'CXL: hết khe RAM thì kê thêm bàn qua đường PCIe','Compute Express Link: CPU dùng được bộ nhớ nằm trên thẻ cắm. Bàn là cách so sánh.','Nguồn: [S32]. Thứ tự nhanh chậm: người viết suy luận, bài không có số độ trễ',{k:1});
cpu(130,400,220);desk(96,640,470,190);fol(410,560,120);T(96,840,470,50,'RAM trong khe DIMM',33,LT,{b:1,c:1});
R(580,520,250,70,'#6B7F83',{r:6});L(590,555,770,555,W,8,{a:1,z:26});T(570,440,270,76,'chạy trên tầng\nvật lý của PCIe',29,W,{b:1,c:1});
desk(850,640,420,190,PU);for(let i=0;i<4;i++){R(885+i*92,500,72,140,LV,{r:6});R(899+i*92,520,44,70,I,{s:0,r:4})}T(850,840,420,50,'Thẻ nhớ CXL',33,LV,{b:1,c:1});
L(1290,730,1450,730,W,8,{a:1,z:26,d:1});cab(1480,500,270,330,4);T(1450,840,330,50,'SSD',33,LB,{b:1,c:1});
T(860,236,430,240,'Samsung công bố từ 2021: module mở rộng 128 GB, dựa trên DDR5',34,Y,{b:1});
R(1340,236,484,220,W);T(1360,244,444,204,'Giao thức giữ bộ đệm nhất quán: CPU và thiết bị luôn thấy cùng một dữ liệu',32,I,{b:1});
L(150,916,1770,916,Y,8,{a:1,z:30});T(96,236,420,130,'Gần thì nhanh nhất,\ncàng xa càng chậm',34,W,{b:1});
