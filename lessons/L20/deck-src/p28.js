S('PAGE',28,DK,CH[3],CO[3],'HBM: kho cao tầng ngay cạnh nhà máy','High Bandwidth Memory: bộ nhớ DRAM xếp tầng, đặt sát bộ xử lý. So sánh của người viết.','Nguồn: [S10]. HBM nằm trong cùng gói chip, không phải thanh RAM cắm rời',{k:1});
T(96,216,1000,50,'Bộ nhớ thường: kho ở ngoại ô',36,W,{b:1});
nh('c',110,320,220,150,'Bộ xử lý',32,{s:W,sh:0});nh('m',1560,370,220,100,'',0,{s:W,sh:0});
R(330,436,1230,28,GR,{s:0,r:0});L(350,450,1550,450,I,3,{d:1});
[640,1080].forEach(x=>{R(x,392,80,46,F('m'),{s:W,r:4,w:4});R(x-34,406,36,32,W,{r:4,w:4});E(x-26,430,22,22,I,{s:W,w:3});E(x+46,430,22,22,I,{s:W,w:3})});
T(740,300,560,70,'đường dài, mỗi chuyến chở ít',32,W);
L(96,520,1824,520,'#3E666B',4,{d:1});
T(96,536,1000,50,'HBM: kho sát vách, đường cực rộng',36,Y,{b:1});
nh('c',110,650,330,240,'Bộ xử lý',36,{s:W,sh:0});
R(440,700,260,190,Y,{s:W,r:0});for(let i=0;i<5;i++)L(456,724+i*36,676,724+i*36,I,7,{b:1,a:1,z:18});
for(let i=0;i<5;i++){R(706,622+i*54,280,54,F('m'),{s:W,r:3});T(706,622+i*54,280,54,i==4?'đế logic':'lớp nhớ DRAM',28,W,{b:1,c:1})}
R(96,896,904,40,Y,{s:W,r:4});T(96,896,904,40,'interposer',28,I,{b:1,c:1});
[['1024 bit','bề rộng đường của mỗi chồng'],['TSV','dây dọc nối các lớp với nhau'],['Ít điện hơn','mà nhanh hơn DDR4, GDDR5,\nlại nhỏ gọn hơn nhiều']].forEach((q,i)=>{T(1060,540+i*134,310,120,q[0],44,Y,{f:1});T(1376,540+i*134,448,120,q[1],31,W)});
