P2(8,1,'Urea không tự khử NOx, nó chỉ là kho chứa NH3','NH3 (amoniac) mới là chất khử. Cần hai bước để lấy NH3 ra khỏi urea.','Nguồn: [S6][S7] AdBlue; [S5] hai bước và cân bằng. ISO 22241, nhãn hiệu của VDA',1);
tank(110,330,300,470,.94,WA,{s:W});R(120,650,280,140,U,{s:0,r:18});T(120,650,280,140,'urea\n32,5%',40,W,{b:1,c:1});T(120,400,280,170,'nước\n(phần còn lại)',32,W,{b:1,c:1});T(80,830,360,90,'AdBlue, phun vào\nống xả nóng',30,W,{b:1,c:1});
L(430,560,520,560,'#FFC83D',11,{a:1,z:30});mol('U',620,560,170,'urea',W);
T(540,250,340,50,'1. Nhiệt bẻ đôi',36,'#FFC83D',{f:1});T(540,300,340,44,'nhiệt phân (thermolysis)',28,W);
L(712,500,850,410,W,9,{a:1});L(712,620,850,710,W,9,{a:1});mol('N',930,390,140,'NH3',W);mol('N',930,730,140,'HNCO',W);
T(1050,540,420,50,'2. Nước cắt tiếp',36,'#FFC83D',{f:1});T(1050,588,420,44,'thủy phân (hydrolysis)',28,W);
drop(1110,800,100,WA,1,W);T(1040,866,150,50,'+ nước',30,W,{b:1,c:1});L(1180,730,1290,730,W,9,{a:1});mol('N',1380,730,140,'NH3',W);mol('N',1530,730,120,'CO2',W);
L(1010,390,1290,390,W,9,{a:1});L(1400,650,1470,470,W,9,{a:1});R(1310,300,500,160,'#8FE3B0',{s:W});T(1330,310,460,140,'NH3 khử NOx\ntrong bộ SCR (khử xúc tác chọn lọc)',32,I,{b:1,c:1});
R(1290,830,530,100,'#FFB59A',{s:W});T(1310,830,490,100,'HNCO không kịp gặp nước là nguyên liệu của cặn',30,I,{b:1,c:1});
