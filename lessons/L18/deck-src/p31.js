P2(31,4,'Vùng G: ít cặn hơn, nhưng là loại lì nhất','Đáng ngại vì độ bền, không vì khối lượng. Chỉ thành cặn khi giọt tạo màng lỏng trên thành ống.','Nguồn: [S1] ~30%, ~24%, ~8%; [S4] ~250–260°C; [S3] thăng hoa; [S5] khí HNCO');nac('G');
R(96,858,1060,84,ST,{r:10});T(96,858,1060,84,'thành ống',30,I,{b:1,c:1});
for(let r=0;r<3;r++)for(let i=0;i<7-r;i++)mol(r==0&&i==5||r==1&&i==1?'A':'C',180+i*140+r*70,790-r*118,140,r==1&&i>1&&i<5||r==0&&i==5?1:0);
[430,620,810].forEach((x,i)=>{L(x,460-i%2*10,x,360,GS,10,{a:1,z:28});mol('N',x,300,96,'HNCO')});T(110,250,250,150,'Trên 300°C: thăng hoa (rắn thành khí)',30,I,{b:1});T(900,330,270,130,'1 cyanuric acid ⇌ 3 HNCO',30,I,{b:1});
T(1220,232,604,50,'Tổng chất rắn còn lại',36,I,{f:1});
[['275°C','~30%',30],['350°C','~8%',8]].forEach((q,i)=>{const y=296+i*84;T(1220,y,130,64,q[0],32,I,{b:1});R(1356,y,q[2]*11,64,CH[4],{r:8});T(1370+q[2]*11,y,130,64,q[1],36,I,{f:1})});
T(1220,470,604,80,'trong đó cyanuric acid ~24% ở 275°C',30,I,{b:1});
[['Cyanuric acid',CA,'bắt đầu phân hủy ~250–260°C'],['Ammelide',AM,'bền, đến ~360°C mới phân hủy'],['Melamine','#4A5B5E','rất ít, hết trên 300°C']].forEach((q,i)=>{const y=566+i*126;R(1220,y,604,112,W,{});R(1220,y,26,112,q[1],{r:0});T(1266,y+4,540,44,q[0],32,q[1],{b:1});T(1266,y+46,550,60,q[2],28,I,{t:1})});
