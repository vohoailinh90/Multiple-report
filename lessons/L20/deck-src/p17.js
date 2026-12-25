S('PAGE',17,BG[2],CH[2],CO[2],'Mọi mảnh gặp nhau ở tấm nối','Sơ đồ minh họa của người viết, không phải bản vẽ của hãng nào.','Nguồn: [S3][S5][S6][S10]');
R(96,226,1180,700,'#3F7F63',{sh:8,r:26});T(120,234,600,46,'Trong gói chip',30,W,{b:1});
R(520,290,330,600,Y,{r:0});R(150,500,1072,180,Y,{r:12});
bl('c',150,300,370,250,'Tính toán\nlõi CPU',32,{sh:0});bl('m',850,300,370,250,'Nhớ đệm, HBM\ndữ liệu ở gần',32,{sh:0});bl('g',150,630,370,250,'Đồ họa\ntính song song',32,{sh:0});bl('v',850,630,370,250,'Vào ra\nbộ nhớ, PCIe, cổng',32,{sh:0});
T(560,500,250,180,'TẤM NỐI\ninterposer, cầu,\ntile nền hoặc\ntấm nền',28,I,{b:1,c:1});
L(1236,755,1336,755,I,10,{a:1,b:1,z:28});R(1364,690,460,130,W,{sh:8});T(1364,690,460,130,'Bên ngoài: bo mạch',32,I,{b:1,c:1});
T(1364,226,460,50,'Mỗi sản phẩm một kiểu',34,I,{b:1});
[['2','loại mảnh:\nRyzen 3000'],['4','tile và tile nền: Meteor Lake'],['47','tile:\nIntel GPU Max']].forEach((q,i)=>{T(1364,290+i*118,130,110,q[0],76,CO[2],{f:1});T(1504,290+i*118,320,110,q[1],31,I,{b:1})});
