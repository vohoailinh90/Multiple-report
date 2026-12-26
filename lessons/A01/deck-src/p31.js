Z(31,'#ECE8FA',4,'Năm 2015: không thấy khác tính cách, trí tuệ chênh rất nhỏ','Rohrer và cộng sự, ba khảo sát quốc gia lớn. Hai cột vẽ đúng tỷ lệ trên thang 0–100%.','Nguồn: [S6]. 52%: so người từ các gia đình hai con khác nhau');
const c=(x,v,k,t)=>{R(x,240,170,500,W,{r:4,d:1,w:4});R(x,740-v*5,170,v*5,k,{r:4});T(x,740-v*5+16,170,90,v+'%',60,v>51?W:I,{f:1,c:1});T(x-30,750,230,76,t,28,I,{b:1,c:1,t:1})};
c(130,52,X[4],'Con đầu có IQ\ncao hơn con thứ');c(400,50,'#E9C46A','Đồng xu\nra mặt ngửa');L(96,490,640,490,'#D7263D',5,{d:1});
E(610,560,130,130,'#E9C46A',{sh:6});T(610,560,130,130,'50/50',34,I,{b:1,c:1});
T(800,226,1024,54,'Năm nét tính cách: không thấy khác theo thứ tự sinh',34,X[4],{b:1});
['Hướng ngoại','Ổn định cảm xúc','Dễ chịu','Tận tâm','Trí tưởng tượng'].forEach((t,i)=>{const y=292+i*72;R(800,y,1024,62,i%2?W:'#DCD5F3',{r:12,s:0});T(824,y,420,62,t,32,I,{b:1});E(1300,y+8,46,46,'#C75C5C',{w:4});L(1376,y+24,1424,y+24,I,7);L(1376,y+40,1424,y+40,I,7);E(1454,y+8,46,46,'#4B6FA8',{w:4});T(1530,y,280,62,'con đầu, con sau',28,I)});
T(800,672,1024,48,'Ai tham gia? Khối dài đúng tỷ lệ số người',30,X[4],{b:1});
[['Đức 10.457',418,'#B7AAE8'],['Mỹ 5.240',210,'#CFC6F1'],['Anh 4.489',180,'#E4DEF8']].reduce((x,[t,w,k])=>{R(x,730,w,92,k,{r:6});T(x,730,w,92,t.replace(' ','\n'),29,I,{b:1,c:1});return x+w+12},800);
B(96,850,1540,80,W,'IQ trung bình giảm khoảng 1,5 điểm mỗi bậc sinh: một phần mười độ lệch chuẩn',32,I,{r:16});
