Q(16,3,0,'Vì sao chọn những con này?','Khối 12 V xuống 5 V của máy tưới. Trị số là ví dụ tự tính.','[S4]');V4(9);
R(96,212,1728,66,DE,{r:12});[['Người phụ',290,300],['Trị số',640,260],['Vì sao',930,420],['Bỏ đi thì sao',1400,410]].forEach(([t,x,w])=>Z(x,212,w,66,t,38,W));
[['Bánh xe','cuộn cảm','100 µH\nloại 3 A','đủ nặng để\ndòng chảy êm','thay bằng dây:\n12 V đập vào bo',1],['Cửa vòng','đi-ốt','1N5822\nloại 3 A','đóng mở kịp,\nít hụt vôn','vôn vọt,\nhỏng chip',2],['Bình chứa','tụ điện','820 µF\nloại ESR thấp','lớn nhất hãng cho,\ngánh lúc chớp tắt','vôn ra\ngiật cục',3]].forEach(([a,s,b,c,d,k],i)=>{const y=296+i*166;R(96,y,1728,148,W,{sh:6});R(96,y,160,148,F4[k]);k==1?WH(176,y+74,58,15):k==2?DI(176,y+78,68):CP(176,y+74,.75,1);
Z(290,y+12,330,70,a,48);Z(290,y+78,330,56,s,38,X[3]);Z(640,y,280,148,b,i==2?36:46,X[3]);Z(930,y,460,148,c,42);Z(1400,y,410,148,d,42,DS)});
BR('ESR thấp: bên trong tụ ít cản điện, hợp với đóng mở.',46,Y);
