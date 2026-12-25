S('PAGE',6,D,C1,GR,'Não được dựng qua bốn bước nối nhau','Nơron: tế bào thần kinh. Tế bào đệm: tế bào đi kèm nơron.','Nguồn: [S1]',{k:1});tag('GIÁO KHOA');
const X=[276,732,1188,1644];X.forEach((x,i)=>{E(x-170,250,340,340,i==3?DP:'#1F5A4A',{s:W,w:6});if(i<3)L(x+178,420,X[i+1]-192,420,Y,12,{a:1,z:30})});
nr(210,420,34,Y,{l:W});L(262,420,290,420,W,6,{a:1,z:16});nr(350,350,26,Y,{l:W});nr(362,440,26,Y,{l:W});nr(300,510,26,'#8FD6A8',{l:W});
L(600,520,860,320,'#8FD6A8',8,{d:1});[[634,494],[720,428],[806,362]].forEach(([x,y],i)=>E(x-24,y-24,48,48,Y,{w:4}));L(840,300,868,278,Y,8,{a:1});
const net=(x,f)=>{const p=[[-90,-60],[10,-100],[100,-30],[60,80],[-60,80]];[[0,1],[1,2],[2,3],[3,4],[4,0],[0,2],[1,3]].forEach(([a,b])=>{if(!(f&&(a==2||b==2)))L(x+p[a][0],420+p[a][1],x+p[b][0],420+p[b][1],W,6)});p.forEach(([a,b],i)=>E(x+a-24,420+b-24,48,48,f&&i==2?DP:Y,f&&i==2?{s:GY,d:1,w:4}:{w:4}))};
net(1188,0);net(1644,1);
[['Tăng sinh','tế bào gốc sinh nơron và tế bào đệm'],['Di cư','nơron non tìm đến\nđúng chỗ của mình'],['Kết nhóm','nơron xếp hàng, nối nhau thành mạch'],['Chết có chương trình','bỏ nơron thừa và nơron còn non']].forEach(([t,s],i)=>{const x=X[i]-180;E(X[i]-34,566,68,68,GR,{s:W});T(X[i]-34,566,68,68,''+(i+1),36,W,{b:1,c:1});R(x,664,360,256,W,{});T(x+10,680,340,96,t,38,GR,{b:1,c:1});T(x+16,776,328,128,s,32,I,{c:1})});
