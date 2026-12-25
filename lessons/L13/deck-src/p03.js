Q=W;S('PAGE',3,I,'CHƯƠNG 1 · Chất đến synapse thế nào',TE,'Một synapse, sao bốn chất đi bốn đường?','Synapse là chỗ hai nơron (tế bào thần kinh) nói chuyện bằng chất hóa học.','Nguồn: [S1]. Ổ khóa là cách so sánh',{k:1});
R(400,222,130,60,DK,{s:W,r:0});R(240,262,450,210,DK,{s:W,r:80});T(300,275,330,50,'Nơron gửi',30,W,{b:1,c:1});
for(let i=0;i<5;i++)ball(325+i*70,i%2?395:365,42,TK);for(let i=0;i<4;i++)ball(335+i*85,i%2?520:560,42,TK);
R(150,700,630,235,DK,{s:W,r:80});T(200,830,530,60,'Nơron nhận',30,W,{b:1,c:1});
for(let i=0;i<4;i++)lock(270+i*130,645,96,120,GY,'');
L(620,540,888,450,TK,5);L(735,700,888,590,TK,5);
T(900,405,300,100,'Chất dẫn truyền: chở tin nhắn',28,W,{b:1});T(900,545,300,100,'Thụ thể: ổ khóa đón tin',28,W,{b:1});
[['Rượu','buồn ngủ'],['Cà phê','tỉnh táo'],['Cần sa','đường khác hẳn'],['Thuốc phiện','đường khác hẳn']].forEach((a,i)=>{const y=272+i*170;key(1270,y+18,76,i,1);L(1395,y+18,1440,y+18,W,6,{a:1});B(1470,y-46,354,128,q[i],a[0]+'\n'+a[1],30,W,{s:W})});
