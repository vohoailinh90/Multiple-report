S('PAGE',9,I,H1,OR,'SMR xếp track như lợp ngói: chứa nhiều, sửa chậm','Hai cách ghi lên mặt đĩa. Track là một vòng dữ liệu trên đĩa.','Nguồn: [S2]. Hợp với việc gì: người viết suy luận',{k:1,cx:I});
T(96,226,800,56,'CMR (ghi thường): mỗi track một chỗ',34,W,{b:1});T(1024,226,800,56,'SMR (ghi xếp chồng): track sau đè track trước',34,W,{b:1});
for(let i=0;i<4;i++){R(96,304+i*100,780,64,i==1?Y:OR,{r:10});}
T(96,404,780,64,'sửa đúng một track',32,I,{b:1,c:1});
for(let i=0;i<7;i++)R(1024+i*12,304+i*50,620,84,i<1?OR:i==1?Y:PK,{r:10});
T(1050,356,560,46,'sửa một track…',32,I,{b:1});T(1120,612,520,70,'…phải ghi lại cả chuỗi',32,I,{b:1});
PL([1668,378,1770,378,1770,642,1730,642],PK,12,{a:1,z:32});
L(960,240,960,920,'#4F6E73',5,{d:1});
R(96,740,800,180,W);R(1024,740,800,180,W);
T(330,752,540,156,'NAS: ghi ngẫu nhiên\nthường xuyên',34,I,{b:1});T(1258,752,540,156,'Backup: ghi một lần,\nít sửa',34,I,{b:1});
R(130,770,150,120,OR);for(let i=0;i<3;i++){R(144+i*42,784,32,92,LO,{w:4,r:4})}
fol(1070,776,130);fol(1086,796,130);
