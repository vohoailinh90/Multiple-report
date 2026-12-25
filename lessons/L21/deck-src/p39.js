S('PAGE',39,B4,H4,SL,'Gạt công tắc tắt điện: ai quên, ai nhớ?','Bay hơi (volatile) là quên khi mất điện. Mỗi khối kèm lý do nó nhanh hay rẻ.','Nguồn: [S4][S20][S21][S22][S23][S28]',{});
R(870,330,180,360,I,{r:90});E(890,526,140,140,Y);T(870,350,180,60,'BẬT',34,'#8FA3A6',{b:1,c:1});T(890,526,140,140,'TẮT',36,I,{b:1,c:1});
T(96,236,680,60,'Quên sạch',44,RD,{f:1,c:1});T(1144,236,680,60,'Vẫn nhớ',44,BL,{f:1,c:1});
[['Cache SRAM','nhanh: nằm ngay trong CPU'],['RAM (DRAM)','gọn, rẻ hơn SRAM trên mỗi bit'],['HBM','nhanh: sát GPU, bus rất rộng']].forEach((q,i)=>{const y=310+i*150;R(96,y,680,130,'#FFFFFF',{d:1,w:5});T(120,y+10,632,56,q[0],36,I,{b:1,c:1});T(120,y+64,632,50,q[1],30,'#3E565A',{c:1})});
[['SSD','nhanh: không có\nbộ phận chuyển động',BL,W],['HDD','rẻ và lớn, nhưng\nphải chờ đĩa quay',OR,I],['Băng từ','cất lâu dài, đọc tuần tự',LO,I],['Optane','Intel đã ngừng\nkinh doanh',GR,I]].forEach((q,i)=>{const y=310+i*112;R(1144,y,680,98,q[2]);T(1168,y,200,98,q[0],36,q[3],{b:1});T(1370,y+4,440,90,q[1],29,q[3])});
L(860,560,786,560,RD,10,{a:1,z:30});L(1060,560,1134,560,BL,10,{a:1,z:30});
R(96,794,1728,140,W,{sh:8});T(130,804,1660,120,'Mẹo rẻ của SSD: nhét nhiều bit vào một ô (QLC). Đổi lại, ghi chậm hơn và mòn nhanh hơn.',36,I,{b:1,c:1});
