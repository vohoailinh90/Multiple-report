P2(15,2,'Rã đông: phần nổi đã có nguồn, phần chìm chưa có số','Thiếu số không có nghĩa là thiếu vấn đề. Kỹ sư cần số của chính hệ thống mình.','Nguồn: [S13] sưởi, xả; [S6] cuộn sưởi; [S16] Bosch; [S15] mô phỏng rã đông');nac('A');
R(96,520,1728,424,'#7FB6F2',{r:0,s:0});G(420,226,1080,714,6,IC);L(96,520,1824,520,WA,10);
T(470,330,980,50,'Có nguồn',40,I,{f:1,c:1});T(500,390,920,120,'Bình, ống, bơm cần sưởi. Khi tắt máy: xả hết\nhoặc dùng thiết kế chịu băng.',32,I,{b:1,c:1});
T(470,540,980,50,'Chưa xác nhận',40,I,{f:1,c:1});
['Thời gian rã đông: EU buộc ước lượng, bài chưa có số phút','Dung dịch cư xử ra sao khi lạnh sâu dưới -11,5°C','Cần công suất sưởi bao nhiêu'].forEach((t,i)=>uk([540,540,680][i],596+i*84,[840,840,560][i],72,t,28));
R(96,250,380,230,W,{sh:8});T(118,262,340,206,'Cuộn sưởi chạm AdBlue: tránh quá nhiệt cục bộ, vì sinh thêm NH3 và CO2',30,I,{b:1});
R(1444,250,380,230,W,{sh:8});T(1466,262,340,206,'Bosch: bộ lọc chịu băng nhờ phần tử bù nén được',30,I,{b:1});
eye(960,284,90);T(1540,560,280,120,'Mặt nước: ranh giới\ngiữa có số và chưa',28,I,{b:1,r:1});
