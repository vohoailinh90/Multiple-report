Q(9,2,1,'Bên trong xếp như ổ bánh mì kẹp','Con transistor của Minh có ba lớp silicon, mỗi lớp pha một kiểu. Hình phóng to, không theo tỷ lệ.','[S2]');
L(480,310,480,244,BL,18);L(480,716,480,776,U,18);L(180,508,104,508,O,18);
R(200,300,560,170,BL,{r:70,s:W});R(170,486,620,44,O,{r:20,s:W});R(200,546,560,170,U,{r:40,s:W});
D(200,310,560,150,'lớp nối chân vào',44,W);D(200,556,560,150,'lớp nối chân ra',44,W);
B(96,796,810,136,O,'Lớp giữa rất mỏng, nối chân\nđiều khiển. Đó là lá van.',44,I,{s:W});
[0,1].forEach(i=>{const x=980+i*436;R(x,226,408,706,W,{r:24});T(x,240,408,120,i?'Có tín hiệu':'Không có\ntín hiệu',44,i?U:DO,{f:1,c:1});
R(x+64,410,280,110,BL,{r:40});if(i){R(x+24,536,110,34,O,{r:12});R(x+274,536,110,34,O,{r:12})}else R(x+24,536,360,34,O,{r:12});R(x+64,586,280,110,U,{r:30});
L(x+204,376,x+204,i?742:538,I,44,{a:1,z:108});AR(x+204,384,x+204,i?730:528,Y,30);D(x,810,408,110,i?'dòng điện\nđi qua':'lớp giữa\nchặn lại',44)});
