S('PAGE',6,'#E6ECFA',CG(2),X[2],'Từ thôi miên đến liên tưởng tự do','Gặp trở ngại, Freud để người bệnh nói khi còn thức.','Nguồn: [S1][S2][S3][S4]. Bức tường là hình ảnh so sánh của bài');
R(96,232,560,470,I,{r:24});M(116,252,520,390,TRANH,{s:HG,r:10,w:3});
T(112,642,528,58,'Charcot giảng bài. Tranh Brouillet, 1887,\nWikimedia Commons, phạm vi công cộng',22,W,{c:1});
// xoắn ốc thôi miên
const q=[];for(let i=0;i<=40;i++){const t=i/40*5*Math.PI,r=12+i*2.75;q.push(790-r*Math.cos(t),420-r*Math.sin(t+Math.PI))}PP(q,TH,11);
L(640,420,676,420,TH,11);
// tường
for(let j=0;j<6;j++)for(let i=0;i<2;i++)R(984+i*70-(j%2?18:0),402+j*50,70,50,j%2?'#C7B7A6':'#B7A390',{r:2,w:4});
got(966,420,44);L(912,420,946,420,TH,11);
A(1052,424,150,205,325,X[2],9,{a:1,z:30});T(912,226,280,46,'Đổi cách làm',30,X[2],{b:1,c:1});
divan(1200,702,1);
chi([1382,490,1440,400,1390,310,1450,262,1548,296,1600,400,1660,352,1690,270,1777,290],{m:5});
[[1548,296,100,'🎵'],[1660,356,84,'🏠'],[1772,290,100,'🌧️']].forEach(([x,y,s,e])=>{E(x-s/2,y-s/2,s,s,W);T(x-s/2,y-s/2,s,s,e,s*.45,I,{c:1})});
const t=(x,w,c,a,b,z=W)=>{R(x,724,w,150,c,{r:16});T(x+18,732,w-36,46,a,30,z,{b:1});T(x+18,778,w-36,92,b,28,z,{t:1})};
t(96,560,CH,'THÔI MIÊN (hypnosis)','Breuer để người bệnh kể lại chuyện cũ cùng cảm xúc: thanh tẩy (cathartic)');
t(676,484,W,'TRỞ NGẠI','Có người không thôi miên được, có người khó nhớ.',I);
t(1180,644,FR,'LIÊN TƯỞNG TỰ DO (free association)','Nói ra ý nghĩ vừa xuất hiện, \nkhông chỉ điều có vẻ hợp lý');
T(96,892,1570,52,'Dù không thôi miên, câu hỏi của bác sĩ vẫn có thể lái lời người bệnh.',32,X[2],{b:1});
