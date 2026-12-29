Q(15,2,'Agent hỏi: Allow hay Deny?','','Hình phác, không phải ảnh chụp màn hình');
RB(230,726,1.05,A1,{r:[140,-233]});BB(96,214,380,104,'Tôi làm nhé?',44,240,364,A1);
PL([390,480,500,480,500,330,560,330],W,12,{a:1,z:32});PL([500,480,500,600,560,600],W,12,{a:1,z:32});
[[214,'Tạo hay sửa\nindex.html','Allow','cho phép',GO],[484,'Xóa, hay đụng\ntệp khác','Deny','từ chối, rồi hỏi\nnó vì sao','#FF9C8F']].forEach(([y,a,b,c,f],i)=>{R(600,y,1224,240,W,{r:26});Z(640,y+20,420,200,a,50);AR(1040,y+120,1090,y+120,I,12);NT(1140,y+54,230,120,b,60,f);SG(1370,y+54,i?'✗':'✓');Z(1410,y+20,400,200,c,40)});
R(96,756,840,186,'#FFD9CC',{r:24,s:DO});D(116,768,800,80,'Đừng bấm Allow for this session',46);D(116,848,800,80,'Từ đó nó thôi hỏi bạn.',42);
OK(976,782,680,160,'Cột phải có tệp index.html',44);
