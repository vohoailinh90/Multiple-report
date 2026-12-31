Q(9,3,1,'Ngồi dậy, ít buổi hơn, ngắn hơn','[S2]','Bên trái là phân tâm học cổ điển: nay vẫn còn, chữa gần y như Freud');
B(96,212,800,84,CD,'Cành cổ điển',44,I,{r:24});B(1024,212,800,84,CH,'Tâm động học: phòng cô Mai',44,I,{r:24});
[['nằm ghế','ngồi, nhìn\nthấy mặt nhau'],['nhiều buổi\nmột tuần','chị Nga: một\nbuổi một tuần'],['có khi\nnhiều năm','thời gian\nngắn hơn']].forEach(([a,b],i)=>{const y=314+i*152;[96,1024].forEach((x,k)=>{R(x,y,800,136,W,{r:24});D(x+440,y+6,350,124,k?b:a,42);
if(i==0){if(k){nga(x+130,y+130,.33,{n:GH,g:14});mai(x+300,y+130,.33,{n:CH,g:-14,m:2})}else nam(x+105,y+124,.5)}
if(i==1)lich(x+30,y+44,k?1:4,k?CH:CD,48);
if(i==2){R(x+30,y+48,390,40,'#EEF0EC',{r:20,w:4});R(x+30,y+48,k?130:390,40,k?CH:CD,{r:20,w:4})}});AR(906,y+68,982,y+68,W,14)});
TB('Vẫn giữ: được nói tự do, và nghe chỗ khựng.',CH,52);
