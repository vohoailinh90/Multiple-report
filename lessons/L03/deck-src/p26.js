Z(26,3,DK[4],'Noradrenaline: núm chỉnh mức cảnh giác','Nguồn quan trọng nhất trong não là locus coeruleus (nhân lam, "đốm xanh") ở cầu não.','Nguồn: [S10]. Đồ thị là hình minh họa. Núm chỉnh tương phản: ví dụ của người viết');
R(96,230,840,350,'#41246F',{s:W});T(120,240,790,56,'Nhân lam phát xung khi nào?',36,W,{b:1});
const u=(x,n,h,t)=>{L(x,490,x+360,490,W,5);for(let i=0;i<n;i++)L(x+20+i*320/n,490,x+20+i*320/n,490-h,'#D9B8FF',8);T(x,506,360,60,t,32,W,{b:1,c:1})};
u(120,2,34,'ngủ: gần như im lặng');u(550,15,150,'kích thích mạnh');
R(980,230,844,350,'#41246F',{s:W});T(1004,240,800,56,'Lọc yếu, làm rõ vừa',36,W,{b:1});
[[1020,30,'yếu'],[1020,64,'vừa']].forEach(([x,d,t],i)=>{const y=360+i*130;E(x+60-d/2,y-d/2,d,d,'#D9B8FF');T(x+120,y-30,120,60,t,34,W,{b:1});L(x+240,y,x+330,y,W,8,{a:1,z:26});L(1510,y,1600,y,W,8,{a:1,z:26,d:!i});i?E(1620,y-62,124,124,'#D9B8FF',{s:W,w:8}):E(1660,y-10,20,20,'#8E74B8',{s:0})});
R(1370,320,120,230,CC[4],{s:W});T(1370,320,120,230,'nhân\nlam',32,W,{b:1,c:1});
Q(96,620,840,310,'Giống núm chỉnh độ tương phản','Nó không mang nội dung của hình, chỉ làm hình rõ hơn hay mờ đi. Vì vậy gọi nó là "chất căng thẳng" là bỏ sót vai trò chính: chỉnh mức cảnh giác.',W,I,34);
Q(980,620,844,310,'Khác adrenaline','Adrenaline chủ yếu là hormone của tủy thượng thận. Ngoài não, noradrenaline là chất của các nơron giao cảm.',W,I,34);
