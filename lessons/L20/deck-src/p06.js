S('PAGE',6,DK,CH[1],CO[1],'Từ wafer đến bộ xử lý: bốn bước','Chiplet làm thay đổi bước 3: một gói chứa nhiều die thay vì một.','Nguồn: [S11]. Bốn bước: kiến thức nền của người viết',{k:1});
const s=[['Wafer','in hàng loạt'],['Die','cắt lấy một ô'],['Package','gắn lên tấm nền, bọc vỏ'],['Bộ xử lý','lắp lên bo mạch chủ']];
s.forEach((q,i)=>{const x=96+i*432,y=780-i*90;R(x,y,432,940-y,i==2?'#9FC0F2':CO[1],{s:W,r:0});const c=i==2?I:W;nu(x+20,y+22,i+1,W,I);T(x+90,y+14,330,72,q[0],42,c,{b:1});T(x+24,y+90,390,64,q[1],31,c)});
E(192,520,240,240,GR,{s:W});for(let i=0;i<9;i++)R(248+(i%3)*44,576+(i/3|0)*44,38,38,CO[1],{s:0,r:3});
R(664,540,130,130,CO[1],{s:W,r:6});
R(1040,440,264,150,'#3F7F63',{s:W,r:12});R(1064,466,64,64,CO[1],{r:4,s:W});R(1142,466,64,64,CO[1],{r:4,s:W});R(1220,466,64,64,CO[1],{r:4,s:W});T(1040,536,264,46,'nhiều die',28,W,{b:1,c:1});
R(1440,260,340,220,'#3F7F63',{s:W,r:8});R(1530,300,140,140,GR,{r:8,s:W});for(let i=0;i<4;i++)R(1696+i*18,290,10,160,Y,{s:0,r:2});
[[440,650,640,612],[806,580,1026,520],[1316,480,1426,400]].forEach(a=>L(...a,W,8,{a:1,z:26}));
