Q(18,4,2,'Nhìn người giỏi hơn: tìm chỗ giống hay chỗ khác?','Nguồn: [S3]. Nghiên cứu này chỉ nói về vận động');
const ch=(x,y,u)=>{ng(x,y,u,'#D8554A',{l:[-90,-190],r:[84,-160],m:2,g:-8});L(x-20*u,y-120*u,x-70*u,y-60*u,I,38*u)};
[[96,'Tìm chỗ GIỐNG','#D9F0D5','Thấy mình khá lên',XL],[990,'Tìm chỗ KHÁC','#FAD4D0','Thấy mình kém đi','#8E1F30']].forEach(([x,a,c,b,k],i)=>{R(x,190,834,670,c,{r:20});D(x,200,834,90,a,56);ng(x+190,860,i?.8:1.12,'#4F7FC4',{k:4,m:i?3:2,g:8});ng(x+640,860,1.12,'#D8554A',{l:[-84,-190],r:[84,-190],m:2,g:-8,p:'#8E3A34'});R(x+640-58,474,116,18,W,{r:4,w:4});
bb(x+230,284,370,96,W,i?'“Họ khác mình”':'“Họ cũng như\nmình thôi”',32,{p:[i?x+230:x+262,i?560:490],i:1});i?AR(x+410,530,x+410,660,DO,22):AR(x+410,690,x+410,550,XL,22);D(x+280,730,260,110,b.replace('mình ','mình\n'),42,k)});
[706,1600].forEach(x=>D(x,340,220,100,'chăm vận\nđộng hơn',34));
R(300,884,1320,76,W,{r:38});D(300,884,1320,76,'Cách nhìn có thể đổi tác động của so sánh [S3].',42);
