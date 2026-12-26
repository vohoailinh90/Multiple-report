Z(30,'#EAF1E2',5,'Biểu tượng “đúng cặp” dễ nhớ hơn. Vì sao?','402 sinh viên nói tiếng Đức học các cặp hình biểu tượng và từ.','Nguồn: [S9]. Hai cột vẽ đúng tỷ lệ. “Đã học từ văn hóa” là suy luận của người viết');
L(130,860,780,860,I,8);
[[180,67,TO,'Cặp đúng nghĩa'],[490,60,QH,'Cặp ghép lệch']].forEach(([x,p,c,t])=>{const h=p*5.6;R(x,300,220,560,W,{r:0,d:1});R(x,860-h,220,h,c,{r:0});T(x,860-h+10,220,110,p+'%',62,I,{f:1,c:1});T(x-40,872,300,50,t,32,I,{b:1,c:1})});
T(96,232,700,56,'Nhớ được khoảng bao nhiêu? (khung: 100%)',28,I);
E(850,480,200,200,YT,{sh:8});T(850,480,200,200,'VÌ SAO?',38,I,{f:1,c:1});
[[250,'#D9CCF2','Có sẵn trong đầu?','Các tác giả coi là dấu hiệu\n“trí nhớ nguyên mẫu”'],[490,'#CFE0FA','Từ giống hình hơn?','Nghi vấn chính các tác giả\ncũng ghi nhận'],[730,'#FFE3A6','Đã học từ văn hóa?','Phim, truyện, biểu tượng\ntôn giáo gần nhau']].forEach(([y,c,a,b])=>{const v=y+90;L(1050,580+(v-580)*.25,1206,v,I,9,{a:1,z:28});R(1216,y,608,180,c,{r:16});T(1246,y+14,560,56,a,38,I,{f:1});T(1246,y+76,560,90,b,30,I)});
T(806,740,350,190,'Thí nghiệm này\nchưa tách được\nba khả năng.',34,X[5],{b:1,c:1});
