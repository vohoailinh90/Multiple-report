Q(7,2,1,'Ba miền theo khả năng vào được ý thức','Hỏi một câu thôi: điều này có vào được ý thức không?','Nguồn: [S1][S2][S3]. Ba phòng không phải ba vùng não, không theo tỷ lệ');
R(96,226,1728,350,DE,{r:0,s:W});
R(1250,229,571,344,'#6B5A1C',{r:0,s:0});R(674,229,574,344,'#123F42',{r:0,s:0});R(99,229,573,344,'#231B45',{r:0,s:0});
phim(150,262,300,130,6,{s:W});canh(230,290,140,74,3,1);hop(200,410,330,162,{s:W,u:1.1});
R(662,229,24,344,KL,{r:0,s:W});khoa(674,420,1.3,KL,W);
L(690,266,1236,266,GO,7);[0,1,2].forEach(i=>anh(716+i*172,296,152,176,2,[2,1,0][i],{k:1,s:W}));
R(1238,229,24,110,KL,{r:0,s:W});R(1238,500,24,73,KL,{r:0,s:W});AR(1196,522,1290,522,YT,15);
den(1530,250,YT,{h:280,w:420,t:229,p:.4,s:W});anh(1436,366,188,196,1,1,{s:W});
[[96,VT,'Vô thức','unconscious (nghĩa động lực)','Bị một lực cản ngăn khỏi ý thức.','Một mong muốn khó chấp nhận: chỉ suy ra, không quan sát trực tiếp'],[674,TY,'Tiền ý thức','preconscious','Chưa có mặt, nhưng vào được khi có điều kiện.','Tên trường cũ: hỏi thì nhớ ra'],[1250,YT,'Ý thức','conscious','Điều đang được nhận biết.','Bạn biết mình đang đọc']].forEach(([x,c,a,e,b,v])=>{const w=x>1200?574:x>600?556:558;R(x,592,w,346,c,{r:12,s:W});T(x+24,598,w-48,64,a,48,I,{f:1});T(x+24,658,w-48,38,e,28,I);T(x+24,704,w-48,90,b,33,I,{b:1,t:1});L(x+24,804,x+w-24,804,I,3);T(x+24,812,w-48,116,'Ví dụ: '+v,29,I,{t:1})});
