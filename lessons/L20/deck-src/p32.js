S('PAGE',32,DK,CH[3],CO[3],'Intel Meteor Lake: một con chip, hai nhà máy','Intel gọi mỗi mảnh là tile. Ra mắt ngày 14/12/2023.','Nguồn: [S5]. Vị trí các tile: minh họa, không phải bản vẽ của hãng',{k:1});
[[96,'Nhà máy Intel'],[1140,'Nhà máy TSMC']].forEach((q,i)=>{const w=i?684:400;for(let j=0;j<3;j++)G(q[0]+j*w/3,226,w/3,54,3,GR,{s:0});R(q[0],276,w,84,GR,{s:0,r:0});T(q[0],276,w,84,q[1],38,I,{b:1,c:1})});
R(96,730,1728,116,Y,{s:W,r:8});T(110,730,1700,116,'Tile nền Foveros · Intel 22FFL · chỉ dẫn tín hiệu',36,I,{b:1,c:1});
const t=(k,x,w,a,b)=>{bl(k,x,450,w,276,'',0,{s:W,sh:0});R(x+3,453,w-6,270,F(k),{s:0});ic(k,x+w/2,500,60);T(x+8,540,w-16,60,a,36,X[k][1],{b:1,c:1});T(x+8,600,w-16,116,b,29,X[k][1],{c:1})};
t('c',250,380,'Compute · Intel 4','tối đa 6 lõi mạnh,\n8 lõi tiết kiệm điện');t('g',660,370,'Graphics · N5','tối đa 8 lõi Xe-LPG');t('v',1060,420,'SoC · N6','bộ nhớ, màn hình,\nlõi tiết kiệm điện');t('v',1510,300,'IOE · N6','thêm đường\nPCIe 5.0');
L(380,366,380,436,W,9,{a:1});PL([140,366,140,716],W,9,{a:1});
PL([1200,366,1200,400,845,400,845,436],W,9,{a:1});L(1300,366,1300,436,W,9,{a:1});L(1660,366,1660,436,W,9,{a:1});
T(96,862,1560,76,'Tile nền dùng công nghệ cũ, rẻ: nó chỉ là con đường.',32,W);
