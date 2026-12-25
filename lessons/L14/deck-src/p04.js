S('PAGE',4,D,C1,GR,'Đọc bài từ gốc lên ngọn','Bốn ý nền của bài. Nơron là tế bào thần kinh, synapse là khớp nối giữa hai nơron.','Nguồn: [S1] [S3] [S4] [S8] [S14]',{k:1});
R(700,880,480,40,'#17503A',{s:W,w:4,r:20});
tree(960,884,650,'#4FB477',{w:6});
[-150,-70,70,150].forEach(d=>L(960+d*.2,896,960+d,936,BR,12));
[[1,1244,744,'Dựng não','sinh nơron, di cư, nối mạng [S1]',GR,1000,860,1236,816],[2,96,600,'Thừa rồi tỉa','tạo dư synapse, rồi bỏ bớt [S4]',GR,920,690,684,672],[3,1244,420,'Cửa sổ','lúc trải nghiệm tác động mạnh [S3]',OR,1130,490,1236,490],[4,96,250,'Vị thành niên','và hai tranh luận còn mở [S8] [S14]',OR,800,330,684,322]].forEach(([n,x,y,t,s,c,a,b,d,e])=>{L(d,e,a,b,Y,6);E(a-12,b-12,24,24,Y,{w:4});R(x,y,580,144,W,{s:Y,w:5});E(x+22,y+34,76,76,c,{s:0});T(x+22,y+34,76,76,' ABCD'[n],40,W,{b:1,c:1});T(x+118,y+14,450,56,t,38,I,{b:1});T(x+118,y+68,450,64,s,28)});
