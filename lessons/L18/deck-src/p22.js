P2(22,3,'Vùng D: nước bỏ đi, urea ở lại thành tinh thể','Chủ yếu là đổi pha, chưa có phản ứng hóa học đáng kể.','Nguồn: [S11] nước, kết tinh, phân hủy; [S3][S5] nóng chảy; [S4] cặn ở ~150°C',1);nac('D',1);
L(120,660,1800,660,'#FFC83D',12,{a:1,z:34});T(1560,680,264,44,'nóng dần',28,'#FFC83D',{b:1,r:1});
const X=[250,680,1110,1540];X.forEach(x=>E(x-16,644,32,32,W));
drop(250,470,260,WA,0,W);[[210,520],[262,480],[290,545],[236,575]].forEach(p=>mol('U',p[0],p[1],36));
drop(680,520,180,WA,0,W);[[650,540],[690,520],[712,562],[668,582],[700,590]].forEach(p=>mol('U',p[0],p[1],36));for(let i=0;i<3;i++)L(610+i*70,400,610+i*70,310,'#7FB6F2',10,{a:1,z:26});
[[1040,520],[1110,460],[1180,520],[1075,600],[1150,600]].forEach(p=>G(p[0]-40,p[1]-44,80,88,4,U,{s:W}));
E(1410,560,260,80,U,{s:W});mol('U',1540,520,120,1,W);
[['Dung dịch','nước và urea hòa tan'],['Nước bay hơi','20–100°C trong phép đo TGA (nung và cân)'],['Urea kết tinh','khi dung dịch đặc quá mức bão hòa'],['Urea nóng chảy','ở 132–133°C; phép đo dung dịch: phân hủy ở 120–230°C']].forEach((q,i)=>{const x=X[i]-195;T(x,716,390,50,q[0],36,W,{f:1,c:1});T(x,768,390,84,q[1],28,W,{c:1,t:1})});
R(96,872,1540,70,'#FFB59A',{s:W});T(120,872,1492,70,'Hại nếu xảy ra trên thành ống: khí ~150°C để lại cặn urea',32,I,{b:1,c:1});
