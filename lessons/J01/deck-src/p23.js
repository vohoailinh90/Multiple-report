Z(23,'#1B2A33',4,'Năm bước từ giấc mơ tới một câu hỏi tốt','Bước 4 hay bị bỏ qua: nhìn lại đời thật trước khi giải thích.','Nguồn: [S8]. Năm bước do bài đặt ra, không phải quy trình của Jung; chưa được chứng minh',1);
R(0,500,1920,446,'#2F5878',{s:0,r:0});
const a=[[260,740,'TÔI TIN','“Tôi luôn điềm tĩnh”',GI],[610,620,'KHÔNG KHỚP','mơ mình đập phá đồ đạc',QH],[960,740,'HỎI','phần nào của tôi chưa\nđược nhìn thấy?',RI],[1310,620,'SO VỚI ĐỜI THẬT','có ai lấn át tôi?\ntôi ngủ đủ không?',YT],[1660,740,'SỬA CÁCH HIỂU','có lẽ tôi cũng biết giận,\ncần nói ra sớm hơn',TO]];
a.forEach(([x,y,t,b,c],i)=>{if(i<4){const d=a[i+1][1]-y;L(x+128,y+d*.3,x+224,y+d*.68,V,9,{a:1,z:28})}const r=i==3?300:260;E(x-r/2,y-55,r,110,c,{s:V,w:i==3?10:5});T(x-80+(i%3?0:50),y-50,160,100,''+(i+1),60,I,{f:1,c:1});
if(y>650)T(x-180,y+62,360,44,t,30,W,{b:1,c:1});else T(x-180,y+66,360,44,t,30,YT,{b:1,c:1});});
a.forEach(([x,y,t,b],i)=>T(x-185,y+(y>650?102:110),370,b.includes('\n')?76:40,b,28,W,{c:1,t:1}));
ng(205,735,1.5,DUNG,'#E08A3C','');E(560,280,300,190,W,{w:5,s:V});E(470,440,60,46,W,{s:V});E(420,480,34,28,W,{s:V});T(580,290,260,170,'Mình… đập phá\nđồ đạc?',32,I,{b:1,c:1});
ng(1262,615,1.4,CHI,'#E08A3C','');R(1440,240,384,260,'#F4F7F8',{r:10,s:V});T(1460,250,344,240,'ĐỜI THẬT\nngủ: ?\ncãi nhau: ?\nbị lấn át: ?',34,I,{b:1});
