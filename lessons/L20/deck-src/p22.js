S('PAGE',22,DK,CH[2],CO[2],'UCIe: ổ cắm chung cho mảnh của nhiều hãng','Universal Chiplet Interconnect Express: chuẩn mở để nối các die. Ổ cắm: so sánh của người viết.','Nguồn: [S1][S15][S7][S8]. PCIe, CXL: chuẩn nối có sẵn trong máy tính',{k:1});
R(700,226,520,470,Y,{r:30});T(700,236,520,82,'UCIe',60,I,{f:1,c:1});
['phần mềm','giao thức','lớp vật lý','kiểm thử'].forEach((t,i)=>B(790,326+i*88,340,74,W,t,32));
const pl=(k,x,y,t,r)=>{const e=r?x-60:x+300;[24,86].forEach(d=>R(r?x-88:x+300,y+d,88,22,GR,{s:0,r:4}));R(x,y,300,132,F(k),{s:W,r:16});T(x,y,300,132,t,36,X[k][1],{b:1,c:1})};
pl('c',240,280,'Mảnh hãng A');pl('m',240,510,'Mảnh hãng B');pl('g',1380,280,'Mảnh hãng C',1);pl('v',1380,510,'Mảnh hãng D',1);
[[344],[574]].forEach(y=>{L(638,y[0],690,y[0],W,8,{a:1});L(1282,y[0],1230,y[0],W,8,{a:1})});
T(96,706,1728,50,'Công bố tháng 3/2022, xây trên nền PCIe và CXL',32,W,{c:1});
R(96,774,1728,164,'#24484D',{s:W,d:1,r:20});T(126,780,560,152,'Nhiều hãng vẫn có\nđầu cắm riêng:',36,W,{b:1});
[['Apple UltraFusion',700],['NVIDIA: 10 TB/s giữa hai die',1230]].forEach(q=>{R(q[1],806,q[1]>999?560:470,100,GR,{r:14});T(q[1]+10,806,q[1]>999?540:450,100,q[0],33,I,{b:1,c:1})});
