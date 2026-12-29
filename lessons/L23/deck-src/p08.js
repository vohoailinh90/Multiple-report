Q(8,2,'Cần một gói Claude và cửa sổ terminal','[S11], [S12], [S17]','Hãy mở bài này trên máy tính để chép được các dòng lệnh');
R(96,214,560,726,W,{r:26,sh:8});SG(150,268,1);Z(196,232,450,72,'Gói Claude trả phí',44);
R(166,340,420,250,XA,{r:24,a:-4});R(190,376,100,76,SA,{r:12});RB(490,560,.62,A1,{m:2});L(196,500,380,500,I,10);L(196,540,330,540,I,10);
D(110,624,532,70,'claude.com/pricing',46,'#0B4F8A');D(110,706,532,210,'Phải từ 18 tuổi [S17]. Nhỏ hơn\nthì nhờ người lớn đứng máy.\nGói rẻ nhất có Claude Code là đủ.\nHai agent hao lượt hơn [S12].',32);
R(688,214,1136,726,W,{r:26,sh:8});SG(742,268,2);Z(788,232,1020,72,'Terminal: cửa sổ để gõ lệnh',44);
[['Windows',['Start','gõ PowerShell','Enter']],['Mac',['Cmd + phím cách','gõ Terminal','Enter']]].forEach(([t,k],i)=>{const y=330+i*160;Z(730,y,200,110,t,42,X[2]);let x=930;k.forEach((b,j)=>{const w=[i?330:150,i?230:290,130][j];R(x,y+10,w,90,'#EEF2F6',{r:14,sh:6,w:4});D(x,y+10,w,90,b,36);if(j<2)AR(x+w+12,y+55,x+w+56,y+55,I,9);x+=w+62})});
TM(740,670,400,220);R(772,760,22,46,'#9BF2C0',{r:2,s:0});
OK(1190,700,594,180,'Con trỏ nhấp nháy',46);
