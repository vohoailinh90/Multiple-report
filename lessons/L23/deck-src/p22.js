Q(22,6,'Gộp: tìm tên nhánh, rồi gõ lệnh','');
TM(96,186,960,560);CM(196,262,820,'git branch',50);SG(146,300,1);
[['+','lan/bang-gia-1'],['+','lan/bang-gia-2'],['*','main']].forEach(([a,b],i)=>{const y=356+i*76;if(i==1)R(240,y,410,70,'#24513A',{r:12,s:GO,w:5});Z(196,y,50,70,a,48,i==2?SA:'#C9D2DE');Z(256,y,600,70,b,48,W)});
CM(196,630,840,'git merge TEN-NHANH',54);SG(146,670,2);
[[200,120,'Dấu + không thuộc về tên','#EEF2F6',391,620],[348,120,'Tìm tên có chữ bang-gia-2',GO,467,664],[492,128,'Dấu * chỉ nơi bạn đứng:\nphải là main hoặc master',SA,543,400]].forEach(([y,h,t,f,b,a])=>{PL([a,b,1076,b,1076,y+h/2,1110,y+h/2],I,12);PL([a,b,1076,b,1076,y+h/2,1110,y+h/2],f,6);B(1114,y,710,h,f,t,42,I,{r:20,sh:8})});
B(1114,644,710,102,W,'Thay TEN-NHANH bằng tên ấy',42,I,{r:20,sh:8});
R(96,780,790,164,GO,{r:24,sh:8});D(96,788,790,60,'Lan gõ:',40);D(96,848,790,80,'git merge lan/bang-gia-2',50);
OK(920,806,736,138,'Hiện Fast-forward và index.html',42);
