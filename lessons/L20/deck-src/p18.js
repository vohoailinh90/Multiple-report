S('PAGE',18,DK,CH[2],CO[2],'Ba cách ghép: cạnh nhau, chung vỉa hè, chồng tầng','Nhìn cắt ngang gói chip. Intel còn kết hợp thành 3.5D.','Nguồn: [S2][S6][S10][S1]. Con phố, vỉa hè, thang máy: so sánh của người viết',{k:1});
R(96,640,1728,60,'#3F7F63',{s:W,r:6});T(96,640,1728,60,'tấm nền hữu cơ',30,W,{b:1,c:1});
const d=(k,x,y,w,h,t)=>{R(x,y,w,h,F(k),{s:W,r:6});T(x,y,w,h,t||'die',32,X[k][1],{b:1,c:1})};
d('c',116,516,170,120);d('v',306,516,170,120);L(200,656,390,656,Y,8);
R(550,586,380,50,Y,{s:W,r:4});T(550,586,380,50,'interposer',28,I,{b:1,c:1});d('c',560,460,170,122);d('m',750,460,170,122);
d('c',1010,516,340,120,'die dưới');d('m',1010,392,340,120,'die trên');d('m',1010,268,340,120,'die trên');[1040,1310].forEach(x=>R(x,278,16,350,Y,{s:0,r:3}));T(1010,214,340,50,'cột vàng: TSV',28,Y,{b:1,c:1});
d('c',1430,516,180,120);d('g',1430,392,180,120);d('v',1634,516,180,120);R(1560,644,124,44,Y,{s:W,r:4});T(1410,336,414,50,'chồng tầng + cầu nối',28,Y,{b:1,c:1});
[['2D','Cạnh nhau, \ndây trong tấm nền','như cửa hàng cùng phố',96],['2.5D','Cạnh nhau, trên silicon dây mịn hoặc cầu silicon','như chung vỉa hè lát kỹ',540],['3D','Chồng lên nhau, nối bằng TSV và hybrid bonding','như tòa nhiều tầng có\nthang máy',1000],['3.5D','Cầu EMIB cộng tầng Foveros','kết hợp hai cách',1424]].forEach(q=>{T(q[3],712,410,70,q[0],56,W,{f:1});T(q[3],786,q[3]==540?440:390,84,q[1],28,W,{b:1});T(q[3],872,400,70,q[2],28,Y)});
