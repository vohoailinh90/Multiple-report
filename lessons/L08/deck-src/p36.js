Z(36,3,1,'Tên thùy chỉ nói chỗ, không nói hết việc','Vì sao hiểu lầm dễ nảy sinh: ta đọc nhãn vị trí thành nhãn công việc.','[S1] [S3] [S6] [S8]. Cách gom là của người viết');
MA(96,330,420,300,CM,'');R(180,250,250,130,W,{a:-5});TB(180,250,250,130,'THÙY CHẨM',36,I);TB(110,430,392,180,'Một cái tên\nghim trên mảnh vải',38,I);
Y(516,420,700,330,DI,14);Y(516,520,700,600,RE,14);
MA(704,240,520,190,DI,'Đọc đúng: nhãn vị trí,\ncho biết nó ở đâu',40);
R(704,510,520,190,W,{s:RE,w:8});TB(790,520,420,170,'Đọc nhầm: chỗ này làm đúng một việc',40,I);XX(720,530,20);
TB(1300,236,524,60,'Ba nguồn làm lung lay:',38);
[['Nhìn: xử lý ở\ncả ba thùy [S3]',CM],['Tiếng nói: hai dòng,\ngiả thuyết [S8]',TD],['Nhận mặt: còn\ntranh luận [S6]',TD]].forEach(([t,c],i)=>{const y=310+i*140;MA(1370,y,454,122,c,t,33);Y(1366,y+61,1228,560+i*40,W,8,{z:26})});
R(96,770,1728,160,DA,{d:1,s:W});TB(126,780,1668,140,'“Có tranh luận” không có nghĩa là “không có bằng chứng”:\nở cả tiếng nói và nhận mặt vẫn có bằng chứng.',40);
