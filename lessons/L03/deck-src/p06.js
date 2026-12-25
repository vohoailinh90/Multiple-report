Z(6,1,DA,'Đưa đúng cửa, hay tỏa ra cả vùng?','Khác nhau ở cách truyền tin, không phải ở hai danh sách phân tử tách rời.','Nguồn: [S12]');
R(96,230,800,700,'#24505C',{s:W});T(116,240,760,60,'Synapse "cổ điển"',38,W,{b:1,c:1});
R(296,316,400,130,W,{r:30});T(296,320,400,70,'nơron trước',30,I,{b:1,c:1});R(296,600,400,120,W,{r:30});T(296,650,400,60,'nơron sau',30,I,{b:1,c:1});
for(let i=0;i<5;i++){const x=340+i*78;E(x-14,410,28,28,CC[0],{w:3});L(x,456,x,560,W,7,{a:1,z:26});R(x-20,582,40,34,CC[0],{r:6,w:3})}
['nhanh','một chiều','đích sát bên'].forEach((t,i)=>B(120+i*256,764,240,66,W,t,30,I,{r:33}));T(116,842,760,70,'rất ít tràn sang synapse bên cạnh',30,W,{c:1});
R(936,230,888,700,'#24505C',{s:W});T(956,240,848,60,'Neuropeptide',38,W,{b:1,c:1});
E(1090,316,580,420,'#3A6C78',{s:CC[7],d:1});B(1290,466,180,110,CC[7],'điểm\nthả ra',30,I);
[[1130,350],[1560,350],[1110,590],[1570,600],[1340,640],[1340,326]].forEach(([x,y])=>E(x,y,86,76,W));
for(let i=0;i<14;i++){if(i==3)continue;const a=i*.449+.2,r=i%2?.62:.42;E(1366+260*r*1.15*Math.cos(a),508+190*r*1.1*Math.sin(a),24,24,CC[7],{w:3})}
['chậm','kéo dài','cả một vùng'].forEach((t,i)=>B(970+i*278,764,262,66,W,t,30,I,{r:33}));T(956,842,848,70,'hơi giống hormone; nhiều chất ban đầu được mô tả là hormone',28,W,{c:1});
