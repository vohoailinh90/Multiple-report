Q(21,4,1,'Từ 5 V xuống 3,3 V: chỉ dư 1,7 V','Cảm biến nhiệt chỉ chịu tới 3,6 V, nên bo phải có thêm một đường 3,3 V.','[S3], [S6], [S7]');V2(0);
R(96,222,1728,560,W,{s:W});const x=560,k=480;
[['Đang dư',1.7,'#8CD3FF','1,7 V',''],['Kiểu cũ cần',2,'#FF8E72','khoảng 2 V','không chắc'],['LM1117 cần',1.2,'#93DDB0','khoảng 1,2 V','đủ']].forEach(([a,v,f,b,s],i)=>{const y=260+i*170;Z(140,y,410,130,a,52);R(x,y,v*k,130,f,{r:14});D(x,y,v*k,130,b,58);if(s){i==1?X2(1650,y+44,28):OK(1650,y+44,34);D(1510,y+78,290,60,s,40,i==1?DS:U)}});
L(x+1.7*k,240,x+1.7*k,750,DO,8,{d:1});
R(96,816,1558,118,F2[0],{s:W});D(110,820,1530,110,'Dư ít thì chọn con chip cần ít.',48);
