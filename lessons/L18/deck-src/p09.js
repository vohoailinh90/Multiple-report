P2(9,1,'Hóa học của cả bài nằm trong cụm này','Một cụm SCR thật trên xe Hino. Ảnh chỉ để hình dung, không phải thiết kế được khuyến nghị.','Nguồn: [S6] trình tự; [S18] ảnh');
M(96,226,900,675,'file_0C50HVE765931SHY1A4Q0PH0A4');T(96,904,900,40,'Ảnh: z22, CC BY-SA 3.0, Wikimedia Commons [S18]',24,'#3E565A');
R(300,250,330,60,W,{r:14});T(300,250,330,60,'Cụm SCR sau tấm che',28,I,{b:1,c:1});L(465,316,480,440,'#FFC83D',12,{a:1,z:30});
R(640,740,340,96,W,{r:14});T(640,740,340,96,'Bình DEF, tên khác\ncủa AdBlue',28,I,{b:1,c:1});L(780,734,770,590,'#FFC83D',12,{a:1,z:30});
T(1060,224,760,50,'Bên trong, đi theo một giọt',36,I,{f:1});
const t=['Phun: AdBlue vào ống xả nóng','Nước bay hơi','Urea phân hủy thành NH3','NH3 gặp NOx trên chất xúc tác'];
L(1112,330,1112,790,I,9);t.forEach((s,i)=>{const y=330+i*138;E(1062,y-50,100,100,W);if(i==0)drop(1112,y-4,68,WA,1);if(i==1){drop(1112,y+8,50,WA);L(1094,y-18,1094,y-38,WA,6);L(1130,y-18,1130,y-38,WA,6)}if(i==2)mol('U',1112,y,64,1);if(i==3)mol('N',1112,y,70,'NH3');T(1190,y-50,630,100,s,32,I,{b:1})});
R(1062,836,762,104,'#FFB59A',{sh:8});T(1084,836,718,104,'Giọt chạm mixer hay thành ống dọc đường thì có thể để lại cặn',30,I,{b:1});
