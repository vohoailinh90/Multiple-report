S('PAGE',30,D,CC[3],c3,'Một tín hiệu nhỏ chưa đủ, nhiều tín hiệu cộng lại','Số 1 và 2 mV là ví dụ ở nơron vận động tủy sống, không phải của mọi synapse.','Nguồn: [S1][S3]',{k:1});
L(96,700,1824,700,W,8);
const c=i=>120+i*436,u=(x,y,f,t)=>{R(x,y,170,130,f,{r:10,s:W});T(x,y,170,130,t,30,W,{b:1,c:1})};
u(c(0)+90,564,EX,'1 mV');
u(c(1)+90,564,EX,'xung 1');u(c(1)+90,424,EX,'xung 2');
u(c(2)+90,564,EX,'nơron A');u(c(2)+90,424,EX,'nơron B');
u(c(3)+90,564,EX,'EPSP');u(c(3)+90,706,IN,'IPSP');
for(const i of [1,2]){T(c(i)+272,520,150,80,'≈ 2 mV',34,Y,{b:1})}
T(c(3)+276,590,130,90,'≈ 0',48,Y,{b:1});
const t=(i,y,a,b,h=200)=>{so(c(i)-20,y+6,i+1,Y,I);T(c(i)+48,y,350,70,a,32,W,{b:1});T(c(i)-20,y+76,390,h-76,b,29,W,{t:1})};
t(0,230,'Một mình','Một EPSP đơn lẻ khoảng 1 mV: chưa đủ đạt ngưỡng [S3]');
t(1,230,'Dồn dập','Hai xung liên tiếp nhanh: cộng theo thời gian [S3]');
t(2,230,'Cùng lúc','Hai nơron cùng kích thích: cộng theo không gian [S3]');
t(3,230,'Trái dấu','Một EPSP nhỏ, một IPSP nhỏ: có thể triệt tiêu nhau [S1]');
R(96,850,1728,90,W,{sh:8});T(120,854,1678,82,'Khi tổng các EPSP đủ mạnh để đẩy điện thế tới ngưỡng, một xung mới bắt đầu. [S1]',34,I,{b:1,c:1});
