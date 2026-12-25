S('PAGE',20,DK,CH[2],CO[2],'3D: xây tầng, có thang máy xuyên qua','Thang máy là TSV: lỗ dẫn xuyên silicon. So sánh của người viết.','Nguồn: [S6][S14][S1][S10]',{k:1});
[['m','Die trên'],['c','Die dưới']].forEach((q,i)=>{R(96,300+i*250,640,200,F(q[0]),{s:W,r:8});T(200,300+i*250,340,200,q[1],42,W,{b:1,c:1})});
R(96,506,640,40,GR,{s:0,r:0});for(let i=0;i<8;i++)R(116+i*78,504,44,44,'#E08A4B',{s:0,r:3});
[130,570,650].forEach(x=>{R(x,310,30,430,Y,{r:4});L(x+15,400,x+15,360,I,5,{a:1,z:16});L(x+15,640,x+15,690,I,5,{a:1,z:16})});
R(60,770,720,40,'#3F7F63',{s:W,r:6});
T(96,226,300,56,'TSV: dây dọc',34,Y,{b:1});
T(96,830,680,110,'AMD 3D V-Cache: mảnh nhớ 64 MB đặt trên mảnh lõi. Die dưới bị che, khó tản nhiệt hơn.',30,W);
L(748,526,880,526,'#E08A4B',9,{a:1,z:28});
R(910,226,914,340,W,{r:22});T(940,236,860,60,'Hybrid bonding: đồng áp thẳng vào đồng',36,I,{b:1});
for(let i=0;i<5;i++){R(970+i*160,330,90,70,'#E08A4B');R(970+i*160,408,90,70,'#E08A4B')}
T(940,490,860,60,'Intel Foveros Direct 3D ghép kiểu này',31);
T(910,592,914,50,'Khoảng cách giữa hai chân nối trong UCIe-3D',32,W,{b:1});
const p=(y,s,n,t)=>{for(let i=0;i<n;i++)E(920+i*s,y,18,18,'#E08A4B',{s:0});T(910,y+26,914,50,t,31,W)};
p(670,170,6,'từ 10-25 µm');p(796,24,38,'xuống 1 µm hoặc nhỏ hơn');
T(910,888,914,50,'Chấm chỉ minh họa thưa và dày, không đúng tỷ lệ.',28,'#B9D3D1');
