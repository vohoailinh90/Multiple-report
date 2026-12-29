Q(9,2,'Cài Git, rồi cho Git biết tên bạn','[S10], [S16]','Trên Mac: máy hỏi có cài Git không thì đồng ý, chờ cài xong, rồi gõ lại lệnh');
[[214,200,'Windows: tải Setup,\nmở ra, bấm tiếp\ncho đến hết'],[444,200,'Mở lại terminal, gõ:'],[674,266,'Gõ từng dòng, thay\nchữ trong dấu nháy']].forEach(([y,h,t],i)=>{R(96,y,1728,h,DP,{r:24,s:XA,w:4});SG(144,y+h/2,i+1);Z(190,y+10,380,h-20,t,36,W)});
R(590,234,800,160,W,{r:16});D(600,250,780,64,'git-scm.com/install/windows',46,'#0B4F8A');NT(870,322,250,60,'Setup');D(1410,224,396,180,'giữ nguyên\nmọi lựa chọn',38,W);
TM(590,464,800,160);CM(620,538,740,'git --version',44);
TM(590,694,800,226);CM(620,764,760,'git config --global user.name "Lan"',31);CM(620,838,760,'git config --global user.email "lan@example.com"',30);
OK(1420,486,376,138,'Hiện một số\nphiên bản',36);OK(1420,730,376,170,'Không hiện\ngì cả',38);
