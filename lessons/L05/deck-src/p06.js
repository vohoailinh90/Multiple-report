Z(6,1,1,'Ít nơron dopamine, nhưng tỏa đi rất rộng','Hồ sơ hệ thưởng: con số, bằng chứng ở người, bằng chứng ở chuột.','[S9] số nơron (ước tính); [S12] ở người, ván bài; [S3] ở chuột');
R(96,230,640,540,V);T(120,240,592,130,'≈ 1 triệu',96,I,{f:1});T(120,366,592,84,'nơron dopamine trong não người\n(ước tính của Schultz)',30,I);
E(130,560,110,110,I);T(130,560,110,110,'não\ngiữa',28,W,{b:1,c:1});[['thể vân',480],['vỏ thùy trán',576],['hạnh nhân',672]].forEach(([t,y])=>{L(246,615,420,y+36,I,7,{a:1});B(440,y,270,74,W,t,30)});
R(776,230,1048,260,W);T(800,240,700,50,'Ở NGƯỜI: ảnh chụp hoạt động não (fMRI)',30,I,{b:1});
[['Đang chờ tiền thưởng\nkhông chắc chắn','accumbens tăng'],['Nhận được\ntiền thưởng','vỏ trán trong tăng']].forEach(([a,b],i)=>{const x=800+i*520;R(x,300,480,170,i?GR:VL,{w:4});T(x+18,306,340,90,a,30,I);T(x+18,404,340,56,b,32,I,{b:1});L(x+420,452,x+420,350,I,20,{a:1,z:52})});
R(776,520,1048,250,W);T(800,530,700,50,'Ở CHUỘT: thể vân bị tổn thương',30,I,{b:1});
for(const [a,b,c,d] of [[920,730,920,650],[920,650,835,650],[920,650,1005,650]])L(a,b,c,d,GR,46);L(920,736,920,684,I,8,{a:1});L(900,650,840,650,I,8,{a:1});L(940,650,1000,650,I,8,{a:1});T(1070,580,730,160,'Học kém bài rẽ trái hoặc phải theo âm báo để được thức ăn. Không kém các bài dựa vào loại trí nhớ khác.',32,I);
R(96,800,1728,130,BI,{s:W});T(122,808,1680,114,'Đừng hiểu nhầm: muốn thắng ván bài, ham muốn chưa đủ. Còn phải hiểu luật, nhớ quân đã ra và kìm ý muốn đánh quá sớm.',34,W,{b:1});
