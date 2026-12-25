S('PAGE',11,I,H2,BL,'SSD giữ dữ liệu bằng điện tích nhốt trong ô nhớ','SSD (solid-state drive, ổ thể rắn): không có bộ phận chuyển động, thường dùng NAND flash.','Nguồn: [S4][S6]. Tủ hồ sơ là ví dụ của người viết',{k:1});
R(96,250,560,480,BL,{s:W});T(116,262,520,56,'Bên trong ổ: rất nhiều ô nhớ (cell)',29,W,{b:1,c:1});
for(let r=0;r<4;r++)for(let i=0;i<6;i++){const f=(r*5+i*3)%4<2;R(130+i*84,332+r*94,70,78,f?Y:LB,{r:8,w:4})}
L(664,410,790,330,Y,6,{d:1});L(664,470,790,680,Y,6,{d:1});
[[800,1,'Giữ điện tích'],[1130,0,'Bỏ điện tích']].forEach(q=>{const x=q[0];R(x,300,290,330,W);R(x+24,420,242,186,q[1]?Y:GR,{r:12});if(q[1])for(let i=0;i<6;i++){E(x+50+(i%3)*68,436+Math.floor(i/3)*80,56,56,W,{w:4});L(x+66+(i%3)*68,464+Math.floor(i/3)*80,x+90+(i%3)*68,464+Math.floor(i/3)*80,I,6)}else T(x+24,420,242,186,'trống',34,I,{b:1,c:1});T(x+10,314,270,94,q[2],33,I,{b:1,c:1})});
T(800,642,620,80,'Hai trạng thái = một bit',38,Y,{b:1,c:1});
R(1490,300,334,330,TE);T(1510,316,294,140,'Rút điện nguồn, điện tích vẫn ở lại',34,W,{b:1,c:1});R(1590,500,110,84,W,{r:10});L(1590,524,1550,524,W,10);L(1590,560,1550,560,W,10);L(1700,542,1790,542,W,10);X(1735,542,24,Y,10);
R(96,770,1728,150,W);cab(126,786,96,118,3);T(250,784,1540,122,'Như tủ nhiều ngăn kéo: mở ngăn nào cũng mất thời gian như nhau, không phải chờ kim đi tới.',34,I,{b:1});
