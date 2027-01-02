Q(28,5,1,'Rút phích rồi, tụ vẫn có thể còn điện','Màng đã căng thì cứ căng, cho tới khi có đường cho nước ra. Ở máy tưới 5 V thì không sao.','[S2], [S11], [S13]');
['Cục nguồn\ncắm ổ điện','Đèn flash\nmáy ảnh','Lò vi sóng'].forEach((t,i)=>{const x=96+i*584;R(x,222,560,560,W,{s:W});D(x+10,498,540,120,t,46);R(x+20,624,520,140,LD);D(x+20,624,520,140,['phần còn lại có thể\nđủ giết người','có thể hơn 300 V','bên trong có tụ\nđiện áp cao'][i],i==1?52:42,DS)});
R(150,310,230,140,DE,{r:16});D(150,310,230,140,'nguồn',40,W);PL([380,380,450,380,470,430,520,430],I,10);R(520,395,70,70,GY,{r:8});for(const d of[10,42])V(590,395+d,36,14,XA);
R(810,310,300,180,DE,{r:22});R(850,262,90,54,DE,{r:8});R(1000,270,90,50,Y,{r:6});E(890,330,140,140,NU,{w:8});O(960,400,34,I);for(const d of[-1,0,1])L(1045+d*30,262,1045+d*46,232,Y,9);
R(1390,280,320,200,GY,{r:14});R(1412,304,210,152,DE,{r:8});for(const d of[0,1,2])O(1664,330+d*48,13,DE);for(const d of[0,1])WV(1440,350+d*56,150,14,2,Y,7);
BR('Không mở, không chạm. Để thợ có đồ nghề làm.',52,DO,W);
