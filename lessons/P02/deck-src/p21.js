Q(21,3,0,'Điện trở kéo lên: cái lò xo của cánh cửa','So sánh đời thường: lò xo kéo rất nhẹ, nên ai đẩy cửa cũng mở dễ dàng.','[S4]');V4(2);
[['Không ai đẩy:\ncửa về chỗ cũ',0],['Có người đẩy:\ncửa mở dễ dàng',1]].forEach(([t,k],i)=>{const x=96+i*448,a=x+200,e=k?a+170:a;R(x,222,424,560,W,{sh:8});D(x,640,424,130,t,38);
V(a-12,240,24,70,XA);V(x+50,300,20,210,XA);L(a,314,e,610,NA,26);ND(a,314,I,14);
const z=k?a+58:a-12,p=[x+70,420];for(let j=1;j<9;j++)p.push(x+70+(z-x-70)*j/9,420+(j%2?-26:26));p.push(z,420);PL(p,OM,11);
if(k){R(x+96,540,180,52,'#F7A8A0');E(x+258,530,72,72,'#F3CDA9')}});
R(992,222,832,560,W,{sh:8});T(992,230,832,74,'Trong máy tưới',48,X[3],{f:1,c:1});
[['lò xo','con 10 kΩ',OM],['cánh cửa','chân nghe','#9FE3DC'],['tay đẩy','ngón tay bấm',GY]].forEach(([a,b,f],i)=>{const y=312+i*154;B(1020,y,310,130,f,a,44);D(1336,y,100,130,'=',72);B(1440,y,356,130,f,b,44)});
R(96,816,1558,118,KL,{sh:8});D(110,820,1530,110,'Không ai bấm, con 10 kΩ kéo chân nghe lên 5 V.',50);
