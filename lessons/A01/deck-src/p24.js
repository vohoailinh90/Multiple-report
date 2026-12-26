Z(24,'#1E2A47',3,'Năm chỗ đặt trọng tâm khác nhau','Trọng tâm, không phải tất cả. Cột Freud chủ yếu dựa vào hai văn bản 1910 và 1914.','Nguồn: [S1][S2][S3][S4][S5]. Đi-văng: nếp quen của phân tâm học',1);
R(96,222,700,54,FR,{r:12,s:V,w:3});T(96,222,700,54,'FREUD',32,W,{b:1,c:1});R(1124,222,700,54,AD,{r:12,s:V,w:3});T(1124,222,700,54,'ADLER',32,W,{b:1,c:1});
[['Nhìn về đâu?','Xuống dưới: điều\nđã bị đẩy đi [S3]','Lên trước: mục tiêu đang\nhình dung [S1][S4]'],['Điều gì\nđẩy ta?','Lực tính dục va với\nđòi hỏi khác [S2][S3]','Vượt cảm giác\nthua kém [S4][S5]'],['Ý thức và\nvô thức?','Có cửa, có người\ncanh [S3]','Một khối,\nkhông chia đôi [S5]'],['Người khác\nở đâu?','Xung đột bên trong\nlà trung tâm','Gia đình, xã hội\nlà trung tâm [S4]'],['Ngồi thế nào\nkhi chữa?','Người bệnh nằm\nđi-văng','Ngồi đối diện,\nngang hàng [S4]']].forEach(([q,a,b],i)=>{const y=288+i*132;R(96,y,1728,120,i%2?'#2C3B60':'#35466F',{r:14,s:0});E(810,y+4,300,112,KE);T(820,y+8,280,104,q,30,I,{b:1,c:1});T(290,y+8,500,104,a,32,'#FBD9E1',{b:1});T(1290,y+8,520,104,b,32,'#CDEFEF',{b:1})});
const y=i=>348+i*132;
L(190,y(0)-44,190,y(0)+30,'#F3A6B8',14,{a:1,z:40});co(1180,y(0)+48,88,70);
L(130,y(1),172,y(1),'#F3A6B8',14,{a:1,z:36});L(256,y(1),214,y(1),'#F3A6B8',14,{a:1,z:36});gay(1170,y(1)-42,1240,y(1)+46,12);
R(160,y(2)-48,66,98,'#8B5A2B',{r:4,s:V});E(204,y(2)-4,12,12,KE,{s:0});da(1204,y(2)+50,110,104);
E(148,y(3)-46,92,92,DD,{s:V});L(172,y(3)-20,214,y(3)+20,FR,8,{a:1,b:1,z:20});for(const i of [0,1,2])E(1140+i*38,y(3)-34+(i%2)*18,50,50,DD,{s:V});
R(130,y(4)-4,130,30,'#C2476C',{r:10,s:V});R(130,y(4)-36,34,60,'#C2476C',{r:10,s:V});E(168,y(4)-34,30,30,DD,{s:V});R(196,y(4)-22,60,18,W,{r:9,s:V});
for(const [x,f] of [[1156,1],[1252,-1]]){E(x-15,y(4)-48,30,30,DD,{s:V});R(x-15,y(4)-16,30,40,f>0?AD:'#E8B23A',{r:8,s:V});R(x-22,y(4)+24,44,10,GO,{r:3})}
