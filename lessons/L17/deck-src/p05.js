Z('PAGE',5,1,'Năm đường, nhưng chỉ có chín điểm đo thật','Dọc: % khối lượng, urea ở 133°C là 100%. Ngang: nhiệt độ gia nhiệt (°C).','Nguồn: vẽ lại từ biểu đồ [S1], đọc bằng mắt, sai số khoảng ±2%');
const X=t=>210+(t-133)*3.05,y=v=>880-v*6;
R(X(133),280,X(190)-X(133),600,W,{r:0,s:GS,w:4,d:1});
for(let v=0;v<=100;v+=20){L(210,y(v),1177,y(v),v?'#B5CACA':I,3);T(96,y(v)-22,100,44,v+'%',28,I,{r:1})}
const t=[133,190,225,250,275,325,350,400,450];t.forEach(a=>T(X(a)-40,890,80,44,''+a,28,I,{b:1,c:1}));
[[NV,[100,77,43,30,30,20,8,2.5,1]],[U,[100,46,4.5,.5,0]],[BI,[0,28,14,1,0]],[CA,[0,2.5,22,23.5,24,15,2,0]],[AM,[0,.5,3.5,4,5.5,5.5,5.5,1,0]]].forEach(q=>{const p=[];q[1].forEach((v,i)=>p.push(X(t[i]),y(v)));PL(p,q[0],7);for(let i=0;i<p.length;i+=2)E(p[i]-10,p[i+1]-10,20,20,q[0],{s:W,w:3})});
L(X(275),310,X(275),670,GS,8,{a:1,b:1});B(X(275)+30,400,470,120,GS,'Khoảng trống phía trên đường xanh đậm: đã thành khí',30,W,{r:14,s:0});
T(157,230,280,40,'không có điểm đo',28,I,{b:1,c:1});
[['','Total recovery','tổng bốn chất còn lại',NV],['U','Urea','về 0 sau ~250°C',U],['B','Biuret','đỉnh ~28% ở 190°C',BI],['C','Cyanuric acid','~22–24% ở 225–275°C',CA],['A','Ammelide','~5,5%, bền đến ~350°C',AM]].forEach((q,i)=>{const Y=230+i*108;q[0]?mol(q[0],1270,Y+48,62):R(1240,Y+34,62,24,NV,{r:4});T(1330,Y,494,48,q[1],34,q[3],{b:1});T(1330,Y+46,494,44,q[2],28)});
B(1230,784,594,150,W,'Đoạn nối chỉ giúp mắt theo dõi: hình không cho số đo ở 160 hay 170°C',28,I,{sh:8});
