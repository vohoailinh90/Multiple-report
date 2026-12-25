P2(23,3,'Bốn việc chồng lên nhau quanh vùng D','Thanh dài là khoảng nhiệt độ, vạch là một mốc. Thanh nét đứt: nguồn không nêu điểm bắt đầu.','Nguồn: [S11] nước, kết tinh; [S3] 132°C; [S5] 133°C, phép tính hơi urea');nac('D');
const X=t=>620+t*4.8;R(X(70),232,60*4.8,650,ZC.D,{r:0,s:0});T(X(70),236,288,40,'vùng D',28,I,{b:1,c:1});for(let t=0;t<=250;t+=50){L(X(t),282,X(t),884,'#C9BC8C',4);T(X(t)-70,888,140,44,t+'°C',28,I,{b:1,c:1})}
const r=[['Nước bay hơi','20–100°C, đo bằng TGA (nung rồi cân)'],['Urea kết tinh','Nước bay nhanh, urea dồn vào lõi giọt'],['Urea nóng chảy','132°C (Tischer) hoặc 133°C (Bernhard, DSC)'],['Hơi urea','~120°C đủ thăng hoa lượng cần cho SCR']];
r.forEach((q,i)=>{const y=292+i*150;E(96,y+20,76,76,CH[3]);T(96,y+20,76,76,''+(i+1),38,I,{f:1,c:1});T(192,y,430,50,q[0],34,I,{f:1});T(192,y+48,420,84,q[1],28,I,{t:1})});
R(X(20),320,384,64,WA);T(X(20),320,384,64,'nước rời đi',30,W,{b:1,c:1});
R(X(20),470,1040,64,U,{d:1});T(X(20),470,1040,64,'thí nghiệm giọt: có tinh thể khi dưới 400°C',30,W,{b:1,c:1});L(1758,502,1800,502,U,10,{a:1,z:40});
L(X(132.5),606,X(132.5),690,U,14);mol('U',X(132.5)+70,650,84,1);T(X(132.5)+130,622,330,56,'chảy lỏng',30,I,{b:1});
L(X(120),756,X(120),840,GS,14);T(X(120)+24,740,600,116,'nhưng SCR ở 120°C không khả thi:\nphản ứng quá chậm',30,I,{b:1});
