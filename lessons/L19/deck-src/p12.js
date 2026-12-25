S('PAGE',12,I,'CHƯƠNG 3 · FET',F,'Bổ đôi MOSFET: Gate kéo hạt lên, xây cây cầu','Electron mang điện âm. Lỗ trống (hole) là chỗ thiếu electron, coi như hạt mang điện dương.','Nguồn: [S3]. Sơ đồ giản lược, không đúng cấu trúc của mọi linh kiện',{k:1});
const PK='#F7C6D6',NK='#C9D6F2';
[[96,'Kênh N','Gate DƯƠNG','kéo electron lên','N','P','−'],[984,'Kênh P','Gate ÂM','kéo lỗ trống lên','P','N','+']].forEach(([x,a,g,t,w,e,q],j)=>{const wc=j?PK:NK,sc=j?NK:PK,h=(u,v)=>{E(u-17,v-17,34,34,j?W:I,{w:4});T(u-17,v-19,34,34,q,28,j?I:W,{b:1,c:1})};
R(x,226,840,706,W,{s:W});T(x+30,238,260,66,a,44,F,{f:1});
B(x+260,316,320,76,O,g,36,I,{r:10});R(x+260,396,320,26,'#FFF1A8',{r:0});
B(x+60,350,150,72,U,'Source',32,W,{r:10});B(x+650,350,150,72,D,'Drain',32,W,{r:10});
R(x+30,424,780,400,sc,{r:0});R(x+30,424,230,190,wc,{r:0});R(x+580,424,230,190,wc,{r:0});R(x+258,424,324,54,wc,{r:0});
T(x+40,500,210,80,'Vùng '+w,34,I,{b:1,c:1});T(x+590,500,210,80,'Vùng '+w,34,I,{b:1,c:1});
for(let i=0;i<6;i++)h(x+290+i*52,451);for(const i of[330,420,510]){L(x+i,600,x+i,514,I,6,{a:1,z:24});h(x+i,630)}
T(x+60,670,720,50,t+' sát lớp oxit',34,I,{b:1,c:1});T(x+60,750,720,54,'Đế loại '+e,32,I,{c:1});
T(x+596,250,200,46,'lớp oxit',28,I,{b:1});L(x+640,298,x+574,409,I,5,{a:1,z:20});
B(x+30,842,780,72,F,j?'Dòng chảy nhờ lỗ trống':'Dòng chảy nhờ electron',34,W,{r:14})});
