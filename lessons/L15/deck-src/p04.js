S('PAGE',4,I,'CHƯƠNG 1 · Bối cảnh chung',X1,'Một người đào, một người dẫn, một người cổ vũ','Bản đồ một phút: mỗi người một hình ảnh, một lý tưởng.','Nguồn: [S1]. Lý tưởng: cách bài này tóm, không phải lời tự nhận',{k:1});
R(96,560,1728,60,'#5FA39E',{r:0,s:0});
// hố đào
R(180,560,400,170,'#081D21',{r:0,s:0});[590,650].forEach((v,i)=>L(180,v,580,v,'#7C5A44',8));L(180,700,580,700,'#7C5A44',8);
mat(0,330,590,210);cu(0,500,560,220,W);
// rừng
[[720,300],[1130,310],[800,260],[1060,250]].forEach(([x,s],i)=>{R(x-14,480,28,82,'#8B6B4E',{r:0,w:4});GG(x-75,560-s,150,s-70,3,i>1?'#2F7F78':'#5FA39E',{w:4})});
mat(1,930,455,210);cu(1,1075,500,130,W);
// sân
for(let i=0;i<4;i++)L(1290,574+i*14,1800,574+i*14,W,3);
mat(2,1440,455,210);cu(2,1610,470,170,W);L(1740,560,1740,330,W,8);GG(1744,330,90,70,3,D,{a:90});
const a=['Nhà khảo cổ','Người dẫn đường','Huấn luyện viên'],b=['Đối diện sự thật,\nkể cả khi khó chịu','Trọn vẹn\nthay vì hoàn hảo','Can đảm\nvà hợp tác'];
[0,1,2].forEach(i=>{const x=96+i*590;R(x,734,548,200,CO[i]);T(x+20,746,508,60,TEN[i]+': '+a[i].toLowerCase(),32,TC[i],{b:1,c:1});T(x+20,808,508,112,b[i],36,TC[i],{c:1})});
