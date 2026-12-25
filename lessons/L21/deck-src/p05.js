S('PAGE',5,B1,H1,OR,'Mở nắp máy: thứ nào nằm ở đâu?','Bo mạch chủ như mặt sàn văn phòng (so sánh): mỗi thành phần có một chỗ riêng.','Sơ đồ rút gọn của người viết, không đúng tỷ lệ',{cx:I});
R(96,236,1130,700,'#BFDCCB',{sh:8});T(120,250,500,40,'Bo mạch chủ',28,I,{b:1});
cpu(180,350,220);num(132,310,1);T(130,592,330,80,'CPU, mang theo\ncache SRAM',30,I,{b:1,c:1});
for(let i=0;i<4;i++){R(560+i*62,330,42,250,TE,{r:6});for(let j=0;j<3;j++)R(569+i*62,350+j*76,24,54,I,{s:0,r:4})}
L(424,460,552,460,TE,12,{a:1,b:1});num(512,300,2);T(530,592,300,80,'RAM cắm khe\nDIMM',30,I,{b:1,c:1});
R(890,380,280,84,BL,{r:8});for(let i=0;i<3;i++)R(912+i*84,398,64,48,I,{s:0,r:4});num(846,346,3);T(860,480,340,80,'SSD NVMe cắm\nkhe M.2',30,I,{b:1,c:1});
R(160,730,1000,170,RD);num(118,700,5);B(190,755,170,120,W,'GPU',36);for(let i=0;i<3;i++)R(384+i*70,755,54,120,PK,{r:6});T(610,740,530,150,'Card đồ họa cắm khe PCIe, mang bộ nhớ riêng: GDDR hoặc HBM',31,W,{b:1});
R(1370,250,390,330,'#E3E9E8',{sh:8});plat(1520,415,130);L(1700,520,1580,440,I,16);E(1680,500,44,44,OR);num(1328,226,4);
PL([1226,650,1300,650,1300,530,1364,530],OR,16);T(1366,600,440,90,'HDD (và SSD SATA)\nnối bằng cáp SATA',30,I,{b:1,c:1});
B(1290,730,534,190,W,'Bộ nhớ ở 1, 2, 5: tắt điện là mất\nỔ ở 3, 4: vẫn còn dữ liệu',28,I,{sh:8});
