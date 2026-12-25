S('PAGE',17,b2,CH[1],c2,'Cortisol: thư báo căng thẳng, không phải chất xấu','Hồ sơ. Hormone steroid nhóm glucocorticoid, tạo ở tuyến thượng thận từ cholesterol.','Nguồn: [S1]; ký ức [S15]; chăm con, gây hấn [S2]; ngắn hạn [S14]');
[[610,400],[610,760],[1310,340],[1310,560],[1310,790]].forEach(([x,y])=>L(960,560,x,y,c2,10));
env(740,420,440,c2,'CORTISOL',54,W,{sh:10});
T(96,226,560,50,'Trong cơ thể',34,c2,{b:1});T(1270,226,554,50,'Đi cùng cảm xúc, hành vi',34,c2,{b:1});
R(96,290,514,250,W,{sh:8});ev(120,316,'S',100);T(240,304,350,220,'Tăng chuyển hoá carbohydrate; làm trung gian phản ứng căng thẳng',31,I,{b:1});
R(96,640,514,250,Y,{sh:8});R(140,676,100,80,c1,{s:0,r:14});tri(140,740,100,50,c1,{s:0,a:180});T(130,690,120,70,'✓',52,W,{b:1,c:1});T(270,654,322,220,'Ngắn hạn: bảo vệ cơ thể, giúp thích nghi',34,I,{b:1});
[['?','Ký ức xúc động: có tổng quan; người hay động vật chưa rõ',290],['N','Người mẹ chăm con: tương quan',510],['','Cũng tham gia gây hấn; mức bằng chứng: bài không nêu',730]].forEach(([k,t,y])=>{R(1270,y,554,180,W,{sh:8});if(k)ev(1290,y+40,k,100);T(1410,y+10,396,160,t,31,I,{b:1})});
T(690,740,540,120,'Trục căng thẳng và tác động lên cấu trúc não: bài L05',28,I,{c:1});
ev(1290,770,'?',100);
