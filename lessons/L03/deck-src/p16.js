Z(16,2,DK[0],'NMDA: cánh cửa cần hai điều kiện mới mở','Ba loại cửa cùng nhận glutamate, trên màng nơron sau.','Nguồn: [S11]. Sơ đồ minh họa');
R(96,500,1728,70,'#D9B8A8',{r:0,s:W});
const g=(x,f)=>{R(x,440,80,190,f,{r:24,s:W});R(x+160,440,80,190,f,{r:24,s:W});R(x+84,500,72,70,DK[0],{s:0,r:0})},c=(x,y)=>{E(x,y,64,64,CC[0],{s:W})};
g(150,'#0C2B30');c(158,366);L(270,400,270,680,W,12,{a:1,z:38});T(96,240,480,110,'AMPA / kainate\nmở nhanh',36,W,{b:1,c:1});T(96,740,440,170,'Tạo phần lớn EPSP (điện thế kích thích)',32,W,{b:1,c:1});
R(620,226,680,704,'#6B261D',{s:W});R(620,500,680,70,'#D9B8A8',{r:0,s:W});g(840,'#0C2B30');c(848,366);B(1010,360,140,66,W,'glycine',28);E(908,480,104,104,GR,{w:7});T(908,480,104,104,'Mg2+',30,I,{b:1,c:1});
T(640,236,640,56,'NMDA',44,W,{b:1,c:1});T(640,292,640,54,'cần cả glutamate lẫn glycine',30,W,{c:1});
T(640,650,640,270,'Mg2+ bịt cửa đến khi màng nơron sau khử cực (bớt chênh điện).\n\nHai nơron cùng hoạt động, cửa mới mở và Ca2+ đi vào.',32,W,{b:1,c:1});
R(1440,440,90,190,'#0C2B30',{r:36,s:W});c(1452,366);[1560,1660,1760].forEach((x,i)=>{E(x-30,640,60,60,W);L(i?x-66:1524,i?670:626,x-34,664,W,6,{a:1,z:20})});T(1340,240,484,110,'Thụ thể protein G',36,W,{b:1,c:1});T(1340,740,484,170,'Đáp ứng chậm, qua một chuỗi phản ứng',32,W,{b:1,c:1});
