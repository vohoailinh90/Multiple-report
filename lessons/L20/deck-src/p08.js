S('PAGE',8,DK,CH[1],CO[1],'Die càng to càng dễ dính bụi','Yield: phần trăm die chạy đúng trên một wafer. Một hạt bụi có thể làm hỏng cả die.','Nguồn: [S11]. Chip thử nghiệm 5 nm của TSMC, không phải sản phẩm bán ra',{k:1});
const g=(x,s,a,p)=>{R(x+390-s,760-s,s,s,'#9FC0F2',{s:W,r:4});R(x+440,290,150,470,'#24484D',{s:W,r:10});R(x+440,760-470*p/100,150,470*p/100,'#9FC0F2',{s:W,r:10});T(x+600,760-470*p/100-10,210,90,p+'%',74,W,{f:1});T(x-20,770,410,50,a,38,W,{b:1,r:1});T(x+440,770,150,50,'yield',32,W,{c:1})};
g(110,161,'17,92 mm²',80);g(960,380,'100 mm²',32);
[[1020,440],[1230,520],[1100,650],[1290,700]].forEach(q=>E(q[0],q[1],26,26,I,{s:0}));
L(900,250,900,840,'#3E666B',4,{d:1});
T(970,250,400,100,'Chấm đen: bụi hay\nkhuyết tật (minh họa)',28,'#B9D3D1');
T(96,470,400,110,'Hai die vẽ đúng\ntỷ lệ diện tích',28,'#B9D3D1');
R(96,856,1728,82,W,{r:16});T(120,856,1680,82,'Cả wafer tính giá như nhau, nên die nhỏ vừa ít hỏng vừa rẻ hơn.',34,I,{b:1,c:1});
